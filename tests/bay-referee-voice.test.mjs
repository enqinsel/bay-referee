import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,basename} from 'node:path';
import {spawnSync} from 'node:child_process';
import {measure} from '../brand/bay-referee/channel-skill/bay-referee/scripts/voice-preflight.mjs';
const script = 'brand/bay-referee/channel-skill/bay-referee/scripts/voice-preflight.mjs';
const text = 'Çıkmıyorum! 🧤\nİkinci söz.';
function fixture() {
  const dir=mkdtempSync(join(tmpdir(),'bay-tts-'));
  for (const folder of ['01_script','_work']) mkdirSync(join(dir,folder));
  writeFileSync(join(dir,'01_script/script-tr.txt'),text);
  const run=(...args)=>spawnSync(process.execPath,['--permission','--allow-fs-read=*','--allow-fs-write='+dir,script,dir,'tr',...args],{encoding:'utf8'});
  return {dir,run};
}
test('offline CLI with no network permission emits statistics only',()=>{
  const {run}=fixture(), result=run();
  assert.equal(result.status,0,result.stderr);
  const data=JSON.parse(result.stdout);
  assert.equal(data.words,4); assert.equal(data.characters,[...text].length);
  assert.equal(data.estimatedCredits,null);assert.equal(data.pricing,'UNKNOWN');
  assert.doesNotMatch(result.stdout+result.stderr,/Çıkmıyorum|🧤|İkinci/);
  const code=readFileSync(script,'utf8');
  assert.doesNotMatch(code,/fetch\(|https?\.request|node:(net|https?|child_process|tls|dns)|generate_audio|estimate_audio_cost/);
});
test('only current verified same-model local linear prices are used',()=>{
  const day='2026-01-02',rate={verifiedOn:day,model:'elevenlabs_v4',provider:'Higgsfield',source:'https://example.invalid/test',unit:'words',creditsPerUnit:.5};
  assert.equal(measure(text,rate,day).estimatedCredits,2);
  for(const bad of [{verifiedOn:'2025-01-01'},{model:'other'},{provider:'other'},{unit:'seconds'},{creditsPerUnit:0},{source:null}])
    assert.equal(measure(text,{...rate,...bad},day).estimatedCredits,null);
});
test('missing, partial or mismatched consent blocks generation; denial survives a restart',()=>{
  const {dir,run}=fixture();
  const approval={episode:basename(dir),language:'tr',sha256:measure(text).sha256,transfer:true,charge:true,takes:1,evidence:'test fixture only'};
  const save=value=>writeFileSync(join(dir,'_work/tts-approval-tr.json'),JSON.stringify(value));
  let calls=0;
  function simulate() {
    const r=run('--reserve');const {status}=JSON.parse(r.stdout);
    if (r.status===0 && status==='RESERVED') { calls++; return 'REVIEW_DENIED'; }
    return status;
  }
  assert.equal(simulate(),'TTS_PENDING');
  for (const change of [{transfer:false},{charge:false},{takes:2},{sha256:'wrong'},{language:'de'},{episode:'other'},{evidence:''}]) {
    save({...approval,...change});assert.equal(simulate(),'TTS_PENDING');
  }
  assert.equal(calls,0);save(approval);
  assert.equal(simulate(),'REVIEW_DENIED');
  assert.equal(simulate(),'STOP_CHECK_EXISTING_ATTEMPT');assert.equal(calls,1);
});
test('Engin settings stay locked and all skill entry points forbid remote estimates',()=>{
  const d=JSON.parse(readFileSync('voice/decision.json'));
  assert.equal(d.model,'elevenlabs_v4');assert.equal(d.voice.name,'Engin');
  assert.equal(d.voice.voice_id,'01c99385-4fe9-41e7-867f-f9bab00617db');
  assert.deepEqual(d.settings,{stability:.5,similarity_boost:.75,batch_size:1});
  for(const path of ['SKILL.md','references/production-mode.md','references/voice-and-dubbing.md']){
    const body=readFileSync('brand/bay-referee/channel-skill/bay-referee/'+path,'utf8');
    assert.doesNotMatch(body,/estimate the exact requested jobs/);
    assert.match(body,/TTS_PENDING/);assert.match(body,/offline/i);
  }
});

test('German script uses de offline and the old language is rejected for new voice requests',()=>{
  const {dir}=fixture();
  const words='Der Torwart jubelt zu früh!';
  for(const lang of ['de','es']) writeFileSync(join(dir,'01_script/script-'+lang+'.txt'),words);
  const run=lang=>spawnSync(process.execPath,['--permission','--allow-fs-read=*',script,dir,lang],{encoding:'utf8'});
  const de=run('de');
  assert.equal(de.status,0,de.stderr);
  const result=JSON.parse(de.stdout);
  assert.equal(result.language,'de');
  assert.equal(result.status,'LOCAL_ONLY');
  assert.equal(result.words,5);
  assert.notEqual(run('es').status,0);
});
