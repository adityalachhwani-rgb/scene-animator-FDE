# Narration-to-animation synchronization matrix: Segment 1

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment1_video.html`. Total runtime 7:26.2. Anchors checked: 165. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 7.1 | 4.752 | 1 | OK |  |
| 2 | s02 | 13.7 | 11.088 | 3 | OK |  |
| 3 | s03 | 15.3 | 12.48 | 3 | OK |  |
| 4 | s04 | 62.6 | 55.896 | 14 | OK |  |
| 5 | s05 | 104.8 | 93.768 | 26 | OK |  |
| 6 | s06 | 60.6 | 53.232 | 14 | OK |  |
| 7 | s07 | 47.6 | 41.784 | 10 | OK |  |
| 8 | s08 | 55.3 | 48.0 | 17 | OK |  |
| 9 | s09 | 79.2 | 71.448 | 19 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 5:39.2 | 8 | `k4` | supply | +0.48 |
| 6:26.8 | 9 | `quote` | quote either | +0.44 |
| 4:43.7 | 7 | `older` | eighty-eight | -0.43 |
| 4:09.5 | 6 | `clause` | our rule | +0.43 |
| 0:40.7 | 4 | `sent` | receives | +0.43 |
| 3:46.4 | 6 | `gS` | first | +0.41 |
| 3:31.0 | 6 | `strip` | claim files | +0.40 |
| 4:04.5 | 6 | `end` | the end | +0.40 |
| 1:53.4 | 5 | `ctxRow` | windows | -0.40 |
| 6:42.8 | 9 | `noise` | noise | +0.38 |

## Scene 1: Tokens, Windows and Long Documents

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.5 | 1 | Before the claim files go near a model, we need three answers. | claim files | `docs` | 0.6 | 0:01.3 | +0.27 | OK | Claim files appear left on 'claim files'; the model appears right on 'model' as a page travels to it; three answer slots and their questions ('What goes in?', 'How much fits?', 'How well is it held?') fill in turn on 'three answers' |
| 0:02.6 | 1 | Before the claim files go near a model, we need three answers. | model (nudge -0.6 s) | `bot` | 0.6 | 0:02.5 | +0.15 | OK | Claim files appear left on 'claim files'; the model appears right on 'model' as a page travels to it; three answer slots and their questions ('What goes in?', 'How much fits?', 'How well is it held?') fill in turn on 'three answers' |
| 0:02.6 | 1 | Before the claim files go near a model, we need three answers. | model (nudge -0.6 s) | `fly` | 1.4 | 0:02.5 | +0.15 | OK | Claim files appear left on 'claim files'; the model appears right on 'model' as a page travels to it; three answer slots and their questions ('What goes in?', 'How much fits?', 'How well is it held?') fill in turn on 'three answers' |
| 0:04.4 | 1 | Before the claim files go near a model, we need three answers. | three answers | `slots` | 0.6 | 0:04.0 | +0.33 | OK | Claim files appear left on 'claim files'; the model appears right on 'model' as a page travels to it; three answer slots and their questions ('What goes in?', 'How much fits?', 'How well is it held?') fill in turn on 'three answers' |
| 0:04.4 | 1 | Before the claim files go near a model, we need three answers. | three answers | `qs` | 0.6 | 0:04.0 | +0.33 | OK | Claim files appear left on 'claim files'; the model appears right on 'model' as a page travels to it; three answer slots and their questions ('What goes in?', 'How much fits?', 'How well is it held?') fill in turn on 'three answers' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:08.2 | 1 | We’ll take them in order, starting with tokens, context window | take them | `intro` | 0.6 | 0:08.1 | +0.10 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:08.6 | 1 | We’ll take them in order, starting with tokens, context window | in order (nudge -0.3 s) | `nums` | 0.5 | 0:08.4 | +0.16 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:08.6 | 1 | We’ll take them in order, starting with tokens, context window | in order (nudge -0.3 s) | `spine` | 1 | 0:08.4 | +0.16 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:10.2 | 1 | We’ll take them in order, starting with tokens, context window | tokens (nudge -0.4 s) | `i1` | 0.6 | 0:10.0 | +0.17 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:10.2 | 1 | We’ll take them in order, starting with tokens, context window | tokens (nudge -0.4 s) | `t1` | 0.5 | 0:10.0 | +0.17 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:11.2 | 1 | We’ll take them in order, starting with tokens, context window | context window | `t2` | 0.5 | 0:11.0 | +0.20 | OK | Intro line on 'take them'; three number chips and their connector on 'in order'; item 1 and pill 'Token' on 'tokens'; pill 'Context window' on 'context window' |
| 0:12.6 | 2 | and maximum output, then how a long prompt is held, | maximum output | `t3` | 0.5 | 0:12.6 | -0.03 | OK | Pill 'Maximum output' on 'maximum output'; item 2 on 'long prompt' |
| 0:14.8 | 2 | and maximum output, then how a long prompt is held, | long prompt | `i2` | 0.6 | 0:14.6 | +0.19 | OK | Pill 'Maximum output' on 'maximum output'; item 2 on 'long prompt' |
| 0:17.5 | 3 | then when documents belong in one. | documents | `i3` | 0.6 | 0:17.3 | +0.15 | OK | Item 3 on 'documents' |

## Scene 3: What this module builds

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:21.6 | 1 | Explaining how models behave is the first of four abilities, | explaining | `intro` | 0.6 | 0:21.7 | -0.10 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:21.6 | 1 | Explaining how models behave is the first of four abilities, | explaining | `steps` | 0.6 | 0:21.7 | -0.10 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:22.6 | 1 | Explaining how models behave is the first of four abilities, | models behave | `a1` | 0.6 | 0:22.5 | +0.14 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:24.2 | 1 | Explaining how models behave is the first of four abilities, | first | `ring` | 0.6 | 0:24.1 | +0.08 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:24.2 | 1 | Explaining how models behave is the first of four abilities, | first | `here` | 0.6 | 0:24.1 | +0.08 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:24.9 | 1 | Explaining how models behave is the first of four abilities, | four abilities | `lift` | 0.6 | 0:24.8 | +0.07 | OK | Intro line and four empty steps rise on 'explaining'; step 1 fills on 'models behave'; ring and 'We start here' on 'first'; the steps lift in turn on 'four abilities' |
| 0:27.7 | 2 | followed by finding the real problem, defining success in a prompt, | real problem (nudge -0.3 s) | `a2` | 0.6 | 0:27.6 | +0.15 | OK | Step 2 fills on 'real problem'; step 3 fills on 'defining success' |
| 0:29.1 | 2 | followed by finding the real problem, defining success in a prompt, | defining success | `a3` | 0.6 | 0:29.0 | +0.06 | OK | Step 2 fills on 'real problem'; step 3 fills on 'defining success' |
| 0:31.7 | 3 | and checking the answer before anyone relies on it. | checking | `a4` | 0.6 | 0:31.8 | -0.04 | OK | Step 4 fills on 'checking'; a route line draws over the steps on 'the answer'; green 'An answer we can defend' on 'relies' |
| 0:32.3 | 3 | and checking the answer before anyone relies on it. | the answer | `route` | 1.4 | 0:32.2 | +0.08 | OK | Step 4 fills on 'checking'; a route line draws over the steps on 'the answer'; green 'An answer we can defend' on 'relies' |
| 0:33.7 | 3 | and checking the answer before anyone relies on it. | relies | `defend` | 0.6 | 0:33.4 | +0.33 | OK | Step 4 fills on 'checking'; a route line draws over the steps on 'the answer'; green 'An answer we can defend' on 'relies' |

## Scene 4: Three words for what a model takes in

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:40.7 | 1 | Explaining how a model behaves starts with what it receives. | receives | `sent` | 0.6 | 0:40.3 | +0.43 | OK | Column 1: the sentence 'Claims are too slow.' appears as plain text on 'receives' |
| 0:42.9 | 2 | It receives tokens, which are pieces of text: sometimes a whole word, | tokens | `head1` | 0.5 | 0:42.9 | +0.05 | OK | Head pill 'Token' on 'tokens'; the sentence cross-fades into six token chips on 'pieces' |
| 0:44.4 | 2 | It receives tokens, which are pieces of text: sometimes a whole word, | pieces | `split` | 0.7 | 0:44.3 | +0.10 | OK | Head pill 'Token' on 'tokens'; the sentence cross-fades into six token chips on 'pieces' |
| 0:48.7 | 3 | sometimes a fragment of one, sometimes a single mark of punctuation. | fragment | `frag` | 0.4 | 0:48.6 | +0.11 | OK | Chip 's' lights on 'fragment'; chip '.' lights on 'punctuation' |
| 0:52.0 | 3 | sometimes a fragment of one, sometimes a single mark of punctuation. | punctuation | `punct` | 0.4 | 0:51.7 | +0.23 | OK | Chip 's' lights on 'fragment'; chip '.' lights on 'punctuation' |
| 0:54.9 | 4 | We rarely see the split, | split | `illus` | 0.5 | 0:54.5 | +0.33 | OK | Grey caption 'Illustrative split' appears under the chips |
| 0:56.7 | 5 | yet limits are counted in tokens, and so is pay-per-token billing, | counted | `count` | 0.6 | 0:56.4 | +0.23 | OK | Counter tile '6 tokens' appears on 'counted' |
| 1:02.3 | 6 | and Azure OpenAI returns the count with each response. | returns (nudge +0.4 s) | `usage` | 0.6 | 1:02.4 | -0.14 | OK | A code-style usage card 'usage  total_tokens: 6' appears on 'returns' |
| 1:05.7 | 7 | The context window is the total number of tokens the model can process | context window | `head2` | 0.5 | 1:05.7 | +0.01 | OK | Column 2: head pill 'Context window' and an empty window frame on 'context window' |
| 1:07.2 | 7 | The context window is the total number of tokens the model can process | total | `frame` | 0.6 | 1:07.2 | -0.03 | OK | Column 2: head pill 'Context window' and an empty window frame on 'context window' |
| 1:11.8 | 8 | in one request, and the question and the answer both draw on it. | question | `qblk` | 0.7 | 1:12.0 | -0.17 | OK | Inside the frame a 'Question' block fills on 'question', then an 'Answer' block on 'answer' |
| 1:13.1 | 8 | in one request, and the question and the answer both draw on it. | answer | `ablk` | 0.7 | 1:13.1 | +0.00 | OK | Inside the frame a 'Question' block fills on 'question', then an 'Answer' block on 'answer' |
| 1:15.6 | 9 | The maximum output is a separate cap on how long the answer may be, | maximum output | `head3` | 0.5 | 1:15.6 | +0.02 | OK | Column 3: head pill 'Maximum output'; an answer column with a dashed cap line on 'cap' |
| 1:17.7 | 9 | The maximum output is a separate cap on how long the answer may be, | cap | `cap` | 0.6 | 1:17.3 | +0.34 | OK | Column 3: head pill 'Maximum output'; an answer column with a dashed cap line on 'cap' |
| 1:22.5 | 10 | and Microsoft describes it as an upper limit | upper limit | `upper` | 0.5 | 1:22.4 | +0.07 | OK | Label 'Upper limit' appears at the dashed line on 'upper limit' |
| 1:24.2 | 11 | that carries no promise of a reply that long. | no promise | `actual` | 1 | 1:24.1 | +0.10 | OK | The answer column rises only part way; label 'Actual answer' on 'no promise' |
| 1:27.0 | 12 | Two pages with the same word count can differ in token count, | two pages | `p2` | 0.6 | 1:27.1 | -0.06 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:28.5 | 12 | Two pages with the same word count can differ in token count, | word count | `pages` | 0.6 | 1:28.5 | -0.01 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:30.1 | 12 | Two pages with the same word count can differ in token count, | token count | `bars` | 0.9 | 1:29.8 | +0.29 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:31.6 | 13 | so we count tokens, and never pages, | count tokens | `tokLab` | 0.5 | 1:31.6 | +0.00 | OK | The token bars get the label 'Tokens'; the word-count label greys out on 'never pages' |
| 1:33.1 | 13 | so we count tokens, and never pages, | never pages | `grey` | 0.5 | 1:33.0 | +0.03 | OK | The token bars get the label 'Tokens'; the word-count label greys out on 'never pages' |
| 1:36.5 | 14 | when a client asks whether something fits. | fits (nudge -0.3 s) | `rule` | 0.6 | 1:36.2 | +0.32 | OK | Tile 'Count tokens, never pages.' appears under the pages on 'fits' |

## Scene 5: A token budget for one request

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:43.0 | 1 | Whether it fits depends on the model, and Microsoft lists the limits | lists | `src` | 0.6 | 1:43.3 | -0.27 | OK | Source card 'Azure OpenAI chat models, Microsoft Learn' appears top-left on 'lists' |
| 1:47.2 | 2 | of the models it sells directly, as of December twenty twenty-six. | december | `axis` | 1 | 1:47.4 | -0.22 | OK | A token axis from zero to 1,100,000 draws across on 'December' |
| 1:53.4 | 3 | For the Azure OpenAI chat models on that list, windows run from about | windows | `ctxRow` | 0.5 | 1:53.8 | -0.40 | OK | Row 'Context window' appears on 'windows' |
| 1:55.2 | 4 | one hundred twenty-eight thousand tokens to just over one million, | one hundred | `ctxBar` | 0.9 | 1:55.3 | -0.06 | OK | The context bar starts at 128,000 on 'one hundred'; it grows to 1,050,000 on 'one million' |
| 1:58.1 | 4 | one hundred twenty-eight thousand tokens to just over one million, | one million (nudge -0.3 s) | `ctxMax` | 1.1 | 1:58.0 | +0.18 | OK | The context bar starts at 128,000 on 'one hundred'; it grows to 1,050,000 on 'one million' |
| 1:59.9 | 5 | and the caps on output from about four thousand | caps on output | `outRow` | 0.5 | 1:59.7 | +0.13 | OK | Row 'Max output' on 'caps on output'; its bar starts at 4,096 on 'four thousand', same scale |
| 2:01.3 | 5 | and the caps on output from about four thousand | four thousand | `outBar` | 0.6 | 2:01.3 | -0.05 | OK | Row 'Max output' on 'caps on output'; its bar starts at 4,096 on 'four thousand', same scale |
| 2:02.6 | 6 | to about one hundred thirty-one thousand. | one hundred | `outMax` | 1 | 2:02.7 | -0.10 | OK | The output bar grows to 131,072 and its label '4,096 to 131,072' appears on 'one hundred' |
| 2:05.9 | 7 | The same page warns that input and output limits can’t always | warns | `warn` | 0.5 | 2:05.8 | +0.08 | OK | Caution badge on 'warns' |
| 2:09.3 | 8 | be used together, and that the output cap reserves no room, | used together | `warnT` | 0.5 | 2:09.4 | -0.10 | OK | Caution text 'Input and output limits are not additive.' on 'used together'; second caution 'The output cap reserves no room.' on 'reserves' |
| 2:12.1 | 8 | be used together, and that the output cap reserves no room, | reserves | `warnT2` | 0.5 | 2:11.8 | +0.35 | OK | Caution text 'Input and output limits are not additive.' on 'used together'; second caution 'The output cap reserves no room.' on 'reserves' |
| 2:14.0 | 9 | so we budget each request ourselves. | budget | `p2` | 0.6 | 2:14.1 | -0.05 | OK | Phase 1 fades on 'budget' |
| 2:17.2 | 10 | Take an illustrative window of one hundred twenty-eight thousand, | illustrative | `hypo` | 0.5 | 2:17.2 | +0.02 | OK | Grey pill 'Illustrative' on 'illustrative'; an empty window bar 'Window 128,000 tokens' and the row label 'Plan' on 'window' |
| 2:18.0 | 10 | Take an illustrative window of one hundred twenty-eight thousand, | window | `win` | 1 | 2:17.9 | +0.16 | OK | Grey pill 'Illustrative' on 'illustrative'; an empty window bar 'Window 128,000 tokens' and the row label 'Plan' on 'window' |
| 2:21.1 | 11 | one size among many on that list. | one size | `many` | 0.6 | 2:21.2 | -0.06 | OK | Grey label 'One size among many.' appears beside the window label on 'one size' |
| 2:24.8 | 12 | Our instructions take two thousand tokens, | instructions | `ins` | 0.6 | 2:24.9 | -0.07 | OK | Navy sliver 'Instructions 2,000' at the left of the window on 'instructions' |
| 2:28.9 | 13 | and the insurer’s claim files take sixty thousand, | claim files | `pap` | 1 | 2:28.6 | +0.31 | OK | Blue block 'Claim files 60,000' grows across the window on 'claim files' |
| 2:31.8 | 14 | so the input is sixty-two thousand. | input | `inp` | 0.7 | 2:31.6 | +0.13 | OK | A bracket over both blocks with 'Input 62,000' on 'input' |
| 2:35.1 | 15 | Next we leave room for the answer. | leave room | `resv` | 0.6 | 2:35.0 | +0.09 | OK | A dashed outline marks the next ten thousand tokens on 'leave room' |
| 2:39.9 | 16 | We set the maximum output to ten thousand | ten thousand | `ans` | 0.8 | 2:39.7 | +0.22 | OK | The outline fills light blue, 'Room for the answer 10,000', on 'ten thousand' |
| 2:42.8 | 17 | and keep that much of the window free ourselves. | free | `free` | 0.5 | 2:42.4 | +0.36 | OK | The answer block takes a navy outline on 'free' |
| 2:46.2 | 18 | Input plus reserve comes to seventy-two thousand, | seventy-two | `tot` | 0.6 | 2:46.3 | -0.01 | OK | A bracket under input and reserve with 'Input + reserve 72,000' on 'seventy-two' |
| 2:48.9 | 19 | which leaves fifty-six thousand as remaining room. | fifty-six | `spare` | 0.7 | 2:48.7 | +0.27 | OK | Green area 'Remaining 56,000' fills the rest of the window on 'fifty-six' |
| 2:52.2 | 20 | Capacity is what the window can hold, | capacity | `cap` | 0.7 | 2:52.2 | -0.06 | OK | Below, a second empty bar on the same scale, row label 'Usage', caption 'Capacity 128,000' on 'capacity' |
| 2:55.7 | 21 | and usage is what one call actually spends. | usage | `use` | 0.5 | 2:55.6 | +0.04 | OK | The word 'Usage' turns navy on 'usage' |
| 3:00.2 | 22 | Say the reply comes back at three thousand tokens. | reply | `uin` | 0.8 | 2:60.0 | +0.20 | OK | Usage bar: input 62,000 fills on 'reply', then a narrow 'Out 3,000' block on 'three thousand' |
| 3:01.7 | 22 | Say the reply comes back at three thousand tokens. | three thousand | `uout` | 0.5 | 3:01.4 | +0.29 | OK | Usage bar: input 62,000 fills on 'reply', then a narrow 'Out 3,000' block on 'three thousand' |
| 3:04.3 | 23 | The usage record shows sixty-two thousand in and three thousand out, | usage record | `card` | 0.6 | 3:04.2 | +0.08 | OK | A code card 'usage  input 62,000  output 3,000' appears right on 'usage record' |
| 3:10.2 | 24 | so it used sixty-five thousand of one hundred twenty-eight thousand. | sixty-five | `used` | 0.6 | 3:10.3 | -0.03 | OK | Label 'Used 65,000 of 128,000' at the end of the usage bar on 'sixty-five' |
| 3:16.8 | 25 | On pay-per-token deployments, the bill follows that number, | bill | `bill` | 0.5 | 3:16.6 | +0.18 | OK | Label 'Pay-per-token deployments bill on usage.' under the usage bar on 'bill' |
| 3:20.5 | 26 | so usage is what we track on every run. | track | `tick` | 0.5 | 3:20.2 | +0.29 | OK | Green tick on the usage card on 'track' |

## Scene 6: Where a fact sits matters

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:24.4 | 1 | Fitting inside the window and being used well inside it | fitting | `fits` | 0.6 | 3:24.5 | -0.15 | OK | Chip 'Fits in the window' with a tick on 'fitting'; chip 'Used well?' on 'used well' |
| 3:26.7 | 1 | Fitting inside the window and being used well inside it | used well | `used` | 0.6 | 3:26.8 | -0.13 | OK | Chip 'Fits in the window' with a tick on 'fitting'; chip 'Used well?' on 'used well' |
| 3:31.0 | 2 | are different things, and the insurer’s claim files show why. | claim files | `strip` | 1 | 3:30.6 | +0.40 | OK | A long file strip 'Insurer's claim files, 60,000 tokens' draws across on 'claim files' |
| 3:34.2 | 3 | Say they hold an illustrative rule on their middle pages: | illustrative | `illus` | 0.5 | 3:34.1 | +0.09 | OK | Grey pill 'Illustrative' on 'illustrative'; the middle pages of the strip turn navy on 'middle pages' |
| 3:36.0 | 3 | Say they hold an illustrative rule on their middle pages: | middle pages | `mid` | 0.6 | 3:35.6 | +0.34 | OK | Grey pill 'Illustrative' on 'illustrative'; the middle pages of the strip turn navy on 'middle pages' |
| 3:39.3 | 4 | claims above a set amount need a second approval. | second approval | `rule` | 0.7 | 3:39.1 | +0.26 | OK | Rule card 'Claims above a set amount need a second approval.' rises from the middle on 'second approval' |
| 3:41.5 | 5 | We ask which approvals a large claim needs. | which approvals | `ques` | 0.6 | 3:41.6 | -0.10 | OK | Question card 'Which approvals does a large claim need?' on 'which approvals' |
| 3:46.4 | 6 | If the model leans on the first and last pages, | first | `gS` | 0.5 | 3:46.0 | +0.41 | OK | The first pages glow on 'first'; the last pages glow on 'last pages' |
| 3:47.1 | 6 | If the model leans on the first and last pages, | last pages | `gE` | 0.5 | 3:46.7 | +0.33 | OK | The first pages glow on 'first'; the last pages glow on 'last pages' |
| 3:49.0 | 7 | the answer can sound complete and still leave that rule out. | sound complete | `ans` | 0.6 | 3:48.8 | +0.20 | OK | Answer card 'One approval, by the claims handler.' on 'sound complete'; caution 'Rule left out' on 'leave' |
| 3:50.7 | 7 | the answer can sound complete and still leave that rule out. | leave | `miss` | 0.5 | 3:50.6 | +0.04 | OK | Answer card 'One approval, by the claims handler.' on 'sound complete'; caution 'Rule left out' on 'leave' |
| 3:54.0 | 8 | A Stanford-led team reported this pattern in twenty twenty-four. | reported | `p2` | 0.7 | 3:54.1 | -0.11 | OK | Phase 1 fades; source chip 'Transactions of the ACL, 2024' on 'reported'; chart axes draw on 'twenty twenty-four' |
| 3:55.7 | 8 | A Stanford-led team reported this pattern in twenty twenty-four. | twenty twenty-four | `axes` | 1 | 3:55.8 | -0.02 | OK | Phase 1 fades; source chip 'Transactions of the ACL, 2024' on 'reported'; chart axes draw on 'twenty twenty-four' |
| 3:58.4 | 9 | Across the models they tested, answers were most accurate | models they tested | `axLab` | 0.6 | 3:58.4 | +0.01 | OK | Axis labels 'Start', 'Middle', 'End', 'Accuracy' on 'models they tested'; a passage marker at the start on 'tested' |
| 3:59.2 | 9 | Across the models they tested, answers were most accurate | tested | `marker` | 0.5 | 3:58.9 | +0.30 | OK | Axis labels 'Start', 'Middle', 'End', 'Accuracy' on 'models they tested'; a passage marker at the start on 'tested' |
| 4:02.2 | 10 | with the relevant passage at the start or the end of a long input, | relevant passage | `slide` | 1.6 | 4:02.1 | +0.15 | OK | The marker slides from start to end on 'relevant passage'; high point at the start on 'start'; high point at the end on 'the end' |
| 4:03.4 | 10 | with the relevant passage at the start or the end of a long input, | start (nudge -0.4 s) | `start` | 0.5 | 4:03.2 | +0.25 | OK | The marker slides from start to end on 'relevant passage'; high point at the start on 'start'; high point at the end on 'the end' |
| 4:04.5 | 10 | with the relevant passage at the start or the end of a long input, | the end | `end` | 0.5 | 4:04.1 | +0.40 | OK | The marker slides from start to end on 'relevant passage'; high point at the start on 'start'; high point at the end on 'the end' |
| 4:06.6 | 11 | and fell when it sat in the middle, right where our rule sits. | fell | `curve` | 1.4 | 4:06.6 | -0.00 | OK | The U-shaped curve draws on 'fell'; caution badge and 'Lower' at the dip on 'middle'; a navy page 'Insurer's rule' under the dip on 'our rule' |
| 4:07.9 | 11 | and fell when it sat in the middle, right where our rule sits. | middle (nudge -0.3 s) | `dip` | 0.5 | 4:07.7 | +0.17 | OK | The U-shaped curve draws on 'fell'; caution badge and 'Lower' at the dip on 'middle'; a navy page 'Insurer's rule' under the dip on 'our rule' |
| 4:09.5 | 11 | and fell when it sat in the middle, right where our rule sits. | our rule | `clause` | 0.6 | 4:09.1 | +0.43 | OK | The U-shaped curve draws on 'fell'; caution badge and 'Lower' at the dip on 'middle'; a navy page 'Insurer's rule' under the dip on 'our rule' |
| 4:12.0 | 12 | The model has the capacity to read the whole file, | capacity (nudge -0.3 s) | `cap` | 0.8 | 4:11.8 | +0.20 | OK | 'Fits in the window' cross-fades to 'Capacity: yes' on 'capacity' |
| 4:17.5 | 13 | and we still have no evidence about its attention. | attention | `att` | 0.8 | 4:17.3 | +0.22 | OK | 'Used well?' cross-fades to 'Attention: unknown' on 'attention' |
| 4:19.6 | 14 | We find out by testing with the key facts placed in the middle. | testing | `chipsOut` | 0.5 | 4:19.6 | -0.02 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |
| 4:19.6 | 14 | We find out by testing with the key facts placed in the middle. | testing | `toMid` | 1.2 | 4:19.6 | -0.02 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |
| 4:22.1 | 14 | We find out by testing with the key facts placed in the middle. | middle | `tile` | 0.6 | 4:21.8 | +0.26 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |

## Scene 7: Length matters too

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:25.1 | 1 | The longer the input, the worse that middle can get for some models. | longer | `len` | 0.5 | 4:25.1 | -0.07 | OK | Chip 'Length' (navy) on 'longer'; chip 'Position' (light) on 'middle' |
| 4:27.2 | 1 | The longer the input, the worse that middle can get for some models. | middle | `pos` | 0.5 | 4:27.2 | +0.01 | OK | Chip 'Length' (navy) on 'longer'; chip 'Position' (light) on 'middle' |
| 4:29.9 | 2 | A preprint from May twenty twenty-six, still awaiting peer review, | preprint | `pre` | 0.6 | 4:30.0 | -0.12 | OK | Card 'Preprint, May 2026' on 'preprint'; caution 'Not peer reviewed' on 'peer review' |
| 4:33.4 | 2 | A preprint from May twenty twenty-six, still awaiting peer review, | peer review | `peer` | 0.5 | 4:33.0 | +0.32 | OK | Card 'Preprint, May 2026' on 'preprint'; caution 'Not peer reviewed' on 'peer review' |
| 4:34.9 | 3 | tested nine models on school maths and science questions. | nine | `nine` | 0.5 | 4:35.0 | -0.13 | OK | Card 'Nine models, school maths and science' on 'nine' |
| 4:41.0 | 4 | With the question moved from the end to the middle, | end to the middle | `rows` | 0.6 | 4:40.6 | +0.33 | OK | Heading 'End to middle, at 64,000 tokens' and row 'Older model' on 'end to the middle' |
| 4:41.0 | 4 | With the question moved from the end to the middle, | end to the middle | `k64` | 0.6 | 4:40.6 | +0.33 | OK | Heading 'End to middle, at 64,000 tokens' and row 'Older model' on 'end to the middle' |
| 4:43.7 | 5 | an older model lost eighty-eight points at sixty-four thousand tokens, | eighty-eight | `older` | 1.2 | 4:44.1 | -0.43 | OK | Older model's bar grows to 88 points on 'eighty-eight' |
| 4:49.9 | 6 | and for models like that one, the drop grew with input length. | grew | `grow` | 0.6 | 4:49.7 | +0.20 | OK | Caution line 'For such models, the drop grew with input length.' on 'grew' |
| 4:52.1 | 7 | Three of four newer models stayed within six points, | three of four | `three` | 0.6 | 4:52.1 | -0.06 | OK | Line '3 of 4 newer models stayed within 6 points.' with a green tick on 'three of four' |
| 4:56.8 | 8 | yet different filler text brought the losses back for all four. | filler | `fillB` | 0.5 | 4:56.6 | +0.19 | OK | Caution badge on 'filler'; 'Another filler brought losses back for all 4.' on 'back' |
| 4:58.3 | 8 | yet different filler text brought the losses back for all four. | back (nudge -0.6 s) | `fillT` | 0.5 | 4:58.4 | -0.11 | OK | Caution badge on 'filler'; 'Another filler brought losses back for all 4.' on 'back' |
| 5:01.3 | 9 | The effect depends on the model and on what surrounds the question, | depends | `p3` | 0.6 | 5:01.5 | -0.15 | OK | Study fades; tile 'The effect depends on the model and the surrounding text.' on 'depends' |
| 5:01.3 | 9 | The effect depends on the model and on what surrounds the question, | depends | `tileL` | 0.6 | 5:01.5 | -0.15 | OK | Study fades; tile 'The effect depends on the model and the surrounding text.' on 'depends' |
| 5:06.8 | 10 | so only a test on the insurer’s own files tells us how ours behaves. | insurer's own files | `file` | 0.6 | 5:06.6 | +0.19 | OK | A claim-file icon with a question mark appears beside the tile on 'insurer's own files' |

## Scene 8: When documents in a prompt work

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:12.9 | 1 | Putting documents straight into a prompt is a sound design | documents | `stack` | 0.6 | 5:12.8 | +0.13 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:14.3 | 1 | Putting documents straight into a prompt is a sound design | into a prompt | `arrow` | 0.7 | 5:14.1 | +0.16 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:14.8 | 1 | Putting documents straight into a prompt is a sound design | prompt | `frame` | 0.6 | 5:14.5 | +0.34 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:17.4 | 2 | when a few conditions hold. | conditions | `nums` | 0.8 | 5:17.4 | +0.06 | OK | Four empty numbered chips appear down the left |
| 5:20.3 | 3 | The text has to fit with room to spare, | fit | `c1` | 0.6 | 5:20.1 | +0.27 | OK | Condition 1 text on 'fit'; the prompt frame fills to about seventy percent |
| 5:21.0 | 3 | The text has to fit with room to spare, | room to spare | `fill` | 1 | 5:20.6 | +0.34 | OK | Condition 1 text on 'fit'; the prompt frame fills to about seventy percent |
| 5:22.7 | 4 | as our arithmetic showed. | arithmetic | `recall` | 0.5 | 5:22.7 | +0.07 | OK | Recall chip '72,000 of 128,000' under the frame; green tick on condition 1 |
| 5:23.5 | 4 | as our arithmetic showed. | showed | `k1` | 0.4 | 5:23.3 | +0.24 | OK | Recall chip '72,000 of 128,000' under the frame; green tick on condition 1 |
| 5:25.4 | 5 | It has to be readable text, so the model receives words | readable | `c2` | 0.6 | 5:25.3 | +0.13 | OK | Condition 2 text on 'readable' |
| 5:30.0 | 6 | and no jumble from a poor scan. | poor scan | `k2` | 0.4 | 5:29.7 | +0.28 | OK | Green tick on condition 2 on 'poor scan' |
| 5:32.3 | 7 | The files should agree with one another, | agree | `c3` | 0.6 | 5:32.2 | +0.07 | OK | Condition 3 text on 'agree' |
| 5:34.5 | 8 | so there is one answer to find. | one answer | `k3` | 0.4 | 5:34.3 | +0.23 | OK | Green tick on condition 3 on 'one answer' |
| 5:37.8 | 9 | And the question has to be answerable from what we supply. | answerable | `c4` | 0.6 | 5:37.6 | +0.19 | OK | Condition 4 text on 'answerable'; green tick |
| 5:39.2 | 9 | And the question has to be answerable from what we supply. | supply | `k4` | 0.4 | 5:38.7 | +0.48 | OK | Condition 4 text on 'answerable'; green tick |
| 5:42.0 | 10 | Microsoft’s prompt engineering guidance recommends | guidance | `src` | 0.6 | 5:42.0 | +0.06 | OK | Source chip 'Microsoft Learn, prompt engineering' appears bottom-right |
| 5:43.4 | 11 | grounding data whenever answers must be reliable, | grounding | `recallOut` | 0.5 | 5:43.5 | -0.06 | OK | Recall chip fades; label 'Grounding data' under the page stack on 'grounding' |
| 5:43.4 | 11 | grounding data whenever answers must be reliable, | grounding | `gLab` | 0.6 | 5:43.5 | -0.06 | OK | Recall chip fades; label 'Grounding data' under the page stack on 'grounding' |
| 5:49.2 | 12 | and says that the closer the supplied material | supplied material | `dots` | 0.6 | 5:49.0 | +0.14 | OK | Two dots, 'Supplied material' and 'Answer', with a gap line, on 'supplied material' |
| 5:51.0 | 13 | sits to the final answer, | final answer | `closer` | 1.2 | 5:50.9 | +0.11 | OK | The material dot slides closer to the answer dot on 'final answer' |
| 5:54.3 | 14 | the less room there is for error. | error | `less` | 0.5 | 5:54.0 | +0.32 | OK | The gap shrinks; label 'Less room for error' on 'error' |
| 5:55.4 | 15 | For the insurer, that points us toward a focused set of pages | for the insurer | `tail` | 0.5 | 5:55.5 | -0.06 | OK | Gap diagram and source chip fade; takeaway tile appears at the bottom on 'focused' |
| 5:57.8 | 15 | For the insurer, that points us toward a focused set of pages | focused | `take` | 0.7 | 5:57.8 | +0.02 | OK | Gap diagram and source chip fade; takeaway tile appears at the bottom on 'focused' |
| 6:00.1 | 16 | that bear on one question at a time, | one question | `thin` | 0.8 | 6:00.0 | +0.07 | OK | The page stack in the frame thins to two pages on 'one question' |
| 6:03.7 | 17 | and away from handing over everything in the building. | everything | `pile` | 0.6 | 6:04.0 | -0.22 | OK | A faint 'Everything' pile appears with a red stop badge on 'everything' |

## Scene 9: Four ways a long file fails

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:07.8 | 1 | Each of those conditions has a way of failing. | each of those | `cells` | 1.6 | 6:07.9 | -0.11 | OK | Four empty cell frames fade in, one after another |
| 6:11.9 | 2 | A file too long to fit forces a different design, | too long | `c1` | 0.6 | 6:12.0 | -0.07 | OK | Cell 1 'Too long': a block overflowing its window on 'too long' |
| 6:14.2 | 2 | A file too long to fit forces a different design, | different design | `over` | 0.8 | 6:14.5 | -0.31 | OK | Cell 1 'Too long': a block overflowing its window on 'too long' |
| 6:16.5 | 3 | one that selects the relevant passages | selects | `sel` | 0.6 | 6:16.5 | +0.04 | OK | Cell 1 body sentence; three small passages, one highlighted, on 'selects' |
| 6:19.3 | 4 | before the model sees anything. | model sees | `into` | 0.9 | 6:19.0 | +0.27 | OK | The highlighted passage moves into the window |
| 6:21.7 | 5 | Two versions of the same guidance, dated differently, | two versions | `c2` | 0.6 | 6:21.8 | -0.06 | OK | Cell 2 'Conflicting versions': two pages 'Older' and 'Newer' on 'two versions' |
| 6:26.8 | 6 | can lead the model to quote either without telling us, | quote either | `quote` | 0.8 | 6:26.3 | +0.44 | OK | Both pages link to one quote mark on 'quote either' |
| 6:31.9 | 7 | so conflicts between files are a risk we look for. | risk | `chk` | 0.5 | 6:31.5 | +0.38 | OK | Caution badge 'Check' on cell 2 on 'risk' |
| 6:33.9 | 8 | Scanned pages reach a text model as whatever extraction recovers, | scanned pages | `c3` | 0.6 | 6:33.9 | -0.06 | OK | Cell 3 'Poor scans': a jagged noisy page on 'scanned pages' |
| 6:42.8 | 9 | so a poor scan or a tangled table arrives as noise. | noise | `noise` | 0.5 | 6:42.4 | +0.38 | OK | Cell 3 body 'Poor extraction reaches the model as noise.' on 'noise' |
| 6:44.0 | 10 | Confidential material raises the question of who can see what we send, | confidential | `c4` | 0.6 | 6:44.1 | -0.06 | OK | Cell 4 'Confidential and costly': a padlock on 'confidential' |
| 6:50.0 | 11 | and Microsoft’s data privacy page | privacy page | `p2` | 0.6 | 6:50.0 | -0.02 | OK | Grid fades out; privacy panel heading 'Microsoft data privacy page' on 'privacy page' |
| 6:51.7 | 12 | for models it sells directly says that | sells directly | `date` | 0.5 | 6:51.6 | +0.08 | OK | Date line 'Updated 15 December 2026' under the heading |
| 6:56.4 | 13 | prompts and completions are not available to other customers | other customers | `r1` | 0.6 | 6:56.3 | +0.04 | OK | Row 1 with green tick: 'Not available to other customers.' |
| 6:57.8 | 14 | or to model providers, and are not used to train foundation models | model providers | `r2` | 0.6 | 6:57.9 | -0.07 | OK | Row 2: 'Not available to model providers.'; row 3 starts: 'Not used to train foundation models' |
| 7:00.2 | 14 | or to model providers, and are not used to train foundation models | train | `r3` | 0.6 | 7:00.5 | -0.24 | OK | Row 2: 'Not available to model providers.'; row 3 starts: 'Not used to train foundation models' |
| 7:03.0 | 15 | without the client’s permission. | permission | `r3b` | 0.5 | 7:02.9 | +0.14 | OK | Row 3 completes '...without permission.' with its tick |
| 7:04.4 | 16 | On pay-per-token deployments, each extra token adds to the cost, | pay-per-token | `p3` | 0.6 | 7:04.5 | -0.08 | OK | Panel fades; a page stack grows beside the bar 'Cost, pay per token' that grows with it on 'extra token' |
| 7:06.9 | 16 | On pay-per-token deployments, each extra token adds to the cost, | extra token | `grow` | 1.4 | 7:06.8 | +0.20 | OK | Panel fades; a page stack grows beside the bar 'Cost, pay per token' that grows with it on 'extra token' |
| 7:11.7 | 17 | and a long prompt adds to the wait, though a long answer adds more. | wait | `wait` | 1.2 | 7:11.4 | +0.27 | OK | The 'Waiting time' bar grows on 'wait' |
| 7:18.8 | 18 | Stuffed with paperwork, a prompt is slow and dear each time it runs, | each time | `calls` | 1 | 7:18.9 | -0.08 | OK | Row 'Stuffed prompt': three call chips, each with a long cost bar, on 'each time' |
| 7:20.9 | 19 | and a focused prompt is quicker and cheaper on every call. | focused | `foc` | 1 | 7:20.8 | +0.09 | OK | Row 'Focused prompt': three call chips with short bars on 'focused' |
