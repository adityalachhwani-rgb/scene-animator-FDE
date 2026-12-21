# Narration-to-animation synchronization matrix: Segment 2

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment2_video.html`. Total runtime 9:15.0. Anchors checked: 167. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 23.0 | 19.08 | 6 | OK |  |
| 2 | s02 | 28.6 | 24.144 | 6 | OK |  |
| 3 | s03 | 60.6 | 53.688 | 15 | OK |  |
| 4 | s04 | 73.3 | 64.944 | 19 | OK |  |
| 5 | s05 | 72.6 | 65.232 | 18 | OK |  |
| 6 | s06 | 57.2 | 49.704 | 14 | OK |  |
| 7 | s07 | 82.1 | 73.248 | 18 | OK |  |
| 8 | s08 | 80.0 | 71.28 | 20 | OK |  |
| 9 | s09 | 77.6 | 69.264 | 18 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 6:59.4 | 8 | `o10` | ten thousand | +0.34 |
| 7:47.0 | 8 | `tot` | eighty-seven | -0.29 |
| 8:51.9 | 9 | `weigh` | weigh | +0.24 |
| 5:48.9 | 7 | `r2` | two cost units | -0.24 |
| 1:24.2 | 3 | `head3` | reasoning effort | -0.24 |
| 3:39.5 | 5 | `n80` | eighty | -0.24 |
| 2:33.8 | 4 | `meas` | measure | +0.23 |
| 5:23.7 | 7 | `f2` | output tokens | -0.23 |
| 7:59.6 | 9 | `big` | bigger | -0.22 |
| 2:09.5 | 4 | `rbar` | extra time | -0.21 |

## Scene 1: Reasoning, Repeatability and Cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.5 | 1 | Each of those questions has a number behind it, | questions | `qs` | 0.7 | 0:01.4 | +0.13 | OK | Three question pills appear down the left on 'questions': same answer, thinking, cost |
| 0:05.0 | 2 | and the thinking question comes first, | thinking (nudge +0.5 s) | `ring` | 0.6 | 0:05.0 | +0.00 | OK | The middle pill, 'Would thinking help?', takes a blue ring on 'thinking' |
| 0:07.8 | 3 | since a model that thinks spends tokens we never see. | model | `bot` | 0.6 | 0:07.7 | +0.09 | OK | A model appears right on 'model'; dashed hidden-token chips appear above it on 'never see' |
| 0:09.9 | 3 | since a model that thinks spends tokens we never see. | never see (nudge -0.4 s) | `hidden` | 0.6 | 0:09.9 | +0.00 | OK | A model appears right on 'model'; dashed hidden-token chips appear above it on 'never see' |
| 0:14.5 | 4 | Those hidden tokens change how much fits in one request, | fits (nudge -0.3 s) | `e1` | 0.6 | 0:14.5 | -0.00 | OK | Effect tile 'How much fits' appears under the model on 'fits' |
| 0:17.8 | 5 | what each answer costs, | costs (nudge -0.4 s) | `e2` | 0.6 | 0:17.8 | +0.00 | OK | Effect tile 'What it costs' appears on 'costs' |
| 0:20.4 | 6 | and how many times we can afford to test it. | test (nudge -0.4 s) | `e3` | 0.6 | 0:20.4 | -0.00 | OK | Effect tile 'How often we test' appears on 'test' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:24.5 | 1 | So we take these questions in the order the arithmetic needs them. | questions (nudge -0.3 s) | `intro` | 0.6 | 0:24.5 | +0.00 | OK | Intro line on 'questions'; four number chips on 'order' |
| 0:25.7 | 1 | So we take these questions in the order the arithmetic needs them. | order (nudge -0.3 s) | `nums` | 0.5 | 0:25.7 | -0.00 | OK | Intro line on 'questions'; four number chips on 'order' |
| 0:29.6 | 2 | First come the words for a model that thinks and its hidden work. | words (nudge -0.3 s) | `i1` | 0.6 | 0:29.6 | +0.00 | OK | Item 1 appears beside chip 1 on 'words' |
| 0:36.7 | 3 | Then we ask why one request can return different answers, | different answers | `i2` | 0.6 | 0:36.7 | -0.02 | OK | Item 2 appears beside chip 2 on 'different answers' |
| 0:39.4 | 4 | which decides how we test anything. | test (nudge -0.4 s) | `pulse` | 0.8 | 0:39.4 | +0.00 | OK | Chip 2 pulses once on 'test' |
| 0:42.9 | 5 | With both in hand, we price one request for the insurer, | price | `i3` | 0.6 | 0:43.1 | -0.18 | OK | Item 3 appears beside chip 3 on 'price' |
| 0:48.1 | 6 | and then ask whether one well-written prompt already does the job. | prompt | `i4` | 0.6 | 0:48.0 | +0.09 | OK | Item 4 appears beside chip 4 on 'prompt' |

## Scene 3: Three words for a model that thinks

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:52.5 | 1 | Some models work through a problem before they answer. | models | `bot1` | 0.6 | 0:52.7 | -0.13 | OK | Column 1: a model with a looping thought path on 'work through' |
| 0:53.0 | 1 | Some models work through a problem before they answer. | work through | `loop` | 0.9 | 0:53.2 | -0.20 | OK | Column 1: a model with a looping thought path on 'work through' |
| 0:57.7 | 2 | Microsoft calls them reasoning models, | reasoning models | `head1` | 0.5 | 0:57.7 | -0.00 | OK | Head pill 'Reasoning model' and its sentence on 'reasoning models' |
| 1:00.8 | 3 | and the working happens in reasoning tokens that the model generates | reasoning tokens | `head2` | 0.5 | 1:00.9 | -0.06 | OK | Column 2: head 'Reasoning tokens'; four token chips fill a frame on 'reasoning tokens' |
| 1:02.5 | 3 | and the working happens in reasoning tokens that the model generates | generates | `chips` | 0.6 | 1:02.6 | -0.11 | OK | Column 2: head 'Reasoning tokens'; four token chips fill a frame on 'reasoning tokens' |
| 1:04.4 | 4 | before it writes the visible reply. | visible reply (nudge -0.3 s) | `reply` | 0.6 | 1:04.4 | -0.00 | OK | A solid 'Visible reply' block appears after the chips on 'visible reply' |
| 1:07.2 | 5 | Those tokens never appear in the message we receive, | never appear | `hidden` | 0.6 | 1:07.2 | -0.05 | OK | The four chips turn dashed and a 'Hidden' label appears on 'never appear' |
| 1:12.6 | 6 | yet Microsoft’s documentation says they are billed as output tokens | billed (nudge -0.7 s) | `billed` | 0.6 | 1:12.6 | -0.00 | OK | Tag 'Billed as output' appears under the chips on 'billed' |
| 1:16.5 | 7 | and they take up space in the context window. | context window (nudge -0.4 s) | `win` | 0.6 | 1:16.5 | +0.00 | OK | The frame outline turns blue with label 'Context window' on 'context window' |
| 1:19.3 | 8 | Each response reports how many were spent, so we can count them. | reports | `usage` | 0.6 | 1:19.3 | +0.01 | OK | A code chip 'reasoning_tokens' appears on 'reports' |
| 1:24.2 | 9 | A setting called reasoning effort tells the model | reasoning effort | `head3` | 0.5 | 1:24.5 | -0.24 | OK | Column 3: head 'Reasoning effort' on 'reasoning effort' |
| 1:26.7 | 10 | how much of that working to do. | how much | `scale` | 0.8 | 1:26.7 | -0.06 | OK | A vertical effort scale draws on 'how much' |
| 1:31.3 | 11 | The documented values run from none up to extra high and a maximum, | none (nudge -0.3 s) | `vals` | 0.6 | 1:31.3 | -0.00 | OK | Value labels none to max appear down the scale on 'none' |
| 1:36.0 | 12 | and each model accepts only some of them. | only some | `only` | 0.6 | 1:36.1 | -0.10 | OK | Caption 'Accepted values vary by model.' on 'only some' |
| 1:40.8 | 13 | For a first estimate, Microsoft suggests reserving at least | reserving (nudge +0.3 s) | `reserve` | 0.6 | 1:40.8 | -0.00 | OK | Bottom tile appears on 'reserving' |
| 1:41.8 | 14 | twenty-five thousand tokens for reasoning and the answer together, | twenty-five | `k25` | 0.6 | 1:41.8 | -0.06 | OK | The tile's figure '25,000 tokens' lights on 'twenty-five' |
| 1:46.6 | 15 | then tuning that room once we see what our prompts really use. | tuning | `tune` | 0.6 | 1:46.7 | -0.07 | OK | Pill 'Then tune to real usage.' appears on 'tuning' |

## Scene 4: Answering directly or thinking first

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:55.3 | 1 | So thinking first changes the trade we make on every call. | trade | `frames` | 0.6 | 1:55.2 | +0.05 | OK | Two empty card frames fade in on 'trade' |
| 1:59.1 | 2 | A model that answers directly usually responds quickly, | answers directly | `lhead` | 0.5 | 1:58.9 | +0.17 | OK | Left card: head 'Answers directly' and a short time bar on 'answers directly' |
| 2:01.5 | 2 | A model that answers directly usually responds quickly, | quickly (nudge -0.3 s) | `lbar` | 0.7 | 2:01.5 | +0.00 | OK | Left card: head 'Answers directly' and a short time bar on 'answers directly' |
| 2:03.2 | 3 | and its cost follows the words we read. | cost | `lcost` | 0.6 | 2:03.1 | +0.12 | OK | Left: sentence 'Cost follows the visible words.' on 'cost' |
| 2:06.8 | 4 | A model that thinks first spends extra tokens and extra time | thinks first | `rhead` | 0.5 | 2:06.6 | +0.18 | OK | Right card: head 'Thinks first'; a longer time bar on 'extra time' |
| 2:09.5 | 4 | A model that thinks first spends extra tokens and extra time | extra time | `rbar` | 0.8 | 2:09.7 | -0.21 | OK | Right card: head 'Thinks first'; a longer time bar on 'extra time' |
| 2:10.4 | 5 | before it writes anything. | before | `rchips` | 0.6 | 2:10.5 | -0.06 | OK | Right: dashed hidden chips appear before the reply block on 'before' |
| 2:14.3 | 6 | Microsoft notes that one request can spend anywhere | one request | `range` | 0.8 | 2:14.5 | -0.16 | OK | Right: an empty range bar for reasoning tokens on 'one request' |
| 2:17.2 | 7 | from a few hundred to tens of thousands of reasoning tokens, | few hundred | `lo` | 0.5 | 2:17.1 | +0.05 | OK | Range ends 'A few hundred' and 'Tens of thousands' on their words |
| 2:18.1 | 7 | from a few hundred to tens of thousands of reasoning tokens, | tens of thousands | `hi` | 0.5 | 2:18.1 | +0.05 | OK | Range ends 'A few hundred' and 'Tens of thousands' on their words |
| 2:21.6 | 8 | depending on how hard the problem is. | how hard | `dep` | 0.6 | 2:21.5 | +0.16 | OK | Caption 'Depends on the problem.' under the range on 'how hard' |
| 2:24.5 | 9 | So both the bill and the wait become harder to predict. | bill | `bill` | 0.5 | 2:24.7 | -0.12 | OK | Two caution chips, 'Bill' and 'Wait', on 'bill' and 'wait' |
| 2:25.5 | 9 | So both the bill and the wait become harder to predict. | wait | `wait` | 0.5 | 2:25.4 | +0.12 | OK | Two caution chips, 'Bill' and 'Wait', on 'bill' and 'wait' |
| 2:30.4 | 10 | Whether the extra thinking improves the answer on our task | improves | `q` | 0.6 | 2:30.3 | +0.08 | OK | A question chip 'Better answer?' between the cards on 'improves' |
| 2:33.8 | 11 | is something we measure, because more reasoning is a cost | measure | `meas` | 0.6 | 2:33.5 | +0.23 | OK | Tile 'Measure the gain on our own task.' on 'measure' |
| 2:37.1 | 12 | with no guarantee of a gain. | guarantee | `warn` | 0.5 | 2:37.1 | -0.06 | OK | The question chip takes a yellow caution badge on 'guarantee' |
| 2:39.3 | 13 | You may hear the phrase hybrid reasoning model. | may | `p2` | 0.35 | 2:39.3 | -0.04 | OK | Cards fade out; pill 'Hybrid reasoning model' on 'hybrid' |
| 2:40.6 | 13 | You may hear the phrase hybrid reasoning model. | hybrid | `hyb` | 0.6 | 2:40.5 | +0.11 | OK | Cards fade out; pill 'Hybrid reasoning model' on 'hybrid' |
| 2:42.9 | 14 | Anthropic introduced it in February twenty twenty-five | anthropic | `anth` | 0.6 | 2:42.9 | -0.06 | OK | Date chip 'Anthropic, February 2025' on 'Anthropic' |
| 2:48.1 | 15 | for a model that can answer straight away or think for longer, | straight away | `now` | 0.5 | 2:47.9 | +0.16 | OK | A two-position switch: 'Answer now' on 'straight away', 'Think longer' on 'think for longer' |
| 2:49.3 | 15 | for a model that can answer straight away or think for longer, | think for longer | `longer` | 0.5 | 2:49.2 | +0.12 | OK | A two-position switch: 'Answer now' on 'straight away', 'Think longer' on 'think for longer' |
| 2:51.5 | 16 | as the user chooses. | chooses (nudge -0.3 s) | `knob` | 0.6 | 2:51.5 | +0.00 | OK | The switch knob slides to 'Think longer' on 'chooses' |
| 2:53.6 | 17 | It’s one vendor’s term, | vendor | `vendor` | 0.6 | 2:53.6 | -0.02 | OK | Grey label 'One vendor's term.' on 'vendor' |
| 2:55.2 | 18 | and Microsoft describes reasoning effort settings without using it, | microsoft | `ms` | 0.6 | 2:55.2 | -0.02 | OK | Right: card 'Microsoft names a reasoning effort setting.' on 'Microsoft' |
| 3:01.5 | 19 | so with the insurer’s team we name the setting we actually chose. | name the setting | `name` | 0.6 | 3:01.4 | +0.08 | OK | Bottom tile 'With the client, name the setting we chose.' on 'name the setting' |

## Scene 5: The same prompt, a thousand times

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:08.7 | 1 | A model writes the likeliest next piece of text, | next piece | `chips` | 0.6 | 3:08.5 | +0.20 | OK | Token chips appear in a row, left to right, on 'next piece' |
| 3:11.9 | 2 | one token after another, and small differences in how that happens | another (nudge +0.4 s) | `up` | 0.6 | 3:11.9 | -0.00 | OK | The row continues; a fork point appears on 'small differences' |
| 3:12.9 | 2 | one token after another, and small differences in how that happens | small differences (nudge +0.6 s) | `fork` | 0.5 | 3:12.9 | -0.00 | OK | The row continues; a fork point appears on 'small differences' |
| 3:16.3 | 3 | can send the answer down a different path. | different path | `down` | 0.8 | 3:16.1 | +0.20 | OK | A second branch draws away from the fork on 'different path' |
| 3:18.9 | 4 | A setting called temperature controls how adventurous the choice is, | temperature | `dial` | 0.6 | 3:18.8 | +0.04 | OK | A temperature dial appears on 'temperature' |
| 3:23.3 | 5 | and turning it to zero reduces the variation without removing it. | zero (nudge -0.3 s) | `zero` | 0.8 | 3:23.3 | -0.00 | OK | Needle turns to zero on 'zero'; the branch thins but stays on 'reduces' |
| 3:23.9 | 5 | and turning it to zero reduces the variation without removing it. | reduces | `reduce` | 0.8 | 3:23.9 | +0.04 | OK | Needle turns to zero on 'zero'; the branch thins but stays on 'reduces' |
| 3:27.5 | 6 | In September twenty twenty-five, Horace He, | in september | `p2` | 0.4 | 3:27.5 | -0.06 | OK | Phase 1 fades; chip 'Thinking Machines Lab, September 2025' on 'September' |
| 3:29.6 | 6 | In September twenty twenty-five, Horace He, | horace (nudge -0.4 s) | `src` | 0.6 | 3:29.6 | -0.00 | OK | Phase 1 fades; chip 'Thinking Machines Lab, September 2025' on 'September' |
| 3:33.6 | 7 | writing at Thinking Machines Lab, sent the same prompt | same prompt | `prompt` | 0.6 | 3:33.6 | -0.02 | OK | A prompt card appears on 'same prompt' |
| 3:34.8 | 8 | to an open model one thousand times at temperature zero | open model | `model` | 0.6 | 3:34.9 | -0.10 | OK | An 'Open model' block on 'open model'; label '1,000 runs at temperature 0' on 'thousand' |
| 3:36.4 | 8 | to an open model one thousand times at temperature zero | thousand (nudge +0.4 s) | `runs` | 0.6 | 3:36.3 | +0.00 | OK | An 'Open model' block on 'open model'; label '1,000 runs at temperature 0' on 'thousand' |
| 3:39.5 | 9 | and received eighty different completions. | eighty | `n80` | 1 | 3:39.7 | -0.24 | OK | Big number counts up to 80 with its caption on 'eighty' |
| 3:44.0 | 10 | He traced the variation to the way the server | server | `server` | 0.6 | 3:44.0 | -0.02 | OK | A server icon appears on 'server' |
| 3:46.2 | 11 | groups requests into batches, which change with load. | batches | `batch` | 0.6 | 3:46.2 | -0.03 | OK | Batch boxes of different sizes appear on 'batches' |
| 3:49.6 | 12 | That was an open model, so it shows what can happen | that | `p3` | 0.4 | 3:49.7 | -0.06 | OK | Grey label 'Shows what can happen.' on 'open model' |
| 3:50.1 | 12 | That was an open model, so it shows what can happen | open model | `open` | 0.6 | 3:50.0 | +0.08 | OK | Grey label 'Shows what can happen.' on 'open model' |
| 3:53.7 | 13 | without telling us what the insurer’s deployment does. | insurer's (nudge -0.3 s) | `dep` | 0.6 | 3:53.7 | -0.00 | OK | Pill 'The insurer's deployment?' on 'insurer's' |
| 3:57.9 | 14 | Microsoft’s guidance on its seed setting says | seed | `seed` | 0.6 | 3:57.8 | +0.12 | OK | Phase 2: note card appears on 'seed' |
| 4:00.5 | 15 | determinism is not guaranteed, even with a seed, | not guaranteed | `nog` | 0.6 | 4:00.4 | +0.05 | OK | Sentence 'Determinism is not guaranteed, even with a seed.' on 'not guaranteed' |
| 4:05.9 | 16 | and it describes the seed as a best effort. | best effort (nudge -0.3 s) | `best` | 0.6 | 4:05.9 | +0.00 | OK | Pill 'Best effort' on 'best effort' |
| 4:10.7 | 17 | Which settings a model accepts at all differs by model, | differs | `diff` | 0.6 | 4:10.7 | +0.01 | OK | Line 'Accepted settings differ by model.' on 'differs' |
| 4:13.6 | 18 | so for the insurer we read the page for the deployment in front of us. | read the page | `read` | 0.6 | 4:13.6 | +0.05 | OK | Tile 'Read the page for the deployment we use.' on 'read the page' |

## Scene 6: Judging a prompt by repeated runs

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:20.5 | 1 | Answers vary, so one run proves little in either direction. | one run (nudge +0.3 s) | `one` | 0.6 | 4:20.5 | +0.00 | OK | A single run card with a question mark on 'one run' |
| 4:25.0 | 2 | Suppose, for illustration only, we ask the same question | illustration | `illus` | 0.5 | 4:25.2 | -0.20 | OK | Pill 'Illustrative' on 'illustration'; question card on 'same question' |
| 4:27.1 | 2 | Suppose, for illustration only, we ask the same question | same question | `q` | 0.6 | 4:27.3 | -0.21 | OK | Pill 'Illustrative' on 'illustration'; question card on 'same question' |
| 4:28.9 | 3 | about one claim letter five times: | claim letter | `letter` | 0.6 | 4:28.9 | -0.02 | OK | Five empty run slots appear on 'five times' |
| 4:29.6 | 3 | about one claim letter five times: | five times (nudge -0.5 s) | `slots` | 0.6 | 4:29.6 | -0.00 | OK | Five empty run slots appear on 'five times' |
| 4:31.4 | 4 | on what date did the insurer receive the claim? | what date | `qring` | 0.6 | 4:31.6 | -0.16 | OK | Question text 'Date the claim was received?' on 'what date' |
| 4:34.8 | 5 | Four answers give the same date, and one gives a different one. | four answers | `a` | 0.6 | 4:34.9 | -0.06 | OK | Four slots fill 'Date A' on 'four answers'; the fifth 'Date B' on 'different one' |
| 4:37.7 | 5 | Four answers give the same date, and one gives a different one. | different one | `b` | 0.6 | 4:37.7 | -0.01 | OK | Four slots fill 'Date A' on 'four answers'; the fifth 'Date B' on 'different one' |
| 4:40.1 | 6 | Agreement is four out of five, which is eighty percent. | four out of five | `four` | 0.6 | 4:40.1 | +0.04 | OK | '4 of 5' on 'four out of five'; '= 80%' on 'eighty percent' |
| 4:42.1 | 6 | Agreement is four out of five, which is eighty percent. | eighty percent | `pct` | 0.6 | 4:42.2 | -0.03 | OK | '4 of 5' on 'four out of five'; '= 80%' on 'eighty percent' |
| 4:46.2 | 7 | That number tells us more than any single answer, | single answer | `grey` | 0.6 | 4:46.1 | +0.17 | OK | The single run card greys on 'single answer' |
| 4:48.7 | 8 | and it gives us something to compare after we change the prompt. | compare (nudge -0.4 s) | `cmp` | 0.6 | 4:48.7 | +0.00 | OK | Slot 'After a prompt change' with '? of 5' on 'compare' |
| 4:51.8 | 9 | We write down the model, the version, | write | `p2` | 0.4 | 4:51.9 | -0.05 | OK | Phase 2: run record card; rows 'Model' on 'model', 'Version' on 'version' |
| 4:52.3 | 9 | We write down the model, the version, | model (nudge -0.5 s) | `rec` | 0.6 | 4:52.3 | -0.00 | OK | Phase 2: run record card; rows 'Model' on 'model', 'Version' on 'version' |
| 4:53.6 | 9 | We write down the model, the version, | version | `ver` | 0.5 | 4:53.4 | +0.21 | OK | Phase 2: run record card; rows 'Model' on 'model', 'Version' on 'version' |
| 4:54.7 | 10 | the settings and the date of each run, | settings | `set` | 0.5 | 4:54.7 | +0.01 | OK | Rows 'Settings' on 'settings', 'Date' on 'date' |
| 4:55.5 | 10 | the settings and the date of each run, | date (nudge -0.5 s) | `date` | 0.5 | 4:55.5 | -0.00 | OK | Rows 'Settings' on 'settings', 'Date' on 'date' |
| 5:00.0 | 11 | since another version on another day is another experiment. | another experiment | `exp` | 0.6 | 4:59.9 | +0.14 | OK | Label 'A new version is a new experiment.' on 'another experiment' |
| 5:02.2 | 12 | And we never promise the insurer identical answers every time. | never promise | `stop` | 0.6 | 5:02.1 | +0.10 | OK | A stop badge beside 'Promise identical answers.' on 'never promise' |
| 5:07.1 | 13 | We tell them how often the answers agreed in our tests, | how often (nudge -0.3 s) | `often` | 0.6 | 5:07.1 | -0.00 | OK | Tile 'Agreed in 4 of 5 runs.' on 'how often' |
| 5:11.1 | 14 | and what a person checks before anything is relied on. | person checks | `person` | 0.6 | 5:10.9 | +0.17 | OK | A person figure with a check tick on 'person checks' |

## Scene 7: The cost of one call

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:18.8 | 1 | Every call costs exactly what its tokens cost, | tokens | `frame` | 0.6 | 5:18.7 | +0.10 | OK | Formula frame appears on 'tokens' |
| 5:20.7 | 2 | which is input tokens times the input rate, | input tokens | `f1` | 0.6 | 5:20.5 | +0.16 | OK | Formula part 'Input tokens × input rate' on 'input tokens' |
| 5:23.7 | 3 | plus output tokens times the output rate. | output tokens | `f2` | 0.6 | 5:23.9 | -0.23 | OK | Formula part '+ output tokens × output rate' on 'output tokens' |
| 5:28.0 | 4 | Microsoft’s price list quotes input and output separately, | price list | `list` | 0.6 | 5:28.0 | +0.04 | OK | A price list schematic with 'Input' and 'Output' columns on 'price list' |
| 5:31.6 | 5 | per million tokens, and the rates differ by model and deployment type. | per million | `hdr` | 0.6 | 5:31.7 | -0.06 | OK | Header 'Per 1M tokens' on 'per million'; rows 'Model and deployment type' on 'differ' |
| 5:33.8 | 5 | per million tokens, and the rates differ by model and deployment type. | differ | `rows` | 0.6 | 5:33.8 | -0.07 | OK | Header 'Per 1M tokens' on 'per million'; rows 'Model and deployment type' on 'differ' |
| 5:39.9 | 6 | Prices change, so we check the current list on the day we quote. | day we quote (nudge -0.3 s) | `cal` | 0.6 | 5:39.9 | +0.00 | OK | A calendar tick beside the list on 'day we quote' |
| 5:41.8 | 7 | To show the arithmetic without a real price, | to show | `p2` | 0.4 | 5:41.8 | -0.06 | OK | Price list fades out on 'arithmetic' |
| 5:46.5 | 8 | suppose, for illustration only, that input costs two cost units | illustration (nudge +0.4 s) | `rates` | 0.6 | 5:46.5 | -0.00 | OK | Pill 'Illustrative rates'; chip '2 units per 1M input tokens' on 'two cost units' |
| 5:48.9 | 8 | suppose, for illustration only, that input costs two cost units | two cost units | `r2` | 0.6 | 5:49.1 | -0.24 | OK | Pill 'Illustrative rates'; chip '2 units per 1M input tokens' on 'two cost units' |
| 5:53.2 | 9 | per million tokens and output costs eight. | eight | `r8` | 0.6 | 5:53.1 | +0.12 | OK | Chip '8 units per 1M output tokens' on 'eight' |
| 5:54.9 | 10 | Take one insurer request with instructions and claim paperwork: | insurer request | `req` | 0.6 | 5:54.9 | -0.04 | OK | Request card 'One insurer request' on 'insurer request' |
| 5:59.0 | 11 | sixty-two thousand input tokens and an answer of three thousand. | sixty-two | `in62` | 0.6 | 5:59.0 | -0.06 | OK | 'Input 62,000' on 'sixty-two'; 'Answer 3,000' on 'three thousand' |
| 6:02.7 | 11 | sixty-two thousand input tokens and an answer of three thousand. | three thousand | `a3` | 0.6 | 6:02.5 | +0.15 | OK | 'Input 62,000' on 'sixty-two'; 'Answer 3,000' on 'three thousand' |
| 6:05.3 | 12 | Input is sixty-two thousand times two, divided by a million, | sixty-two | `s1` | 0.6 | 6:05.1 | +0.13 | OK | Sum line 1 '62,000 × 2 ÷ 1,000,000' on 'input is' |
| 6:11.0 | 13 | which is zero point one two four units. | zero point | `e1` | 0.6 | 6:10.9 | +0.14 | OK | '= 0.124' on 'zero point' |
| 6:14.7 | 14 | Output is three thousand times eight, divided by a million, | three thousand | `s2` | 0.6 | 6:14.8 | -0.10 | OK | Sum line 2 '3,000 × 8 ÷ 1,000,000' on 'output is' |
| 6:20.0 | 15 | which is zero point zero two four. | zero point | `e2` | 0.6 | 6:19.8 | +0.20 | OK | '= 0.024' on 'zero point' |
| 6:23.8 | 16 | The call costs zero point one four eight units. | zero point | `tot` | 0.6 | 6:23.7 | +0.07 | OK | Total line '0.124 + 0.024 = 0.148 units' on 'zero point' |
| 6:29.8 | 17 | At these rates an output token costs four times an input token, | four times | `x4` | 0.6 | 6:29.8 | -0.03 | OK | Rate chip 8 lights; label '4 × the input rate' on 'four times' |
| 6:34.9 | 18 | and that gap matters as soon as the model starts to think. | think (nudge -0.5 s) | `ol` | 0.6 | 6:34.9 | -0.00 | OK | Output line takes a blue outline on 'think' |

## Scene 8: Thinking and repetition multiply the cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:41.0 | 1 | Without thinking, that request costs zero point one four eight units. | zero point | `before` | 0.9 | 6:40.8 | +0.16 | OK | Before bar 'Without thinking 0.148' grows on 'zero point' |
| 6:46.1 | 2 | Now suppose the model spends seven thousand reasoning tokens | seven thousand | `reas` | 0.8 | 6:46.2 | -0.08 | OK | An output stack: a dashed 'Reasoning 7,000' block on 'seven thousand' |
| 6:52.5 | 3 | on the same request, and the visible answer is still three thousand. | three thousand | `vis` | 0.6 | 6:52.3 | +0.17 | OK | A solid 'Visible 3,000' block beside it on 'three thousand' |
| 6:55.9 | 4 | Those reasoning tokens are billed as output, | billed (nudge -0.5 s) | `billed` | 0.6 | 6:55.9 | +0.02 | OK | A bracket 'Billed as output' over both blocks on 'billed' |
| 6:59.4 | 5 | so the output is ten thousand tokens: | ten thousand | `o10` | 0.6 | 6:59.0 | +0.34 | OK | Label 'Output 10,000 tokens' on 'ten thousand' |
| 7:01.4 | 6 | ten thousand times eight, divided by a million, | ten thousand | `sum` | 0.6 | 7:01.4 | -0.06 | OK | Sum '10,000 × 8 ÷ 1,000,000' on 'ten thousand' |
| 7:05.2 | 7 | is zero point zero eight units. | zero point | `e08` | 0.6 | 7:05.4 | -0.14 | OK | '= 0.080' on 'zero point' |
| 7:09.6 | 8 | Add the unchanged input cost of zero point one two four, | input cost | `plus` | 0.6 | 7:09.6 | +0.03 | OK | '+ 0.124 input' on 'input cost' |
| 7:14.4 | 9 | and the call costs zero point two zero four units, | zero point | `after` | 1 | 7:14.3 | +0.06 | OK | After bar 'With thinking 0.204' grows on the same scale on 'zero point' |
| 7:17.1 | 10 | about thirty-eight percent more, | thirty-eight | `pct` | 0.6 | 7:17.2 | -0.07 | OK | Chip '+38%' at the end of the after bar on 'thirty-eight' |
| 7:20.5 | 11 | for an answer that looks the same length. | same length (nudge -0.6 s) | `same` | 0.6 | 7:20.5 | -0.00 | OK | The 'Visible 3,000' block takes a blue outline on 'same length' |
| 7:22.5 | 12 | Then comes repetition. | then | `p2` | 0.4 | 7:22.5 | -0.06 | OK | Phase 1 fades out on 'repetition' |
| 7:27.0 | 13 | Testing a prompt means running it many times, | many times (nudge -0.3 s) | `runs` | 0.8 | 7:27.0 | +0.07 | OK | A stack of run cards grows on 'many times' |
| 7:29.1 | 14 | so twenty-five runs cost twenty-five times zero point two zero four, | twenty-five runs (nudge +0.4 s) | `mult` | 0.6 | 7:29.2 | -0.06 | OK | '25 runs × 0.204' on 'twenty-five runs' |
| 7:34.0 | 15 | which is five point one units. | five point (nudge -0.3 s) | `e51` | 0.6 | 7:34.1 | -0.07 | OK | '= 5.1 units' on 'five point' |
| 7:38.4 | 16 | Each run still has to fit in the window. | window (nudge -0.3 s) | `win` | 0.6 | 7:38.4 | +0.01 | OK | An empty window bar 'Illustrative window of 128,000 tokens' on 'window' |
| 7:39.9 | 17 | Sixty-two thousand input tokens plus twenty-five thousand reserved | sixty-two | `inp` | 0.8 | 7:39.9 | -0.06 | OK | 'Input 62,000' fills on 'sixty-two'; 'Reserve 25,000' on 'twenty-five' |
| 7:42.8 | 17 | Sixty-two thousand input tokens plus twenty-five thousand reserved | twenty-five (nudge +0.5 s) | `res` | 0.8 | 7:42.7 | +0.05 | OK | 'Input 62,000' fills on 'sixty-two'; 'Reserve 25,000' on 'twenty-five' |
| 7:47.0 | 18 | for thinking and the answer makes eighty-seven thousand, | eighty-seven | `tot` | 0.6 | 7:47.3 | -0.29 | OK | Bracket 'Total 87,000' on 'eighty-seven' |
| 7:49.3 | 19 | which fits an illustrative window of one hundred twenty-eight thousand | fits | `fit` | 0.5 | 7:49.3 | -0.02 | OK | A green tick at the end of the total on 'fits' |
| 7:53.7 | 20 | tokens with forty-one thousand to spare. | forty-one | `spare` | 0.6 | 7:53.6 | +0.03 | OK | Block 'Spare 41,000' on 'forty-one' |

## Scene 9: When one prompt may be enough

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:59.6 | 1 | Before we build anything bigger than a prompt, | bigger | `big` | 0.6 | 7:59.8 | -0.22 | OK | A small prompt card and a larger grey system outline appear on 'prompt' |
| 8:00.5 | 1 | Before we build anything bigger than a prompt, | prompt | `prompt` | 0.6 | 8:00.4 | +0.14 | OK | A small prompt card and a larger grey system outline appear on 'prompt' |
| 8:03.7 | 2 | we ask whether a well-written prompt already does the job. | already | `q` | 0.5 | 8:03.7 | +0.06 | OK | A question chip on the prompt card on 'already' |
| 8:05.8 | 3 | Anthropic’s engineering guidance from December twenty twenty-four | anthropic | `src` | 0.6 | 8:05.9 | -0.06 | OK | Source chip 'Anthropic, December 2024' on 'Anthropic' |
| 8:10.7 | 4 | recommends finding the simplest solution possible | simplest | `s1` | 0.6 | 8:10.6 | +0.02 | OK | Step 1 of a three-step stair lights 'Simplest solution' on 'simplest' |
| 8:13.5 | 5 | and increasing complexity only when needed, | complexity (nudge -0.3 s) | `s2` | 0.9 | 8:13.5 | +0.00 | OK | The higher steps appear grey, 'Only when needed', on 'complexity' |
| 8:18.4 | 6 | and says that for many applications a single model call, | single model call (nudge -0.3 s) | `single` | 0.6 | 8:18.4 | -0.00 | OK | Chip 'Single model call' on step 1 on 'single model call' |
| 8:20.5 | 7 | with retrieval and examples, is usually enough. | retrieval | `rex` | 0.6 | 8:20.5 | +0.06 | OK | Chips 'Retrieval' and 'Examples' join it on 'retrieval' |
| 8:24.7 | 8 | A prompt may be enough when text goes in and text comes out, | a prompt | `p2` | 0.35 | 8:24.8 | -0.06 | OK | Phase 2: left card head on 'prompt may be enough'; item 1 on 'text goes in' |
| 8:25.2 | 8 | A prompt may be enough when text goes in and text comes out, | may be enough | `lh` | 0.5 | 8:25.3 | -0.07 | OK | Phase 2: left card head on 'prompt may be enough'; item 1 on 'text goes in' |
| 8:26.6 | 8 | A prompt may be enough when text goes in and text comes out, | text goes in | `l1` | 0.6 | 8:26.5 | +0.06 | OK | Phase 2: left card head on 'prompt may be enough'; item 1 on 'text goes in' |
| 8:29.4 | 9 | when one step does the work, when a person reviews the result, | one step | `l2` | 0.6 | 8:29.4 | -0.03 | OK | Item 2 on 'one step'; item 3 on 'person reviews' |
| 8:31.4 | 9 | when one step does the work, when a person reviews the result, | person reviews | `l3` | 0.6 | 8:31.3 | +0.04 | OK | Item 2 on 'one step'; item 3 on 'person reviews' |
| 8:33.7 | 10 | and when the volume is one a person could review. | volume (nudge -0.3 s) | `l4` | 0.6 | 8:33.7 | +0.00 | OK | Item 4 on 'volume' |
| 8:36.9 | 11 | We need more when the answer depends on live data no prompt can hold, | need more | `rh` | 0.5 | 8:37.0 | -0.09 | OK | Right card head on 'need more'; item 1 on 'live data' |
| 8:38.8 | 11 | We need more when the answer depends on live data no prompt can hold, | live data (nudge -0.7 s) | `r1` | 0.6 | 8:38.8 | -0.00 | OK | Right card head on 'need more'; item 1 on 'live data' |
| 8:43.1 | 12 | when the work needs actions across several systems, | actions | `r2` | 0.6 | 8:42.9 | +0.18 | OK | Item 2 on 'actions' |
| 8:47.0 | 13 | or when the volume is far beyond what any reviewer could check. | far beyond | `r3` | 0.6 | 8:47.0 | -0.02 | OK | Item 3 on 'far beyond' |
| 8:51.9 | 14 | These are signals to weigh, and a problem need not show all of them. | weigh | `weigh` | 0.6 | 8:51.6 | +0.24 | OK | A balance beam between the cards on 'weigh' |
| 8:55.7 | 15 | Weighed for the insurer, the answer is still open. | weighed | `p3` | 0.4 | 8:55.7 | -0.06 | OK | Phase 3: a two-pan balance 'Prompt' and 'More' with 'The insurer' on 'insurer' |
| 8:56.1 | 15 | Weighed for the insurer, the answer is still open. | insurer (nudge -0.5 s) | `bal` | 0.6 | 8:56.1 | +0.00 | OK | Phase 3: a two-pan balance 'Prompt' and 'More' with 'The insurer' on 'insurer' |
| 9:00.0 | 16 | Reading one claim letter for a handler looks like a prompt’s job, | claim letter | `c1` | 0.6 | 9:00.2 | -0.21 | OK | Chip 'Read one claim letter' drops on the prompt side on 'claim letter' |
| 9:04.0 | 17 | while tracking every claim across the insurer’s systems needs more. | tracking | `c2` | 0.6 | 9:03.9 | +0.10 | OK | Chip 'Track every claim across systems' drops on the other side on 'tracking' |
| 9:09.8 | 18 | We don’t yet know which part is slow, so finding out comes first. | which part (nudge -0.4 s) | `slow` | 0.6 | 9:09.8 | +0.00 | OK | Pill 'Which part is slow?' on 'which part'; tile 'Find out first.' on 'finding out' |
| 9:11.7 | 18 | We don’t yet know which part is slow, so finding out comes first. | finding out | `first` | 0.6 | 9:11.5 | +0.19 | OK | Pill 'Which part is slow?' on 'which part'; tile 'Find out first.' on 'finding out' |
