# Narration-to-animation synchronization matrix: Segment 1

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment1_video.html`. Total runtime 7:51.7. Anchors checked: 168. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 19.4 | 15.216 | 5 | OK |  |
| 2 | s02 | 22.2 | 18.0 | 5 | OK |  |
| 3 | s03 | 23.0 | 18.792 | 6 | OK |  |
| 4 | s04 | 59.3 | 52.536 | 14 | OK |  |
| 5 | s05 | 97.7 | 86.688 | 24 | OK |  |
| 6 | s06 | 69.2 | 60.384 | 18 | OK |  |
| 7 | s07 | 57.6 | 51.096 | 13 | OK |  |
| 8 | s08 | 55.3 | 48.0 | 17 | OK |  |
| 9 | s09 | 68.1 | 61.128 | 17 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 7:03.0 | 9 | `quote` | quote either | +0.52 |
| 3:38.4 | 5 | `tick` | track | +0.51 |
| 4:29.1 | 6 | `start` | start | +0.51 |
| 4:35.6 | 6 | `clause` | insurer's rule | +0.50 |
| 1:02.6 | 3 | `ring` | first | +0.49 |
| 1:02.6 | 3 | `here` | first | +0.49 |
| 6:15.8 | 8 | `k4` | supply | +0.48 |
| 7:14.3 | 9 | `noise` | noise | +0.47 |
| 4:40.8 | 6 | `cap` | capacity | +0.45 |
| 5:05.8 | 7 | `axisL` | longer | +0.45 |

## Scene 1: Tokens, Windows and Long Documents

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:02.1 | 1 | Before the insurer’s claim files go anywhere near a model, | claim files | `docs` | 0.6 | 0:01.9 | +0.21 | OK | A stack of claim files appears left on 'claim files'; the model appears right on 'model' |
| 0:04.1 | 1 | Before the insurer’s claim files go anywhere near a model, | model | `bot` | 0.6 | 0:03.7 | +0.36 | OK | A stack of claim files appears left on 'claim files'; the model appears right on 'model' |
| 0:05.5 | 2 | we need three answers. | three answers | `slots` | 0.7 | 0:05.4 | +0.05 | OK | Three empty answer slots fade in along the bottom on 'three answers' |
| 0:09.2 | 3 | What does the model actually receive? | receive | `fly` | 1.4 | 0:08.8 | +0.40 | OK | A page travels along the dotted path to the model; slot 1 fills 'What goes in?' on 'receive' |
| 0:09.2 | 3 | What does the model actually receive? | receive | `q1` | 0.6 | 0:08.8 | +0.40 | OK | A page travels along the dotted path to the model; slot 1 fills 'What goes in?' on 'receive' |
| 0:10.4 | 4 | How much can one request hold? | how much | `q2` | 0.6 | 0:10.5 | -0.06 | OK | Slot 2 fills 'How much fits?' on 'how much' |
| 0:17.0 | 5 | And does it give every part of a long file the same attention? | attention | `q3` | 0.6 | 0:17.0 | -0.00 | OK | Slot 3 fills 'How well is it held?' on 'attention' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:20.2 | 1 | So we answer those three questions in order. | so we | `intro` | 0.6 | 0:20.4 | -0.11 | OK | Intro line and three number chips appear down the left on 'in order'; a connector joins them |
| 0:22.6 | 1 | So we answer those three questions in order. | in order | `nums` | 0.5 | 0:22.4 | +0.26 | OK | Intro line and three number chips appear down the left on 'in order'; a connector joins them |
| 0:22.6 | 1 | So we answer those three questions in order. | in order | `spine` | 1 | 0:22.4 | +0.26 | OK | Intro line and three number chips appear down the left on 'in order'; a connector joins them |
| 0:24.7 | 2 | First, the words every limit is counted in: | words | `i1` | 0.6 | 0:24.9 | -0.16 | OK | Item 1 appears beside chip 1 on 'words' |
| 0:27.8 | 3 | token, context window and maximum output. | token | `t1` | 0.5 | 0:27.8 | -0.06 | OK | Three term pills appear under item 1, each on its own word |
| 0:28.3 | 3 | token, context window and maximum output. | context window | `t2` | 0.5 | 0:28.7 | -0.34 | OK | Three term pills appear under item 1, each on its own word |
| 0:30.2 | 3 | token, context window and maximum output. | maximum output | `t3` | 0.5 | 0:30.2 | -0.04 | OK | Three term pills appear under item 1, each on its own word |
| 0:32.6 | 4 | Then how well a model holds a long prompt. | how well | `i2` | 0.6 | 0:32.5 | +0.08 | OK | Item 2 appears beside chip 2 on 'how well' |
| 0:38.0 | 5 | And last, when the insurer’s documents belong in a prompt. | documents | `i3` | 0.6 | 0:38.0 | +0.00 | OK | Item 3 appears beside chip 3 on 'documents' |

## Scene 3: What this module builds

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:42.5 | 1 | Across the week we build four abilities, each on the one before. | across | `intro` | 0.6 | 0:42.6 | -0.11 | OK | Intro line; four empty steps of a staircase rise in on 'four abilities' and lift in turn on 'each on' |
| 0:44.4 | 1 | Across the week we build four abilities, each on the one before. | four abilities | `steps` | 0.8 | 0:44.4 | +0.05 | OK | Intro line; four empty steps of a staircase rise in on 'four abilities' and lift in turn on 'each on' |
| 0:45.8 | 1 | Across the week we build four abilities, each on the one before. | each on | `lift` | 0.6 | 0:45.9 | -0.13 | OK | Intro line; four empty steps of a staircase rise in on 'four abilities' and lift in turn on 'each on' |
| 0:50.0 | 2 | We explain how a model behaves, | behaves | `a1` | 0.6 | 0:49.7 | +0.30 | OK | Step 1 fills: 'Explain how models behave' on 'behaves' |
| 0:51.5 | 3 | find the real problem behind a request, | real problem | `a2` | 0.6 | 0:51.4 | +0.10 | OK | Step 2 fills: 'Find the real problem' on 'real problem' |
| 0:54.4 | 4 | write a prompt that says what success is, | prompt | `a3` | 0.6 | 0:54.2 | +0.20 | OK | Step 3 fills: 'Write a prompt that says what success is' on 'prompt' |
| 0:57.2 | 5 | and check what comes back before anyone relies on it. | check | `a4` | 0.6 | 0:57.2 | -0.08 | OK | Step 4 fills on 'check'; a route line draws over the steps to a green 'An answer we can defend' on 'relies' |
| 0:57.8 | 5 | and check what comes back before anyone relies on it. | comes back | `route` | 1.4 | 0:57.6 | +0.18 | OK | Step 4 fills on 'check'; a route line draws over the steps to a green 'An answer we can defend' on 'relies' |
| 0:59.2 | 5 | and check what comes back before anyone relies on it. | relies | `defend` | 0.6 | 0:58.8 | +0.33 | OK | Step 4 fills on 'check'; a route line draws over the steps to a green 'An answer we can defend' on 'relies' |
| 1:02.6 | 6 | Everything else rests on the first. | first | `ring` | 0.6 | 1:02.1 | +0.49 | OK | Step 1 is outlined and a 'We start here' pill appears under it on 'first' |
| 1:02.6 | 6 | Everything else rests on the first. | first | `here` | 0.6 | 1:02.1 | +0.49 | OK | Step 1 is outlined and a 'We start here' pill appears under it on 'first' |

## Scene 4: Three words for what a model takes in

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:06.0 | 1 | A model never sees words the way we do. | never sees | `sent` | 0.6 | 1:06.0 | -0.01 | OK | Column 1: the sentence 'Claims are too slow.' appears as plain text |
| 1:10.1 | 2 | It receives tokens, which are pieces of text: sometimes a whole word, | tokens | `head1` | 0.5 | 1:10.2 | -0.14 | OK | Head pill 'Token' on 'tokens'; the sentence cross-fades into six token chips on 'pieces' |
| 1:11.6 | 2 | It receives tokens, which are pieces of text: sometimes a whole word, | pieces | `split` | 0.7 | 1:11.6 | +0.02 | OK | Head pill 'Token' on 'tokens'; the sentence cross-fades into six token chips on 'pieces' |
| 1:15.9 | 3 | sometimes a fragment of one, sometimes a single mark of punctuation. | fragment | `frag` | 0.4 | 1:15.8 | +0.12 | OK | Chip 's' lights on 'fragment'; chip '.' lights on 'punctuation' |
| 1:19.2 | 3 | sometimes a fragment of one, sometimes a single mark of punctuation. | punctuation | `punct` | 0.4 | 1:19.0 | +0.23 | OK | Chip 's' lights on 'fragment'; chip '.' lights on 'punctuation' |
| 1:22.2 | 4 | We rarely see the split, | split | `illus` | 0.5 | 1:21.8 | +0.40 | OK | Grey caption 'Illustrative split' appears under the chips |
| 1:25.1 | 5 | yet limits and charges are all counted in tokens, | counted | `count` | 0.6 | 1:25.0 | +0.03 | OK | Counter tile '6 tokens' appears on 'counted' |
| 1:28.8 | 6 | and every response from the model reports how many it used. | reports | `usage` | 0.6 | 1:28.4 | +0.36 | OK | A code-style usage card 'usage  total_tokens: 6' appears on 'reports' |
| 1:31.3 | 7 | The context window is the total number of tokens the model can process | context window | `head2` | 0.5 | 1:31.3 | -0.03 | OK | Column 2: head pill 'Context window' and an empty window frame on 'context window' |
| 1:32.6 | 7 | The context window is the total number of tokens the model can process | total | `frame` | 0.6 | 1:32.7 | -0.04 | OK | Column 2: head pill 'Context window' and an empty window frame on 'context window' |
| 1:37.1 | 8 | in one request, and the question and the answer both draw on it. | question | `qblk` | 0.7 | 1:37.2 | -0.09 | OK | Inside the frame a 'Question' block fills on 'question', then an 'Answer' block on 'answer' |
| 1:38.3 | 8 | in one request, and the question and the answer both draw on it. | answer | `ablk` | 0.7 | 1:38.2 | +0.12 | OK | Inside the frame a 'Question' block fills on 'question', then an 'Answer' block on 'answer' |
| 1:40.7 | 9 | The maximum output is a separate cap on how long the answer may be, | maximum output | `head3` | 0.5 | 1:40.7 | +0.02 | OK | Column 3: head pill 'Maximum output'; an answer column with a dashed cap line on 'cap' |
| 1:42.8 | 9 | The maximum output is a separate cap on how long the answer may be, | cap | `cap` | 0.6 | 1:42.4 | +0.40 | OK | Column 3: head pill 'Maximum output'; an answer column with a dashed cap line on 'cap' |
| 1:48.2 | 10 | and Microsoft’s documentation adds that it is an upper limit | upper limit | `upper` | 0.5 | 1:48.0 | +0.21 | OK | Label 'Upper limit' appears at the dashed line on 'upper limit' |
| 1:49.7 | 11 | and carries no promise of a response that long. | no promise | `actual` | 1 | 1:49.8 | -0.03 | OK | The answer column rises only part way; label 'Actual answer' on 'no promise' |
| 1:52.7 | 12 | Two pages with the same word count can differ in token count, | two pages | `p2` | 0.6 | 1:52.8 | -0.06 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:54.2 | 12 | Two pages with the same word count can differ in token count, | word count | `pages` | 0.6 | 1:54.2 | -0.01 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:55.9 | 12 | Two pages with the same word count can differ in token count, | token count | `bars` | 0.9 | 1:55.6 | +0.25 | OK | All three columns fade out; two pages side by side with an equal word count label, token bars of different lengths |
| 1:57.3 | 13 | so we count tokens, and never pages, | count tokens | `tokLab` | 0.5 | 1:57.4 | -0.06 | OK | The token bars get the label 'Tokens'; the word-count label greys out on 'never pages' |
| 1:58.5 | 13 | so we count tokens, and never pages, | never pages | `grey` | 0.5 | 1:58.6 | -0.06 | OK | The token bars get the label 'Tokens'; the word-count label greys out on 'never pages' |
| 2:01.7 | 14 | when a client asks whether something fits. | fits (nudge -0.3 s) | `rule` | 0.6 | 2:01.3 | +0.34 | OK | Tile 'Count tokens, never pages.' appears under the pages on 'fits' |

## Scene 5: A token budget for one request

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:05.3 | 1 | Microsoft publishes these limits for each model it sells directly, | publishes | `src` | 0.6 | 2:05.5 | -0.11 | OK | Source card 'Published limits, Microsoft Learn' appears top-left on 'publishes' |
| 2:12.9 | 2 | and as of December twenty twenty-six they differ widely. | differ widely | `axis` | 1 | 2:12.7 | +0.23 | OK | A token axis from zero to 1,100,000 draws across on 'differ widely' |
| 2:14.6 | 3 | Context windows run from about one hundred twenty-eight thousand | context windows | `ctxRow` | 0.5 | 2:14.7 | -0.06 | OK | Row 'Context window' appears on 'context windows'; its bar starts at 128,000 on 'one hundred' |
| 2:16.8 | 3 | Context windows run from about one hundred twenty-eight thousand | one hundred (nudge +0.6 s) | `ctxBar` | 0.9 | 2:16.9 | -0.10 | OK | Row 'Context window' appears on 'context windows'; its bar starts at 128,000 on 'one hundred' |
| 2:19.6 | 4 | tokens to just over one million, and the cap on output runs | one million | `ctxMax` | 1.1 | 2:19.9 | -0.27 | OK | The context bar grows to 1,050,000 on 'one million' |
| 2:23.3 | 5 | from about four thousand to one hundred twenty-eight thousand. | four thousand | `outBar` | 0.9 | 2:23.3 | -0.02 | OK | Row 'Max output' bar from 4,096 to 128,000 on 'four thousand', same scale |
| 2:27.6 | 6 | The same page warns that input and output allowances | warns | `warn` | 0.5 | 2:27.6 | -0.07 | OK | Caution badge on 'warns' |
| 2:31.7 | 7 | cannot always be used together, so we budget each request ourselves. | together | `warnT` | 0.5 | 2:31.7 | -0.01 | OK | Caution text 'Input and output limits are not additive.' on 'together'; phase 1 fades on 'so we budget' |
| 2:32.5 | 7 | cannot always be used together, so we budget each request ourselves. | so we budget | `p2` | 0.6 | 2:32.6 | -0.12 | OK | Caution text 'Input and output limits are not additive.' on 'together'; phase 1 fades on 'so we budget' |
| 2:36.3 | 8 | Take an illustrative window of one hundred twenty-eight thousand. | illustrative | `hypo` | 0.5 | 2:36.2 | +0.02 | OK | Grey pill 'Illustrative' on 'illustrative'; an empty window bar 'Window 128,000 tokens' and the row label 'Plan' on 'window' |
| 2:37.1 | 8 | Take an illustrative window of one hundred twenty-eight thousand. | window | `win` | 1 | 2:36.9 | +0.20 | OK | Grey pill 'Illustrative' on 'illustrative'; an empty window bar 'Window 128,000 tokens' and the row label 'Plan' on 'window' |
| 2:40.6 | 9 | Our instructions take two thousand tokens, | instructions | `ins` | 0.6 | 2:40.7 | -0.06 | OK | Navy sliver 'Instructions 2,000' at the left of the window on 'instructions' |
| 2:44.6 | 10 | and the insurer’s claim files take sixty thousand, | claim files | `pap` | 1 | 2:44.4 | +0.29 | OK | Blue block 'Claim files 60,000' grows across the window on 'claim files' |
| 2:47.5 | 11 | so the input is sixty-two thousand. | input | `inp` | 0.7 | 2:47.4 | +0.10 | OK | A bracket over both blocks with 'Input 62,000' on 'input' |
| 2:51.0 | 12 | Next we reserve room for the answer. | reserve | `resv` | 0.6 | 2:51.0 | +0.02 | OK | A dashed outline marks the next ten thousand tokens on 'reserve' |
| 2:56.0 | 13 | Setting the maximum output to ten thousand | ten thousand | `ans` | 0.8 | 2:55.7 | +0.28 | OK | The outline fills light blue, 'Reserved for the answer 10,000', on 'ten thousand' |
| 2:59.1 | 14 | keeps that much of the window free for the reply. | free | `free` | 0.5 | 2:58.8 | +0.37 | OK | The reserved block takes a navy outline on 'free' |
| 3:03.1 | 15 | Input plus reserve comes to seventy-two thousand, | seventy-two | `tot` | 0.6 | 3:03.1 | -0.04 | OK | A bracket under input and reserve with 'Input + reserve 72,000' on 'seventy-two' |
| 3:05.8 | 16 | which leaves fifty-six thousand as remaining room. | fifty-six | `spare` | 0.7 | 3:05.5 | +0.27 | OK | Green area 'Remaining 56,000' fills the rest of the window on 'fifty-six' |
| 3:10.7 | 18 | Capacity is what the window can hold, | capacity | `cap` | 0.7 | 3:10.7 | -0.06 | OK | Below, a second empty bar on the same scale, row label 'Usage', caption 'Capacity 128,000' on 'capacity' |
| 3:14.6 | 19 | and usage is what one call actually spends. | usage | `use` | 0.5 | 3:14.6 | +0.00 | OK | The word 'Usage' turns navy on 'usage' |
| 3:19.0 | 20 | Say the reply comes back at three thousand tokens. | reply | `uin` | 0.8 | 3:18.8 | +0.15 | OK | Usage bar: input 62,000 fills, then a narrow 'Out 3,000' block on 'three thousand' |
| 3:20.4 | 20 | Say the reply comes back at three thousand tokens. | three thousand | `uout` | 0.5 | 3:20.0 | +0.38 | OK | Usage bar: input 62,000 fills, then a narrow 'Out 3,000' block on 'three thousand' |
| 3:22.8 | 21 | The usage report shows sixty-two thousand in and three thousand out, | usage report | `card` | 0.6 | 3:22.7 | +0.09 | OK | A code card 'usage: input 62,000, output 3,000' appears right on 'usage report' |
| 3:28.7 | 22 | so it used sixty-five thousand of one hundred twenty-eight thousand. | sixty-five | `used` | 0.6 | 3:28.8 | -0.06 | OK | Label 'Used 65,000 of 128,000' at the end of the usage bar on 'sixty-five' |
| 3:33.1 | 23 | Per-token pricing charges for the tokens a call uses, | pricing | `bill` | 0.5 | 3:33.2 | -0.03 | OK | Label 'Billed on tokens used' under the usage bar on 'pricing' |
| 3:38.4 | 24 | so usage is the number we track on every run. | track | `tick` | 0.5 | 3:37.9 | +0.51 | OK | Green tick on the usage card on 'track' |

## Scene 6: Where a fact sits matters

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:42.4 | 1 | Fitting inside the window and being used well inside it | fitting | `fits` | 0.6 | 3:42.6 | -0.15 | OK | Chip 'Fits in the window' with a tick on 'fitting'; chip 'Used well?' on 'used well' |
| 3:44.6 | 1 | Fitting inside the window and being used well inside it | used well | `used` | 0.6 | 3:44.7 | -0.09 | OK | Chip 'Fits in the window' with a tick on 'fitting'; chip 'Used well?' on 'used well' |
| 3:48.1 | 2 | are different things, and the insurer’s files show why. | insurer's files | `strip` | 1 | 3:47.9 | +0.23 | OK | A long file strip 'Insurer's claim files, 60,000 tokens' draws across on 'insurer's files' |
| 3:52.0 | 3 | Say the bundle holds an illustrative rule on its middle pages: | illustrative | `illus` | 0.5 | 3:51.8 | +0.19 | OK | Grey pill 'Illustrative' on 'illustrative'; the middle pages of the strip turn navy on 'middle pages' |
| 3:53.7 | 3 | Say the bundle holds an illustrative rule on its middle pages: | middle pages | `mid` | 0.6 | 3:53.4 | +0.31 | OK | Grey pill 'Illustrative' on 'illustrative'; the middle pages of the strip turn navy on 'middle pages' |
| 3:57.1 | 4 | claims above a set amount need a second approval. | second approval | `rule` | 0.7 | 3:56.8 | +0.28 | OK | Rule card 'Claims above a set amount need a second approval.' rises from the middle on 'second approval' |
| 3:59.2 | 5 | We ask which approvals a large claim needs. | which approvals | `ques` | 0.6 | 3:59.3 | -0.10 | OK | Question card 'Which approvals does a large claim need?' on 'which approvals' |
| 4:04.1 | 6 | If the model leans on the first and last pages, | first | `gS` | 0.5 | 4:03.7 | +0.42 | OK | The first pages glow on 'first'; the last pages glow on 'last pages' |
| 4:04.7 | 6 | If the model leans on the first and last pages, | last pages | `gE` | 0.5 | 4:04.4 | +0.31 | OK | The first pages glow on 'first'; the last pages glow on 'last pages' |
| 4:06.6 | 7 | the answer can sound complete and still leave that rule out. | sound complete | `ans` | 0.6 | 4:06.5 | +0.14 | OK | Answer card 'One approval, by the claims handler.' on 'sound complete'; caution 'Rule left out' on 'leave' |
| 4:08.2 | 7 | the answer can sound complete and still leave that rule out. | leave | `miss` | 0.5 | 4:08.3 | -0.01 | OK | Answer card 'One approval, by the claims handler.' on 'sound complete'; caution 'Rule left out' on 'leave' |
| 4:10.2 | 8 | Researchers saw this pattern in twenty twenty-four, | researchers | `p2` | 0.7 | 4:10.3 | -0.06 | OK | Phase 1 fades; source chip 'Transactions of the ACL, 2024' and chart axes appear on 'researchers' |
| 4:12.5 | 8 | Researchers saw this pattern in twenty twenty-four, | twenty twenty-four | `axes` | 1 | 4:12.6 | -0.13 | OK | Phase 1 fades; source chip 'Transactions of the ACL, 2024' and chart axes appear on 'researchers' |
| 4:14.5 | 9 | in a study published in the Transactions of the Association | study | `axLab` | 0.6 | 4:14.5 | -0.03 | OK | Axis labels 'Start', 'Middle', 'End' and the axis title fade in on 'study' |
| 4:20.8 | 11 | They tested models with the answer placed | tested | `marker` | 0.5 | 4:20.7 | +0.01 | OK | A passage marker appears at the start of the position axis on 'tested' |
| 4:22.9 | 12 | at different points in a long input. | different points | `slide` | 1.6 | 4:23.1 | -0.15 | OK | The marker slides from start to end on 'different points' |
| 4:29.1 | 13 | Accuracy was highest with the answer at the start or the end, | start | `start` | 0.5 | 4:28.6 | +0.51 | OK | High point at the start on 'start'; high point at the end on 'end' |
| 4:29.7 | 13 | Accuracy was highest with the answer at the start or the end, | the end | `end` | 0.5 | 4:29.4 | +0.34 | OK | High point at the start on 'start'; high point at the end on 'end' |
| 4:30.9 | 14 | and it fell when the answer sat in the middle. | fell | `curve` | 1.4 | 4:30.9 | +0.02 | OK | The U-shaped curve draws on 'fell'; caution badge and 'Lower' at the dip on 'middle' |
| 4:32.8 | 14 | and it fell when the answer sat in the middle. | middle | `dip` | 0.5 | 4:32.5 | +0.27 | OK | The U-shaped curve draws on 'fell'; caution badge and 'Lower' at the dip on 'middle' |
| 4:35.6 | 15 | That is exactly where the insurer’s rule sits. | insurer's rule | `clause` | 0.6 | 4:35.1 | +0.50 | OK | A navy page 'Insurer's rule' appears under the dip on 'insurer's rule' |
| 4:40.8 | 16 | So a model that can read a whole file has the capacity, | capacity | `cap` | 0.8 | 4:40.3 | +0.45 | OK | 'Fits in the window' cross-fades to 'Capacity: yes' on 'capacity' |
| 4:44.2 | 17 | and we still have no evidence about its attention. | attention | `att` | 0.8 | 4:43.9 | +0.23 | OK | 'Used well?' cross-fades to 'Attention: unknown' on 'attention' |
| 4:46.2 | 18 | We find out by testing with the key facts placed in the middle. | testing | `chipsOut` | 0.5 | 4:46.3 | -0.01 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |
| 4:46.2 | 18 | We find out by testing with the key facts placed in the middle. | testing | `toMid` | 1.2 | 4:46.3 | -0.01 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |
| 4:48.7 | 18 | We find out by testing with the key facts placed in the middle. | middle | `tile` | 0.6 | 4:48.4 | +0.28 | OK | The marker moves to the middle on 'testing'; tile 'Test with the key facts in the middle.' on 'middle' |

## Scene 7: Length matters too

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:51.6 | 1 | Position is one effect, and the length of the input is another. | position | `pos` | 0.5 | 4:51.7 | -0.11 | OK | Chip 'Position' (light) on 'position'; chip 'Length' (navy) on 'length' |
| 4:53.9 | 1 | Position is one effect, and the length of the input is another. | length | `len` | 0.5 | 4:54.1 | -0.18 | OK | Chip 'Position' (light) on 'position'; chip 'Length' (navy) on 'length' |
| 4:59.2 | 2 | In July twenty twenty-five the company Chroma tested eighteen models | chroma | `chroma` | 0.6 | 4:58.9 | +0.38 | OK | Study card 'Chroma, July 2025' on 'Chroma'; pill 'Eighteen models' on 'eighteen' |
| 5:00.1 | 2 | In July twenty twenty-five the company Chroma tested eighteen models | eighteen | `n18` | 0.5 | 4:59.9 | +0.19 | OK | Study card 'Chroma, July 2025' on 'Chroma'; pill 'Eighteen models' on 'eighteen' |
| 5:03.1 | 3 | and found answers grew less reliable as the input got longer, | less reliable | `line` | 1.6 | 5:02.8 | +0.25 | OK | A reliability line draws downward on 'less reliable'; axis label 'Input length' on 'longer' |
| 5:05.8 | 3 | and found answers grew less reliable as the input got longer, | longer | `axisL` | 0.5 | 5:05.3 | +0.45 | OK | A reliability line draws downward on 'less reliable'; axis label 'Input length' on 'longer' |
| 5:08.4 | 4 | even when the task stayed the same. | same | `same` | 0.5 | 5:08.0 | +0.39 | OK | Pill 'Same task' on 'same' |
| 5:09.4 | 5 | A May twenty twenty-six preprint, still awaiting peer review, | may | `p2` | 0.5 | 5:09.5 | -0.10 | OK | Phase 1 fades; card 'Preprint, May 2026' on 'May'; caution 'Not peer reviewed' on 'peer review' |
| 5:09.4 | 5 | A May twenty twenty-six preprint, still awaiting peer review, | may | `pre` | 0.6 | 5:09.5 | -0.10 | OK | Phase 1 fades; card 'Preprint, May 2026' on 'May'; caution 'Not peer reviewed' on 'peer review' |
| 5:12.6 | 5 | A May twenty twenty-six preprint, still awaiting peer review, | peer review | `peer` | 0.5 | 5:12.3 | +0.29 | OK | Phase 1 fades; card 'Preprint, May 2026' on 'May'; caution 'Not peer reviewed' on 'peer review' |
| 5:14.2 | 6 | tested nine models on school maths and science questions. | nine | `nine` | 0.5 | 5:14.3 | -0.11 | OK | Card 'Nine models, school maths and science' on 'nine' |
| 5:20.6 | 7 | Moving the question from the end to the middle at sixty-four thousand | middle | `rows` | 0.6 | 5:20.4 | +0.18 | OK | Rows 'Older model' and 'Newer relative' on 'middle'; heading 'End to middle, at 64,000 tokens' on 'sixty-four' |
| 5:21.1 | 7 | Moving the question from the end to the middle at sixty-four thousand | sixty-four | `k64` | 0.5 | 5:21.1 | +0.02 | OK | Rows 'Older model' and 'Newer relative' on 'middle'; heading 'End to middle, at 64,000 tokens' on 'sixty-four' |
| 5:24.3 | 8 | tokens cost one older model eighty-eight points, | eighty-eight | `older` | 1.2 | 5:24.6 | -0.29 | OK | Older model's bar grows to 88 points on 'eighty-eight' |
| 5:27.6 | 9 | and a newer relative thirty-two. | thirty-two | `newer` | 1 | 5:27.3 | +0.29 | OK | Newer relative's bar grows to 32 points, same scale, on 'thirty-two' |
| 5:29.0 | 10 | Three of four newer models stayed within six points, | three of four | `three` | 0.6 | 5:29.1 | -0.06 | OK | Line '3 of 4 newer models: within 6 points' with a green tick on 'three of four' |
| 5:33.9 | 11 | yet a different filler brought the losses back for all four. | filler | `fillB` | 0.5 | 5:33.6 | +0.29 | OK | Caution badge on 'filler'; 'Other filler: losses return for all 4' on 'back' |
| 5:34.9 | 11 | yet a different filler brought the losses back for all four. | back (nudge -0.6 s) | `fillT` | 0.5 | 5:35.0 | -0.05 | OK | Caution badge on 'filler'; 'Other filler: losses return for all 4' on 'back' |
| 5:37.4 | 12 | So the effect depends on the model and on what surrounds the question, | so the effect | `p3` | 0.6 | 5:37.4 | -0.06 | OK | Phase 2 fades; tile 'The effect depends on the model and the surrounding text.' on 'depends' |
| 5:38.1 | 12 | So the effect depends on the model and on what surrounds the question, | depends | `tileL` | 0.6 | 5:38.2 | -0.04 | OK | Phase 2 fades; tile 'The effect depends on the model and the surrounding text.' on 'depends' |
| 5:43.6 | 13 | and only a test on the insurer’s own files tells us how ours behaves. | insurer's own files | `file` | 0.6 | 5:43.4 | +0.24 | OK | A claim-file icon with a question mark appears beside the tile on 'insurer's own files' |

## Scene 8: When documents in a prompt work

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:49.6 | 1 | Putting documents straight into a prompt is a sound design | documents | `stack` | 0.6 | 5:49.5 | +0.13 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:51.0 | 1 | Putting documents straight into a prompt is a sound design | into a prompt | `arrow` | 0.7 | 5:50.8 | +0.16 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:51.5 | 1 | Putting documents straight into a prompt is a sound design | prompt | `frame` | 0.6 | 5:51.1 | +0.34 | OK | Right: a page stack, an arrow and a prompt frame appear on 'documents' and 'prompt' |
| 5:54.1 | 2 | when a few conditions hold. | conditions | `nums` | 0.8 | 5:54.0 | +0.06 | OK | Four empty numbered chips appear down the left |
| 5:57.0 | 3 | The text has to fit with room to spare, | fit | `c1` | 0.6 | 5:56.7 | +0.27 | OK | Condition 1 text on 'fit'; the prompt frame fills to about seventy percent |
| 5:57.6 | 3 | The text has to fit with room to spare, | room to spare | `fill` | 1 | 5:57.3 | +0.34 | OK | Condition 1 text on 'fit'; the prompt frame fills to about seventy percent |
| 5:59.4 | 4 | as our arithmetic showed. | arithmetic | `recall` | 0.5 | 5:59.3 | +0.07 | OK | Recall chip '72,000 of 128,000' under the frame; green tick on condition 1 |
| 6:00.2 | 4 | as our arithmetic showed. | showed | `k1` | 0.4 | 5:59.9 | +0.24 | OK | Recall chip '72,000 of 128,000' under the frame; green tick on condition 1 |
| 6:02.1 | 5 | It has to be readable text, so the model receives words | readable | `c2` | 0.6 | 6:02.0 | +0.13 | OK | Condition 2 text on 'readable' |
| 6:06.7 | 6 | and no jumble from a poor scan. | poor scan | `k2` | 0.4 | 6:06.4 | +0.28 | OK | Green tick on condition 2 on 'poor scan' |
| 6:08.9 | 7 | The files should agree with one another, | agree | `c3` | 0.6 | 6:08.8 | +0.07 | OK | Condition 3 text on 'agree' |
| 6:11.2 | 8 | so there is one answer to find. | one answer | `k3` | 0.4 | 6:10.9 | +0.23 | OK | Green tick on condition 3 on 'one answer' |
| 6:14.4 | 9 | And the question has to be answerable from what we supply. | answerable | `c4` | 0.6 | 6:14.3 | +0.19 | OK | Condition 4 text on 'answerable'; green tick |
| 6:15.8 | 9 | And the question has to be answerable from what we supply. | supply | `k4` | 0.4 | 6:15.3 | +0.48 | OK | Condition 4 text on 'answerable'; green tick |
| 6:18.7 | 10 | Microsoft’s prompt engineering guidance recommends | guidance | `src` | 0.6 | 6:18.6 | +0.06 | OK | Source chip 'Microsoft Learn, prompt engineering' appears bottom-right |
| 6:20.0 | 11 | grounding data whenever answers must be reliable, | grounding | `recallOut` | 0.5 | 6:20.1 | -0.06 | OK | Recall chip fades; label 'Grounding data' under the page stack on 'grounding' |
| 6:20.0 | 11 | grounding data whenever answers must be reliable, | grounding | `gLab` | 0.6 | 6:20.1 | -0.06 | OK | Recall chip fades; label 'Grounding data' under the page stack on 'grounding' |
| 6:25.8 | 12 | and says that the closer the supplied material | supplied material | `dots` | 0.6 | 6:25.7 | +0.14 | OK | Two dots, 'Supplied material' and 'Answer', with a gap line, on 'supplied material' |
| 6:27.6 | 13 | sits to the final answer, | final answer | `closer` | 1.2 | 6:27.5 | +0.11 | OK | The material dot slides closer to the answer dot on 'final answer' |
| 6:30.9 | 14 | the less room there is for error. | error | `less` | 0.5 | 6:30.6 | +0.32 | OK | The gap shrinks; label 'Less room for error' on 'error' |
| 6:32.1 | 15 | For the insurer, that points us toward a focused set of pages | for the insurer | `tail` | 0.5 | 6:32.1 | -0.06 | OK | Gap diagram and source chip fade; takeaway tile appears at the bottom on 'focused' |
| 6:34.4 | 15 | For the insurer, that points us toward a focused set of pages | focused | `take` | 0.7 | 6:34.4 | +0.02 | OK | Gap diagram and source chip fade; takeaway tile appears at the bottom on 'focused' |
| 6:36.7 | 16 | that bear on one question at a time, | one question | `thin` | 0.8 | 6:36.7 | +0.07 | OK | The page stack in the frame thins to two pages on 'one question' |
| 6:40.4 | 17 | and away from handing over everything in the building. | everything | `pile` | 0.6 | 6:40.6 | -0.22 | OK | A faint 'Everything' pile appears with a red stop badge on 'everything' |

## Scene 9: Four ways a long file fails

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:44.4 | 1 | Each of those conditions has a way of failing. | each of those | `cells` | 1.6 | 6:44.5 | -0.10 | OK | Four empty cell frames fade in, one after another |
| 6:48.4 | 2 | A file too long to fit forces a different design, | too long | `c1` | 0.6 | 6:48.4 | -0.05 | OK | Cell 1 'Too long': a block overflowing its window on 'too long' |
| 6:50.4 | 2 | A file too long to fit forces a different design, | different design | `over` | 0.8 | 6:50.6 | -0.19 | OK | Cell 1 'Too long': a block overflowing its window on 'too long' |
| 6:52.6 | 3 | one that selects the relevant passages | selects | `sel` | 0.6 | 6:52.7 | -0.05 | OK | Cell 1 body sentence; three small passages, one highlighted, on 'selects' |
| 6:55.3 | 4 | before the model sees anything. | model sees | `into` | 0.9 | 6:55.1 | +0.28 | OK | The highlighted passage moves into the window |
| 6:57.7 | 5 | Two versions of the same guidance, dated differently, | two versions | `c2` | 0.6 | 6:57.8 | -0.06 | OK | Cell 2 'Conflicting versions': two pages 'Older' and 'Newer' on 'two versions' |
| 7:03.0 | 6 | can lead the model to quote either without telling us, | quote either | `quote` | 0.8 | 7:02.5 | +0.52 | OK | Both pages link to one quote mark on 'quote either' |
| 7:08.0 | 7 | so conflicts between files are a risk we look for. | risk | `chk` | 0.5 | 7:07.7 | +0.31 | OK | Caution badge 'Check' on cell 2 on 'risk' |
| 7:10.0 | 8 | Poor scans and tangled formatting reach the model as noise. | poor scans | `c3` | 0.6 | 7:10.0 | -0.06 | OK | Cell 3 'Poor scans': a jagged noisy page and the body sentence on 'noise' |
| 7:14.3 | 8 | Poor scans and tangled formatting reach the model as noise. | noise | `noise` | 0.5 | 7:13.8 | +0.47 | OK | Cell 3 'Poor scans': a jagged noisy page and the body sentence on 'noise' |
| 7:15.5 | 9 | Confidential material raises the question of who can see what we send, | confidential | `c4` | 0.6 | 7:15.6 | -0.06 | OK | Cell 4 'Confidential and costly': a padlock on 'confidential' |
| 7:21.6 | 10 | and Microsoft’s data privacy page | privacy page | `p2` | 0.6 | 7:21.7 | -0.03 | OK | Grid fades out; privacy panel heading 'Microsoft data privacy page' on 'privacy page' |
| 7:23.5 | 11 | for models it sells directly says that | sells directly | `date` | 0.5 | 7:23.3 | +0.22 | OK | Date line 'Updated 15 December 2026' under the heading |
| 7:28.3 | 12 | prompts and completions are not available to other customers | other customers | `r1` | 0.6 | 7:28.2 | +0.02 | OK | Row 1 with green tick: 'Not available to other customers.' |
| 7:29.7 | 13 | or to model providers, and are not used to train foundation models | model providers | `r2` | 0.6 | 7:29.7 | -0.03 | OK | Row 2: 'Not available to model providers.'; row 3 starts: 'Not used to train foundation models' |
| 7:32.2 | 13 | or to model providers, and are not used to train foundation models | train | `r3` | 0.6 | 7:32.4 | -0.22 | OK | Row 2: 'Not available to model providers.'; row 3 starts: 'Not used to train foundation models' |
| 7:35.0 | 14 | without the client’s permission. | permission | `r3b` | 0.5 | 7:34.8 | +0.19 | OK | Row 3 completes '...without permission.' with its tick |
| 7:36.3 | 15 | Cost and waiting time grow with every token on every call, | cost | `p3` | 0.6 | 7:36.4 | -0.06 | OK | Panel fades; a page stack growing beside two bars 'Cost' and 'Waiting time' that grow with it |
| 7:38.8 | 15 | Cost and waiting time grow with every token on every call, | every token | `grow` | 1.6 | 7:39.0 | -0.24 | OK | Panel fades; a page stack growing beside two bars 'Cost' and 'Waiting time' that grow with it |
| 7:44.7 | 16 | so a prompt stuffed with paperwork is slow and dear each time it runs, | each time | `calls` | 1 | 7:44.6 | +0.06 | OK | Row 'Stuffed prompt': three call chips, each with a long cost bar, on 'each time' |
| 7:46.6 | 17 | and a focused prompt is quicker and cheaper on every call. | focused | `foc` | 1 | 7:46.5 | +0.06 | OK | Row 'Focused prompt': three call chips with short bars on 'focused' |
