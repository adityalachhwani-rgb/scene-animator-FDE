# Video 2 draft notes: Reasoning, Repeatability and Cost: When One Model Call Is Enough

FIRST DRAFT, not approved. Nothing here is an academic approval.

## Checks run (final voiced build)
- check_humanized (on script.json and on a combined narration document): 0 errors, 0 warnings, 1,418 spoken words.
- fde_narration (combined document with presenter, nine scenes, outro and measured times): 0 errors, 3 runtime warnings (planned main 10.67 min above the advised 10; assembled above 10), 21 review items for a person.
- check_animate --review: 0 errors, 23 warnings left as advisory (passive voice, scene openers read as short labels, connector openers).
- verify check: 6,453 frames, no overlaps, nothing outside the content area, no scene errors. Contact sheets read for all nine scenes; overlaps and misalignments found in rounds one and two were fixed and rechecked.
- Voiced build (Edge TTS en-US-AndrewMultilingualNeural, -10%): measured main 10.03 minutes of scene time including 0.8 s and 1.5 s pads; roughly 9.7 minutes of speech.
- Key Takeaways outro built with --draft (78 words, 0 errors); presenter intro check-intro: 0 errors, 0 warnings.
- Not done here: MP4 and SRT export, ffprobe and frame extraction (the lead exports); ear check of pronunciation.

## Visual change triggers (cue, anchor, beat)

| Scene | Cue | Anchor | Visual change |
|---|---|---|---|
| s01 | s1-c1 | how much working the model does | Two separate panels appear, Inside one call and Around the call |
| s01 | s1-c2 | intermediate tokens | In the first panel, a block of working appears ahead of a short answer |
| s01 | s1-c3 | billed as output tokens | The working block is tinted, a window bracket spans it and a Billed tag appears |
| s01 | s1-c4 | a block of working sits | The two calls appear as stacked rows, without working and with working |
| s01 | s1-c5 | separate design choice | The first panel dims and the second panel shows an empty Who chooses the next step box |
| s02 | s2-c1 | what the model does | The question mark clears and a lane frame appears with a Request entering it |
| s02 | s2-c2 | answers directly | Lane one fills: request, then a short reply |
| s02 | s2-c3 | always does its working first | Lane two fills: request, working block, then reply |
| s02 | s2-c4 | can answer directly or reason on request | Lane three fills with a switch routing to lane one or lane two, and a vendor label note appears |
| s02 | s2-c5 | Supported settings differ by model | A Settings differ by model tag appears and the lanes dim |
| s03 | s3-c1 | three amounts | Three empty ledger lines appear one by one |
| s03 | s3-c2 | Reasoning tokens are the working | The three lines are labelled, the reasoning line in a distinct tint |
| s03 | s3-c3 | hypothetical rates | The rates tag appears and each ledger line receives its token count |
| s03 | s3-c4 | eighteen hundred tokens each | Cost cells fill line by line and a without reasoning total is shown beside the total |
| s03 | s3-c5 | at least twenty five thousand tokens | Two window bars compare, then a reserve marker appears with a Microsoft guidance tag |
| s03 | s3-c6 | no real price | A No price quoted tag appears and the ledger dims |
| s04 | s4-c1 | two reasons | One request node appears with two labelled branches, Choosing and Serving |
| s04 | s4-c2 | choosing among likely next tokens | A branching tree of next token choices grows, ending in a fan of different replies labelled illustrative |
| s04 | s4-c3 | determinism is not guaranteed | A setting dial marked temperature and seed appears, with a Not guaranteed stamp and the source tags |
| s04 | s4-c4 | eighty unique completions | A thousand small dots collect into eighty distinct groups |
| s04 | s4-c5 | all one thousand completions were identical | The dots merge into one group and a limits note appears |
| s04 | s4-c6 | guarantee none | The groups dim and a Repeatable equals correct question mark appears |
| s05 | s5-c1 | Consistency is how closely | A target appears and two labels, Consistency and Accuracy, are added |
| s05 | s5-c2 | tight cluster of shots | A tight off centre cluster and a loose centred cluster appear one after the other |
| s05 | s5-c3 | Five runs say Billing | A five row table fills with the label Billing and a wrong mark beside each row |
| s05 | s5-c4 | looks reliable | The table dims and a facts column with Delivery appears beside it |
| s05 | s5-c5 | sample many runs | A loop of Sample, Judge against facts, Decide appears and a question mark follows |
| s06 | s6-c1 | precise baseline | An empty call boundary box appears |
| s06 | s6-c2 | one request whose one response | A Request arrow enters the box and a Response arrow becomes the Answer |
| s06 | s6-c3 | what success looks like | The request is expanded into three labelled parts, Goal, Context and Success |
| s06 | s6-c4 | triage of one complaint letter | Three fixed chips appear, Input, Evidence and Outcome, and stay on screen |
| s06 | s6-c5 | least complex option | Two source tags appear and the box dims with a Several steps question mark |
| s07 | s7-c1 | same complaint letter | The three fixed chips return at the top and an empty flow canvas appears |
| s07 | s7-c2 | the engineer writes the order | Three step boxes appear left to right joined by arrows, with model call marks on two of them |
| s07 | s7-c3 | who should decide what happens next | A Who decides next? tag appears above the flow with a Program label and a source tag |
| s07 | s7-c4 | legal threat | A branch arrow leaves the classify step to a Person box, labelled illustrative |
| s07 | s7-c5 | has no path | An unforeseen letter arrives at the flow and stops with no arrow leaving |
| s08 | s8-c1 | chooses what happens next | The fixed flow opens up, its arrows removed, and a Model hub appears at the centre |
| s08 | s8-c2 | the LLM decides what happens next | A source tag appears and the hub gains a Goal label and a Tools label |
| s08 | s8-c3 | observes the result | A loop arrow runs from Choose action to Observe and back, with a Stop condition box |
| s08 | s8-c4 | finds nothing that matches | An empty search result appears and a route to a Person box lights up |
| s08 | s8-c5 | needs a goal | Step counters stack up beside the loop with a cost and variation tag |
| s08 | s8-c6 | think longer | A single call box with a longer working block is shown without a loop, then dims |
| s09 | s9-c1 | the insurer enters | A three row table appears with the three task names as row labels, labelled illustrative |
| s09 | s9-c2 | three questions | Three criteria column heads appear one after another |
| s09 | s9-c3 | summarise complaint letters | Row one fills criterion by criterion and receives a One call badge |
| s09 | s9-c4 | route and check a claim form | Row two fills and receives a Fixed workflow badge |
| s09 | s9-c5 | investigate a delay | Row three fills and receives an Agent badge with a limits note |
| s09 | s9-c6 | moves up only when a stated need | A Start simple arrow climbs the three badges and the table holds |

scenes.js reveal tracks (st.add calls): 205.

## Pronunciations unverified by ear
Open A I (OpenAI), L L M, L L Ms, Chwen (Qwen), A P I, token izer, v L L M. Foundry, Azure, Anthropic, Microsoft left to the voice default. Qwen three is spoken as 'Qwen three'.

## Known issues
- Measured main time is just above 10 minutes including pads; no content was padded, trim candidates if the academic team wants under 10.
- Illustrative cost figures (rates, token counts, dollar totals) are hypothetical and labelled; no real price is quoted (V2-C7).
- Claims are 'located, not verified' per the claim records; recording-date product checks pending (W1-19).
- Scene openers use short connector sentences; the checker reads some as labels (advisory).
- Edge TTS logged transient close-code 1006 retries during the first voiced build; all nine scenes were voiced in the end.
- Scene s09 table cells for variation and cost of a wrong step restate what the narration says per row (some, little, within limits).