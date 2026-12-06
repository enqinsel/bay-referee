// Offline only. No connector, credentials, uploads or generation payloads.
import {readFileSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

export function measure(text, rate, today = new Date().toISOString().slice(0,10)) {
  if (!text.trim()) throw Error('Empty narration');
  const characters = Array.from(text).length;
  const words = text.trim().split(/\s+/u).length;
  const valid = rate?.provider === 'Higgsfield' && rate.model === 'elevenlabs_v4'
    && rate.verifiedOn === today && /^https:\/\//.test(rate.source)
    && ['characters','words'].includes(rate.unit)
    && Number.isFinite(rate.creditsPerUnit) && rate.creditsPerUnit > 0;
  const cost = valid ? (rate.unit === 'characters' ? characters : words) * rate.creditsPerUnit : null;
  return {sha256:createHash('sha256').update(text).digest('hex'),characters,words,
    pricing:valid ? 'LOCAL_APPROXIMATION' : 'UNKNOWN', estimatedCredits:cost,
    ...(valid ? {rate} : {})};
}

// The operator checks the actual user authorization. A local record cannot grant it.
// Exclusive creation survives interruptions and simultaneous attempts across sessions.
export function reserve(episode, language, stats, approval) {
  if (!['tr','en','de'].includes(language)) throw Error('Invalid language');
  if (approval?.transfer !== true || approval?.charge !== true ||
      approval.language !== language || approval.sha256 !== stats.sha256 ||
      approval.episode !== resolve(episode).split('/').at(-1) ||
      !approval.evidence?.trim() || approval.takes !== 1) return 'TTS_PENDING';
  const file = join(episode,'_work','tts-attempt-'+language+'.json');
  try {
    writeFileSync(file, JSON.stringify({approval,at:new Date().toISOString(),status:'RESERVED'},null,2),{flag:'wx'});
    return 'RESERVED';
  } catch (e) {
    if (e.code === 'EEXIST') return 'STOP_CHECK_EXISTING_ATTEMPT';
    throw e;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [episode,language,mode] = process.argv.slice(2);
  if (!episode || !['tr','en','de'].includes(language) || (mode && mode !== '--reserve'))
    throw Error('Usage: voice-preflight.mjs EPISODE tr|en|de [--reserve]');
  const read = name => readFileSync(join(episode,name),'utf8');
  const optional = name => {
    try { return JSON.parse(read(name)); }
    catch (e) { if (e.code !== 'ENOENT') throw e; return null; }
  };
  const stats = measure(read('01_script/script-'+language+'.txt'),optional('_work/tts-rate.json'));
  const status = mode ? reserve(episode,language,stats,optional('_work/tts-approval-'+language+'.json')) : 'LOCAL_ONLY';
  console.log(JSON.stringify({language,...stats,status},null,2));
  if (mode && status !== 'RESERVED') process.exitCode = 2;
}
