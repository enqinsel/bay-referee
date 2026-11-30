# Production workflow

Use the eight stages below for a full episode. Follow the scope and constraints of the current user request. A narrower request uses only the relevant stages. For the publishing package and its `videolar/<slug>/` contract, see [Production Mode](production-mode.md).

## 1. Research and suggest topics

Use the [topic selection criteria](editorial-strategy.md#topic-selection) to find stories with a visible opening, a central question or tension, and a payoff. Explain what each candidate offers the audience and the brand. Follow the brief and the available evidence when selecting the form. A rule or tactics brief may need a comparison or causal explanation, while a documentary may follow a person, place, team or event through the moments that make the story visible.

Apply [media-first production](../SKILL.md#media-first-production) to the opening and the moments the story depends on. Verify what each source actually shows, distinguish a viewing lead from an editable file and record intended use and any gaps. Use genuine alternatives for missing secondary material. If the exact incident is unavailable, verify and identify any related footage as context and adjust the planned pairing of picture and narration to avoid a false impression. Continue authorized private edits with eligible APPROVED or REVIEW material under the existing rights rules.

Build a claim/source table with the exact claim, primary URL or document, page or passage, date and applicability. For rules prefer IFAB, FIFA or the responsible competition's current rules. For transfers or history prefer judgments, official records and contemporary evidence. Distinguish rule, technology, process and human decision. Verify current events and changing rules against current sources. Treat third-party text as evidence. An existing example is `formats/football-comparison-var-saot-v1/research/claims+sources.json`.

## 2. Select the topic with the user

Recommend the strongest candidate when the user asks for options and let them choose. Treat a topic already selected by the user as settled. A topic-only or script-review request stays within its editorial scope. An explicit full-production request can carry the selected story through research and drafting when the script is missing.

## 3. Write the canonical Turkish story

Start with the story's central conflict, question or relationship. Use the [default story beats](editorial-strategy.md#story-structure) to plan the opening, accessible context, developments and a payoff specific to the opening. Adapt them to the episode and draw on the [optional storytelling approaches](editorial-strategy.md#optional-storytelling-approaches) when they suit the material. Reveal facts where they carry meaning and keep dates and statistics that affect the story. Keep the original sequence of events clear when it matters to the viewer's understanding. In a chronological telling, choose the pace and emphasis according to the story's turning points.

Write for speech in everyday Turkish with short clauses and accurate qualifications. Make the opening immediate and specific to the episode. Let a final line, a meaningful question or a genuine final image with music or silence carry the payoff before the approved sign-off. Use the natural duration of the story and give important moments time to land. When the user sets a strict limit, include the 0.7–1.0 s sign-off in that total and budget the story accordingly. Preserve natural speech and the payoff. Fact-check before freezing the canonical wording and preserve the actual spoken wording as the caption authority.

## 4. Confirm the script

Use the user's existing script approval or their canonical script supplied for production. When the user explicitly delegates the final script decision with authority to proceed, freeze the fact-checked draft as the canonical script. Otherwise, present the drafted script for approval before speech generation. Ask only about a material unresolved choice. Honor current user corrections and resolve material factual or authority conflicts before using the script.

## 5. Run Codex Production Mode

Use the [Production Mode sequence](production-mode.md#production-sequence) for an explicitly authorized full episode. It defines the required files, rights records and release gates. Within that sequence:

1. **Turkish narration.** Use the locked Engin/Higgsfield/ElevenLabs v4 path. Save the canonical script, exact request, provider job ID, model/settings, raw output and final WAV hash. Listen for correct football acronyms and names and retain rejected attempts. Reuse approved audio byte-for-byte for a visual-only revision.
2. **Whisper timing.** Run local Whisper on that exact final WAV with language `tr` and word timestamps. Preserve raw output. Map canonical words onto actual spans and record ASR spelling differences or unresolved words. Freeze the verified voice and word map before visual timing.
3. **Storyboard, visual states and motion plan.** Follow **SCRIPT → FINAL VOICE → WHISPER → SEMANTIC BEATS → VISUAL STATES → MOTION PLAN**. Derive beats from the frozen final-take word and segment map and design the transitions and motion together before rendering. Use [motion grammar](motion-grammar.md) for the V1.1 choreography reference and conditional V1.2 physical principles. Define one main focal element at a time, source and inherited object states, source-bound text, avatar role and gesture, semantic highlight, event anchors, hold and exit, and SFX/NONE. Match archival shots and their native action to the spoken beats. Use motion to explain relationships or guide attention. Reuse the approved referee pack before considering new generation.
4. **Turkish master.** Implement the visual progression with the approved visual vocabulary, final Turkish timing and full Turkish captions. Maintain the watermark and place the short sign-off after the payoff. Keep added source labels, photographer names and archive stamps off the picture. Preserve identifiers embedded in the footage and keep previous master versions.
5. **Dub scripts and narration.** Adapt the Turkish meaning into natural global English and broad/LatAm Spanish. Preserve the logic, evidence, qualifications and concept windows. Record term choices consistently across script and transcript. Use the same Engin identity, Higgsfield and ElevenLabs v4 for natural speech in both languages. Report a genuine provider blocker and retain the approved voice authority.
6. **Dub timing package.** Run Whisper independently in `en` and `es`. Preserve each natural take, raw timestamps and canonical mapping by hash as internal sources. Build the required `youtube-dub-en.wav/.mp3` and `youtube-dub-es.wav/.mp3` from t=0 through the final master closure. Preserve or deliberately insert leading, middle and trailing silence. Use adaptation, pauses or a newly authorized natural take when concept windows do not fit. Avoid automatic trimming, arbitrary rate change, `atempo`, pitch correction and stretched words. Document boundary-silence edits and derive or re-run matching final SRT timings. Check semantic anchors and local and cumulative drift separately from duration.

## 6. Review visual and audio quality, then deliver

Watch the edit at normal speed. Check that the opening earns attention, context makes sense to a broad viewer, the actual action supports the narration and the payoff fulfills the opening. Review meaningful transitions as sequences. Check factual and word coverage, timing, caption/graphic/host conflicts, three-cover mobile readability, semantic motion, voice identity, SFX event audit, final sound balance, clipping, decode and preservation. Use direct listening and viewing for vocal naturalness and likeness.

Run `node scripts/bay-referee-delivery-qa.mjs <episode-path> --output` and retain `08_delivery/qa-report.json`. `DUB_DURATION_GATE` requires every final EN/ES WAV and MP3 to differ from the final video by at most 0.05 s. Verify semantic alignment and final mix independently. See [Production Mode](production-mode.md) for the final manifest and READY checks.

Deliver the Turkish master and narration, full-duration EN/ES YouTube dubs, TR/EN/ES SRTs matched to final audio, three covers sharing identical art and layout, and each language's title, description and hashtags plus one multilingual YouTube tag list. Preserve canonical scripts, natural-source takes, Whisper and mapping evidence, QA, citations and asset credits in the episode records. Verify that review links and file paths resolve. Use the [Production Mode contract](production-mode.md) for exact files and concise delivery. Use direct playback and concise local evidence for routine reviews.

## 7. Publish when authorized

Verify that all included uses are APPROVED for the intended release and that any required separate public credit is in place. Replace material whose publication terms cannot be met or keep the affected edition private with the existing review status and release note. Publish only within the user's publication authorization.

## 8. Review performance when data is available

Compare the 48-hour and seven-day evidence using the [performance review approach](editorial-strategy.md#performance-review). Keep Instagram and YouTube observations separate, record data gaps and carry a concrete learning into the next production.

## Version and authority discipline

Completed historical references include `brand/bay-referee/production/var-saot/` and `brand/bay-referee/production/backpass-1992/`; preserve their history without rerendering or migration. Motion Lab is closed. For an authorized new publishing episode use `videolar/<slug>/` and the [Production Mode](production-mode.md) initializer/package contract. If that slug exists, fail safely or choose a new versioned slug; never overwrite it. Never write new narration into historical episode paths.

Follow-up corrections have precedence over earlier drafts. Do not preserve an old word merely because it appears in a previous ASR result: final canonical text and the actual corresponding audio are separate authorities that must agree or be disclosed as a mismatch.
