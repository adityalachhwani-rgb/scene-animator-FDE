# Narration-to-animation synchronization matrix: Segment 2

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment2_video.html`. Total runtime 8:28.5. Anchors checked: 171. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 18.4 | 15.072 | 4 | OK |  |
| 2 | s02 | 18.1 | 14.736 | 4 | OK |  |
| 3 | s03 | 58.5 | 51.6 | 14 | OK |  |
| 4 | s04 | 65.2 | 57.408 | 14 | OK |  |
| 5 | s05 | 65.0 | 58.176 | 15 | OK |  |
| 6 | s06 | 60.2 | 52.056 | 15 | OK |  |
| 7 | s07 | 78.0 | 69.48 | 17 | OK |  |
| 8 | s08 | 75.0 | 67.128 | 18 | OK |  |
| 9 | s09 | 70.0 | 62.256 | 15 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 0:01.9 | 1 | `qs` | questions | +0.24 |
| 0:33.8 | 2 | `i4` | prompt | +0.24 |
| 6:54.0 | 8 | `e51` | five point | -0.24 |
| 3:09.1 | 5 | `runs` | thousand | -0.24 |
| 0:06.1 | 1 | `bot` | model | +0.24 |
| 1:11.4 | 3 | `vals` | none | +0.24 |
| 5:03.1 | 7 | `rows` | differ | -0.23 |
| 6:59.6 | 8 | `win` | window | +0.23 |
| 1:06.7 | 3 | `scale` | how much | -0.23 |
| 4:53.2 | 7 | `f2` | output tokens | -0.23 |

## Scene 1: Reasoning, Repeatability and Cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.9 | 1 | Of those three questions, reasoning comes first, | questions | `qs` | 0.7 | 0:01.6 | +0.24 | OK | Three question pills appear down the left on 'questions'; the middle pill, 'Does more reasoning help?', takes a blue ring on 'reasoning' |
| 0:02.8 | 1 | Of those three questions, reasoning comes first, | reasoning | `ring` | 0.6 | 0:02.9 | -0.11 | OK | Three question pills appear down the left on 'questions'; the middle pill, 'Does more reasoning help?', takes a blue ring on 'reasoning' |
| 0:06.1 | 2 | since a reasoning model generates tokens the answer never shows. | model | `bot` | 0.6 | 0:05.8 | +0.24 | OK | A model appears right on 'model'; dashed hidden-token chips appear above it on 'never shows' |
| 0:08.1 | 2 | since a reasoning model generates tokens the answer never shows. | never shows (nudge -0.4 s) | `hidden` | 0.6 | 0:08.1 | +0.00 | OK | A model appears right on 'model'; dashed hidden-token chips appear above it on 'never shows' |
| 0:12.0 | 3 | Those hidden tokens change what fits in one request, | fits | `e1` | 0.6 | 0:12.0 | -0.02 | OK | Effect tile 'How much fits' appears under the model on 'fits' |
| 0:14.2 | 4 | what it costs, and how often we can test it. | costs | `e2` | 0.6 | 0:14.0 | +0.19 | OK | Effect tile 'What it costs' on 'costs'; 'How often we test' on 'test' |
| 0:15.9 | 4 | what it costs, and how often we can test it. | test (nudge -0.3 s) | `e3` | 0.6 | 0:15.9 | -0.00 | OK | Effect tile 'What it costs' on 'costs'; 'How often we test' on 'test' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:19.4 | 1 | The terms come first, since the arithmetic needs them. | terms | `intro` | 0.6 | 0:19.4 | +0.01 | OK | Intro line and four number chips on 'terms'; item 1 appears beside chip 1 on 'come first' |
| 0:19.4 | 1 | The terms come first, since the arithmetic needs them. | terms | `nums` | 0.5 | 0:19.4 | +0.01 | OK | Intro line and four number chips on 'terms'; item 1 appears beside chip 1 on 'come first' |
| 0:19.9 | 1 | The terms come first, since the arithmetic needs them. | come first | `i1` | 0.6 | 0:19.7 | +0.15 | OK | Intro line and four number chips on 'terms'; item 1 appears beside chip 1 on 'come first' |
| 0:26.1 | 2 | Then we see why one prompt gives different answers, | different answers | `i2` | 0.6 | 0:26.2 | -0.11 | OK | Item 2 appears beside chip 2 on 'different answers' |
| 0:27.7 | 3 | price one claims request with and without reasoning, | price | `i3` | 0.6 | 0:27.8 | -0.06 | OK | Item 3 appears beside chip 3 on 'price' |
| 0:33.8 | 4 | and decide when one well-written prompt is enough. | prompt | `i4` | 0.6 | 0:33.5 | +0.24 | OK | Item 4 appears beside chip 4 on 'prompt' |

## Scene 3: Three terms for reasoning models

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:37.4 | 1 | A reasoning model generates extra tokens before it writes a reply. | reasoning model | `bot1` | 0.6 | 0:37.5 | -0.15 | OK | Column 1: head 'Reasoning model' and a model on 'reasoning model'; a looping path on 'extra tokens' |
| 0:37.4 | 1 | A reasoning model generates extra tokens before it writes a reply. | reasoning model | `head1` | 0.5 | 0:37.5 | -0.15 | OK | Column 1: head 'Reasoning model' and a model on 'reasoning model'; a looping path on 'extra tokens' |
| 0:39.2 | 1 | A reasoning model generates extra tokens before it writes a reply. | extra tokens | `loop` | 0.9 | 0:39.2 | -0.03 | OK | Column 1: head 'Reasoning model' and a model on 'reasoning model'; a looping path on 'extra tokens' |
| 0:43.3 | 2 | These are reasoning tokens, | reasoning tokens | `head2` | 0.5 | 0:43.2 | +0.13 | OK | Column 2: head 'Reasoning tokens'; four token chips fill a frame on 'reasoning tokens' |
| 0:43.3 | 2 | These are reasoning tokens, | reasoning tokens | `chips` | 0.6 | 0:43.2 | +0.13 | OK | Column 2: head 'Reasoning tokens'; four token chips fill a frame on 'reasoning tokens' |
| 0:45.6 | 3 | and the visible reply we receive never shows them. | visible reply | `reply` | 0.6 | 0:45.4 | +0.22 | OK | A solid 'Visible reply' block on 'visible reply'; the chips turn dashed with 'Hidden' on 'never shows' |
| 0:47.4 | 3 | and the visible reply we receive never shows them. | never shows | `hidden` | 0.6 | 0:47.5 | -0.01 | OK | A solid 'Visible reply' block on 'visible reply'; the chips turn dashed with 'Hidden' on 'never shows' |
| 0:49.7 | 4 | Yet they’re billed as output tokens | billed (nudge -0.4 s) | `billed` | 0.6 | 0:49.7 | +0.00 | OK | Tag 'Billed as output' under the chips on 'billed' |
| 0:53.1 | 5 | and take space in the context window, | context window (nudge -0.3 s) | `win` | 0.6 | 0:53.1 | -0.00 | OK | The frame outline turns blue with label 'Context window' on 'context window' |
| 0:56.7 | 6 | as Microsoft documents for its Azure OpenAI reasoning models. | azure openai (nudge -0.5 s) | `scope` | 0.6 | 0:56.7 | -0.00 | OK | Grey scope label 'For Azure OpenAI reasoning models.' on 'Azure OpenAI' |
| 1:00.9 | 7 | Each response reports how many were generated. | reports | `usage` | 0.6 | 1:00.8 | +0.12 | OK | A code chip 'reasoning_tokens' appears on 'reports' |
| 1:05.0 | 8 | A parameter called reasoning effort sets how much reasoning | reasoning effort | `head3` | 0.5 | 1:05.1 | -0.11 | OK | Column 3: head 'Reasoning effort' on 'reasoning effort'; a vertical scale draws on 'how much' |
| 1:06.7 | 8 | A parameter called reasoning effort sets how much reasoning | how much | `scale` | 0.8 | 1:06.9 | -0.23 | OK | Column 3: head 'Reasoning effort' on 'reasoning effort'; a vertical scale draws on 'how much' |
| 1:11.4 | 9 | the model applies, and its values run from none to max, | none | `vals` | 0.6 | 1:11.2 | +0.24 | OK | Value labels none to max appear up the scale on 'none' |
| 1:14.2 | 10 | though each model accepts only some of them. | only some | `only` | 0.6 | 1:14.4 | -0.11 | OK | Caption 'Accepted values vary by model.' on 'only some' |
| 1:18.8 | 11 | A higher setting generally produces more reasoning tokens. | more reasoning | `more` | 0.7 | 1:18.7 | +0.11 | OK | An upward arrow beside the scale, 'More tokens', on 'more reasoning' |
| 1:24.1 | 12 | For a first estimate, Microsoft suggests reserving at least | reserving (nudge +0.3 s) | `reserve` | 0.6 | 1:24.1 | +0.00 | OK | Bottom tile appears on 'reserving' |
| 1:25.1 | 13 | twenty-five thousand tokens for reasoning and the answer together, | twenty-five | `k25` | 0.6 | 1:25.2 | -0.06 | OK | The tile's figure '25,000 tokens' lights on 'twenty-five' |
| 1:30.0 | 14 | then tuning that once we see what our prompts really use. | tuning | `tune` | 0.6 | 1:30.0 | -0.06 | OK | Pill 'Then tune to real usage.' appears on 'tuning' |

## Scene 4: Answering directly or reasoning first

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:38.0 | 1 | Reasoning tokens change the trade we make on every call. | trade | `frames` | 0.6 | 1:37.8 | +0.20 | OK | Two empty card frames fade in on 'trade' |
| 1:41.8 | 2 | A model that answers directly usually responds quickly, | answers directly | `lhead` | 0.5 | 1:41.6 | +0.21 | OK | Left card: head 'Answers directly' on 'answers directly'; a short time bar on 'quickly' |
| 1:44.1 | 2 | A model that answers directly usually responds quickly, | quickly (nudge -0.3 s) | `lbar` | 0.7 | 1:44.1 | -0.00 | OK | Left card: head 'Answers directly' on 'answers directly'; a short time bar on 'quickly' |
| 1:45.8 | 3 | and its cost follows the words we read. | cost | `lcost` | 0.6 | 1:45.6 | +0.13 | OK | Left: sentence 'Cost follows the visible words.' on 'cost' |
| 1:48.5 | 4 | A reasoning model spends extra tokens and time before its reply. | reasoning model | `rhead` | 0.5 | 1:48.6 | -0.09 | OK | Right card: head 'Reasoning first' on 'reasoning model'; a longer time bar on 'time'; dashed chips before the reply block on 'before' |
| 1:51.4 | 4 | A reasoning model spends extra tokens and time before its reply. | time | `rbar` | 0.8 | 1:51.2 | +0.17 | OK | Right card: head 'Reasoning first' on 'reasoning model'; a longer time bar on 'time'; dashed chips before the reply block on 'before' |
| 1:51.7 | 4 | A reasoning model spends extra tokens and time before its reply. | before | `rchips` | 0.6 | 1:51.7 | +0.07 | OK | Right card: head 'Reasoning first' on 'reasoning model'; a longer time bar on 'time'; dashed chips before the reply block on 'before' |
| 1:55.0 | 5 | Microsoft notes that one request can use anywhere | one request | `range` | 0.8 | 1:55.1 | -0.14 | OK | Right: an empty range bar for reasoning tokens on 'one request' |
| 1:57.5 | 6 | from a few hundred to tens of thousands of reasoning tokens, | few hundred | `lo` | 0.5 | 1:57.5 | +0.01 | OK | Range ends 'A few hundred' and 'Tens of thousands' on their words |
| 1:58.4 | 6 | from a few hundred to tens of thousands of reasoning tokens, | tens of thousands | `hi` | 0.5 | 1:58.5 | -0.03 | OK | Range ends 'A few hundred' and 'Tens of thousands' on their words |
| 2:01.8 | 7 | depending on how hard the problem is. | how hard | `dep` | 0.6 | 2:01.6 | +0.16 | OK | Caption 'Depends on the problem.' under the range on 'how hard' |
| 2:04.5 | 8 | Both the bill and the wait get harder to predict. | bill | `bill` | 0.5 | 2:04.4 | +0.09 | OK | Two caution badges on 'bill' and 'wait' |
| 2:05.5 | 8 | Both the bill and the wait get harder to predict. | wait | `wait` | 0.5 | 2:05.3 | +0.22 | OK | Two caution badges on 'bill' and 'wait' |
| 2:09.7 | 9 | Whether more reasoning improves our answer is something we measure, | improves | `q` | 0.6 | 2:09.6 | +0.05 | OK | Chip 'Better answer?' on 'improves'; tile 'Raise the setting when evaluations show a gain.' on 'measure' |
| 2:11.7 | 9 | Whether more reasoning improves our answer is something we measure, | measure (nudge -0.4 s) | `meas` | 0.6 | 2:11.7 | +0.00 | OK | Chip 'Better answer?' on 'improves'; tile 'Raise the setting when evaluations show a gain.' on 'measure' |
| 2:16.6 | 10 | and Microsoft ties its top settings to evaluations that show a gain. | gain (nudge -0.3 s) | `warn` | 0.5 | 2:16.6 | +0.00 | OK | The question chip takes a yellow caution badge on 'gain' |
| 2:17.9 | 11 | Some models run with or without reasoning, on that one setting. | some | `p2` | 0.35 | 2:18.0 | -0.06 | OK | Cards fade out; a two-position switch 'No reasoning' and 'With reasoning' on 'with or without' |
| 2:19.0 | 11 | Some models run with or without reasoning, on that one setting. | with or without | `now` | 0.5 | 2:18.9 | +0.09 | OK | Cards fade out; a two-position switch 'No reasoning' and 'With reasoning' on 'with or without' |
| 2:23.1 | 12 | Anthropic calls its current Claude Sonnet a hybrid reasoning model, | anthropic | `anth` | 0.6 | 2:23.2 | -0.06 | OK | Date chip 'Anthropic, Claude Sonnet, 2026' on 'Anthropic'; pill 'Hybrid reasoning model' on 'hybrid' |
| 2:26.2 | 12 | Anthropic calls its current Claude Sonnet a hybrid reasoning model, | hybrid | `hyb` | 0.6 | 2:26.0 | +0.17 | OK | Date chip 'Anthropic, Claude Sonnet, 2026' on 'Anthropic'; pill 'Hybrid reasoning model' on 'hybrid' |
| 2:29.0 | 13 | and several Azure OpenAI models accept a reasoning effort of none. | azure openai | `ms` | 0.6 | 2:28.8 | +0.22 | OK | Card 'Several Azure OpenAI models accept none.' on 'Azure OpenAI'; the switch knob slides to 'No reasoning' on 'none' |
| 2:32.7 | 13 | and several Azure OpenAI models accept a reasoning effort of none. | none (nudge -0.3 s) | `knob` | 0.6 | 2:32.7 | +0.00 | OK | Card 'Several Azure OpenAI models accept none.' on 'Azure OpenAI'; the switch knob slides to 'No reasoning' on 'none' |
| 2:35.0 | 14 | It’s a vendor’s label, so with the client we name the exact setting. | label | `vendor` | 0.6 | 2:34.8 | +0.21 | OK | Grey label 'A vendor's label.' on 'label'; bottom tile 'With the client, we name the exact setting.' on 'name' |
| 2:36.7 | 14 | It’s a vendor’s label, so with the client we name the exact setting. | name (nudge -0.3 s) | `name` | 0.6 | 2:36.7 | +0.00 | OK | Grey label 'A vendor's label.' on 'label'; bottom tile 'With the client, we name the exact setting.' on 'name' |

## Scene 5: The same prompt, a thousand times

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:44.8 | 1 | Even with every setting fixed, a model writes one token at a time, | one token | `chips` | 0.6 | 2:44.8 | +0.00 | OK | Token chips appear in a row, left to right, on 'one token' |
| 2:46.8 | 2 | and small differences along the way can send the answer | and | `up` | 0.6 | 2:46.9 | -0.06 | OK | The row continues on 'and'; a fork point appears on 'small differences' |
| 2:46.9 | 2 | and small differences along the way can send the answer | small differences | `fork` | 0.5 | 2:47.0 | -0.08 | OK | The row continues on 'and'; a fork point appears on 'small differences' |
| 2:50.2 | 3 | down a different path. | different path | `down` | 0.8 | 2:50.2 | +0.01 | OK | A second branch draws away from the fork on 'different path' |
| 2:52.0 | 4 | Temperature sets how much randomness goes into each token choice, | temperature | `dial` | 0.6 | 2:52.1 | -0.06 | OK | A temperature dial appears on 'temperature' |
| 2:58.2 | 5 | and setting it to zero reduces the variation without removing it. | zero (nudge -0.3 s) | `zero` | 0.8 | 2:58.2 | -0.00 | OK | Needle turns to zero on 'zero'; the branch thins but stays on 'reduces' |
| 2:58.9 | 5 | and setting it to zero reduces the variation without removing it. | reduces | `reduce` | 0.8 | 2:58.7 | +0.21 | OK | Needle turns to zero on 'zero'; the branch thins but stays on 'reduces' |
| 3:02.5 | 6 | In September twenty twenty-five, Horace He at Thinking Machines Lab | in september | `p2` | 0.4 | 3:02.6 | -0.06 | OK | Phase 1 fades; chip 'Horace He, Thinking Machines Lab, September 2025' on 'Horace' |
| 3:04.6 | 6 | In September twenty twenty-five, Horace He at Thinking Machines Lab | horace (nudge +0.3 s) | `src` | 0.6 | 3:04.6 | +0.00 | OK | Phase 1 fades; chip 'Horace He, Thinking Machines Lab, September 2025' on 'Horace' |
| 3:06.8 | 7 | sent one prompt to an open model a thousand times at temperature zero | one prompt | `prompt` | 0.6 | 3:06.9 | -0.17 | OK | A prompt card on 'one prompt'; 'Open model' on 'open model'; label '1,000 runs at temperature 0' on 'thousand' |
| 3:08.4 | 7 | sent one prompt to an open model a thousand times at temperature zero | open model (nudge +0.3 s) | `model` | 0.6 | 3:08.4 | +0.00 | OK | A prompt card on 'one prompt'; 'Open model' on 'open model'; label '1,000 runs at temperature 0' on 'thousand' |
| 3:09.1 | 7 | sent one prompt to an open model a thousand times at temperature zero | thousand | `runs` | 0.6 | 3:09.4 | -0.24 | OK | A prompt card on 'one prompt'; 'Open model' on 'open model'; label '1,000 runs at temperature 0' on 'thousand' |
| 3:12.4 | 8 | and got eighty different completions. | eighty | `n80` | 1 | 3:12.6 | -0.22 | OK | Big number counts up to 80 with its caption on 'eighty' |
| 3:16.3 | 9 | He traced this to how the server batches requests as load changes. | server (nudge -0.5 s) | `server` | 0.6 | 3:16.3 | +0.00 | OK | A server icon on 'server'; batch boxes of different sizes on 'batches' |
| 3:16.7 | 9 | He traced this to how the server batches requests as load changes. | batches (nudge -0.6 s) | `batch` | 0.6 | 3:16.7 | +0.00 | OK | A server icon on 'server'; batch boxes of different sizes on 'batches' |
| 3:20.5 | 10 | That was an open model, so it shows what can happen | that | `p3` | 0.4 | 3:20.6 | -0.06 | OK | Phase 3: tile 'An open model gave 80 different completions.' on 'open model' |
| 3:21.2 | 10 | That was an open model, so it shows what can happen | open model | `open` | 0.6 | 3:21.1 | +0.08 | OK | Phase 3: tile 'An open model gave 80 different completions.' on 'open model' |
| 3:25.7 | 11 | and tells us nothing certain about the insurer’s deployment. | insurer's (nudge -0.3 s) | `dep` | 0.6 | 3:25.7 | +0.00 | OK | Pill 'The insurer's deployment?' on 'insurer's' |
| 3:27.8 | 12 | Microsoft’s guidance says determinism isn’t guaranteed | microsoft | `seed` | 0.6 | 3:27.9 | -0.06 | OK | Note card 'Microsoft, seed setting' on 'Microsoft'; sentence 'Determinism is not guaranteed, even with a seed.' on 'guaranteed' |
| 3:31.3 | 12 | Microsoft’s guidance says determinism isn’t guaranteed | guaranteed | `nog` | 0.6 | 3:31.1 | +0.21 | OK | Note card 'Microsoft, seed setting' on 'Microsoft'; sentence 'Determinism is not guaranteed, even with a seed.' on 'guaranteed' |
| 3:34.4 | 13 | even with a seed, which it calls a best effort. | best effort (nudge -0.4 s) | `best` | 0.6 | 3:34.4 | +0.00 | OK | Pill 'Best effort' on 'best effort' |
| 3:38.1 | 14 | Accepted settings also differ by model, | differ | `diff` | 0.6 | 3:38.1 | -0.01 | OK | Line 'Accepted settings differ by model.' on 'differ' |
| 3:41.0 | 15 | so for the insurer we read the page for the deployment we use. | read the page | `read` | 0.6 | 3:41.0 | +0.05 | OK | Tile 'Read the page for the deployment we use.' on 'read the page' |

## Scene 6: Judging a prompt by repeated runs

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:47.9 | 1 | Since answers vary, a single run proves little either way. | single run (nudge +0.3 s) | `one` | 0.6 | 3:47.9 | -0.00 | OK | A single run card with a question mark on 'single run' |
| 3:51.8 | 2 | Suppose, for illustration, we ask the same question | illustration | `illus` | 0.5 | 3:52.0 | -0.13 | OK | Pill 'Illustrative' on 'illustration'; question card on 'same question' |
| 3:53.5 | 2 | Suppose, for illustration, we ask the same question | same question | `q` | 0.6 | 3:53.7 | -0.19 | OK | Pill 'Illustrative' on 'illustration'; question card on 'same question' |
| 3:55.4 | 3 | about one claim letter five times: | claim letter | `letter` | 0.6 | 3:55.4 | -0.01 | OK | A letter icon on 'claim letter'; five empty run slots on 'five times' |
| 3:56.0 | 3 | about one claim letter five times: | five times (nudge -0.5 s) | `slots` | 0.6 | 3:56.0 | +0.00 | OK | A letter icon on 'claim letter'; five empty run slots on 'five times' |
| 3:58.0 | 4 | on what date did the insurer receive the claim? | what date | `qring` | 0.6 | 3:58.1 | -0.15 | OK | The question card pulses on 'what date' |
| 4:01.3 | 5 | Four answers give the same date, and one gives a different one. | four answers | `a` | 0.6 | 4:01.4 | -0.06 | OK | Four slots fill 'Date A' on 'four answers'; the fifth 'Date B' on 'different one' |
| 4:04.3 | 5 | Four answers give the same date, and one gives a different one. | different one | `b` | 0.6 | 4:04.3 | +0.00 | OK | Four slots fill 'Date A' on 'four answers'; the fifth 'Date B' on 'different one' |
| 4:06.7 | 6 | Agreement is four out of five, which is eighty percent. | four out of five | `four` | 0.6 | 4:06.6 | +0.05 | OK | '4 of 5' on 'four out of five'; 'runs agree, so agreement is 80%.' on 'eighty percent' |
| 4:08.8 | 6 | Agreement is four out of five, which is eighty percent. | eighty percent | `pct` | 0.6 | 4:08.7 | +0.03 | OK | '4 of 5' on 'four out of five'; 'runs agree, so agreement is 80%.' on 'eighty percent' |
| 4:10.6 | 7 | That figure is something we can compare after each prompt change. | that figure | `grey` | 0.6 | 4:10.6 | -0.06 | OK | The single run card greys on 'that figure'; tile 'We compare this rate after each prompt change.' on 'compare' |
| 4:12.0 | 7 | That figure is something we can compare after each prompt change. | compare (nudge -0.6 s) | `cmp` | 0.6 | 4:12.0 | -0.00 | OK | The single run card greys on 'that figure'; tile 'We compare this rate after each prompt change.' on 'compare' |
| 4:15.5 | 8 | Agreement measures consistency. | agreement | `p2` | 0.4 | 4:15.5 | -0.06 | OK | Phase 2: tile 'Agreement measures consistency.' on 'consistency' |
| 4:16.7 | 8 | Agreement measures consistency. | consistency (nudge -0.3 s) | `cons` | 0.6 | 4:16.7 | +0.00 | OK | Phase 2: tile 'Agreement measures consistency.' on 'consistency' |
| 4:20.5 | 9 | All five runs could agree on the wrong date, | wrong date (nudge -0.3 s) | `wrong` | 0.6 | 4:20.5 | -0.00 | OK | Caution badge and 'Five runs can agree on a wrong date.' on 'wrong date' |
| 4:22.5 | 10 | so we also check the answers against the letter itself. | check | `check` | 0.6 | 4:22.6 | -0.09 | OK | Tick and 'We check the answers against the letter.' on 'check' |
| 4:27.3 | 11 | Each run gets a record of the model, the version, the settings | model (nudge -0.5 s) | `rec` | 0.6 | 4:27.3 | -0.00 | OK | Run record card; rows 'Model' on 'model', 'Version' on 'version', 'Settings' on 'settings' |
| 4:28.6 | 11 | Each run gets a record of the model, the version, the settings | version | `ver` | 0.5 | 4:28.5 | +0.11 | OK | Run record card; rows 'Model' on 'model', 'Version' on 'version', 'Settings' on 'settings' |
| 4:29.4 | 11 | Each run gets a record of the model, the version, the settings | settings | `set` | 0.5 | 4:29.5 | -0.10 | OK | Run record card; rows 'Model' on 'model', 'Version' on 'version', 'Settings' on 'settings' |
| 4:30.6 | 12 | and the date, because a new version is a new experiment. | date | `date` | 0.5 | 4:30.5 | +0.14 | OK | Row 'Date' on 'date'; label 'A new version is a new experiment.' on 'new experiment' |
| 4:32.5 | 12 | and the date, because a new version is a new experiment. | new experiment (nudge -0.3 s) | `exp` | 0.6 | 4:32.5 | +0.00 | OK | Row 'Date' on 'date'; label 'A new version is a new experiment.' on 'new experiment' |
| 4:34.9 | 13 | And we never promise the insurer identical answers. | never promise | `stop` | 0.6 | 4:34.8 | +0.09 | OK | A stop badge beside 'Promise identical answers.' on 'never promise' |
| 4:39.6 | 14 | The insurer hears how often they agreed, | how often | `often` | 0.6 | 4:39.5 | +0.10 | OK | Tile 'We report how often the runs agreed.' on 'how often' |
| 4:41.7 | 15 | and what a person checks before use. | person checks (nudge -0.3 s) | `person` | 0.6 | 4:41.7 | -0.00 | OK | Tick and 'A person checks the answer before use.' on 'person checks' |

## Scene 7: The cost of one call

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:48.0 | 1 | Those test runs are all paid calls, | paid calls | `frame` | 0.6 | 4:47.8 | +0.18 | OK | Formula frame appears on 'paid calls' |
| 4:50.3 | 2 | and a call costs input tokens times the input rate, | input tokens | `f1` | 0.6 | 4:50.3 | +0.03 | OK | Formula part 'input tokens × input rate' on 'input tokens' |
| 4:53.2 | 3 | plus output tokens times the output rate. | output tokens | `f2` | 0.6 | 4:53.4 | -0.23 | OK | Formula part '+ output tokens × output rate' on 'output tokens' |
| 4:57.3 | 4 | Microsoft’s price list quotes input and output separately, | price list | `list` | 0.6 | 4:57.3 | +0.07 | OK | A price list schematic with 'Input' and 'Output' columns on 'price list' |
| 5:01.1 | 5 | per million tokens, and rates differ by model and deployment type. | per million | `hdr` | 0.6 | 5:01.2 | -0.06 | OK | Header 'Per 1M tokens' on 'per million'; rows 'Model, deployment type' on 'differ' |
| 5:03.1 | 5 | per million tokens, and rates differ by model and deployment type. | differ | `rows` | 0.6 | 5:03.3 | -0.23 | OK | Header 'Per 1M tokens' on 'per million'; rows 'Model, deployment type' on 'differ' |
| 5:09.5 | 6 | Prices change, so we check the current list on the day we quote. | day we quote (nudge -0.3 s) | `cal` | 0.6 | 5:09.5 | +0.00 | OK | A calendar tick beside the list on 'day we quote' |
| 5:11.3 | 7 | To show the arithmetic, suppose, for illustration only, | to show | `p2` | 0.4 | 5:11.3 | -0.06 | OK | Price list fades out on 'to show'; pill 'Illustrative rates' on 'illustration' |
| 5:13.9 | 7 | To show the arithmetic, suppose, for illustration only, | illustration | `rates` | 0.6 | 5:14.0 | -0.04 | OK | Price list fades out on 'to show'; pill 'Illustrative rates' on 'illustration' |
| 5:16.9 | 8 | that input costs two units per million tokens and output costs eight. | two units | `r2` | 0.6 | 5:16.7 | +0.11 | OK | Chip '2 units per 1M input tokens' on 'two units'; chip '8 units per 1M output tokens' on 'eight' |
| 5:20.4 | 8 | that input costs two units per million tokens and output costs eight. | eight | `r8` | 0.6 | 5:20.3 | +0.18 | OK | Chip '2 units per 1M input tokens' on 'two units'; chip '8 units per 1M output tokens' on 'eight' |
| 5:21.7 | 9 | One insurer request with instructions and claim paperwork | insurer request | `req` | 0.6 | 5:21.9 | -0.14 | OK | Request card 'One insurer request' on 'insurer request' |
| 5:25.4 | 10 | has sixty-two thousand input tokens and an answer of three thousand. | sixty-two | `in62` | 0.6 | 5:25.6 | -0.14 | OK | 'Input 62,000' on 'sixty-two'; 'Answer 3,000' on 'three thousand' |
| 5:29.2 | 10 | has sixty-two thousand input tokens and an answer of three thousand. | three thousand | `a3` | 0.6 | 5:29.1 | +0.10 | OK | 'Input 62,000' on 'sixty-two'; 'Answer 3,000' on 'three thousand' |
| 5:31.7 | 11 | Input is sixty-two thousand times two, divided by a million, | sixty-two | `s1` | 0.6 | 5:31.7 | +0.03 | OK | Sum line 1 '62,000 × 2 ÷ 1,000,000' on 'sixty-two' |
| 5:37.3 | 12 | which is zero point one two four units. | zero point | `e1` | 0.6 | 5:37.1 | +0.18 | OK | '= 0.124' on 'zero point' |
| 5:41.1 | 13 | Output is three thousand times eight, divided by a million, | three thousand | `s2` | 0.6 | 5:41.1 | -0.06 | OK | Sum line 2 '3,000 × 8 ÷ 1,000,000' on 'three thousand' |
| 5:46.0 | 14 | which is zero point zero two four. | zero point | `e2` | 0.6 | 5:45.8 | +0.20 | OK | '= 0.024' on 'zero point' |
| 5:49.7 | 15 | The call costs zero point one four eight units. | zero point | `tot` | 0.6 | 5:49.6 | +0.12 | OK | Total line '0.124 + 0.024 = 0.148 units' on 'zero point' |
| 5:55.3 | 16 | At these rates an output token costs four times an input token, | four times (nudge -0.3 s) | `x4` | 0.6 | 5:55.3 | -0.00 | OK | Rate chip 8 pulses; label '4 × the input rate' on 'four times' |
| 5:59.6 | 17 | and that gap matters once reasoning tokens join the output. | reasoning tokens | `ol` | 0.6 | 5:59.6 | +0.02 | OK | Output line takes a blue outline on 'reasoning tokens' |

## Scene 8: Reasoning and repetition multiply the cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:07.1 | 1 | Without reasoning, that request costs zero point one four eight units. | zero point | `before` | 0.9 | 6:06.9 | +0.21 | OK | Before bar 'Without reasoning 0.148' grows on 'zero point' |
| 6:12.7 | 2 | Now suppose the model generates seven thousand reasoning tokens, | seven thousand | `reas` | 0.8 | 6:12.5 | +0.12 | OK | An output stack: a dashed 'Reasoning 7,000' block on 'seven thousand' |
| 6:17.9 | 3 | and the visible answer is still three thousand. | three thousand | `vis` | 0.6 | 6:17.7 | +0.19 | OK | A solid 'Visible 3,000' block beside it on 'three thousand' |
| 6:23.4 | 4 | On Azure OpenAI reasoning models, both are billed as output, | billed | `billed` | 0.6 | 6:23.2 | +0.19 | OK | A bracket 'Billed as output' over both blocks on 'billed' |
| 6:26.2 | 5 | so the output is ten thousand tokens: | ten thousand (nudge -0.3 s) | `o10` | 0.6 | 6:26.2 | +0.00 | OK | Label 'Output 10,000 tokens' on 'ten thousand' |
| 6:28.5 | 6 | ten thousand times eight, divided by a million, | ten thousand | `sum` | 0.6 | 6:28.6 | -0.06 | OK | Sum '10,000 × 8 ÷ 1,000,000' on 'ten thousand' |
| 6:32.3 | 7 | is zero point zero eight units. | zero point | `e08` | 0.6 | 6:32.4 | -0.10 | OK | '= 0.080' on 'zero point' |
| 6:36.1 | 8 | Add the same input cost of zero point one two four, | input cost | `plus` | 0.6 | 6:36.0 | +0.15 | OK | '+ 0.124 input = 0.204' on 'input cost' |
| 6:40.6 | 9 | and the call costs zero point two zero four units, | zero point | `after` | 1 | 6:40.4 | +0.16 | OK | After bar 'With reasoning 0.204' grows on the same scale on 'zero point' |
| 6:43.3 | 10 | about thirty-eight percent more for an answer of the same length. | thirty-eight | `pct` | 0.6 | 6:43.4 | -0.12 | OK | Chip '+38%' on 'thirty-eight'; the 'Visible 3,000' block takes an outline on 'same length' |
| 6:45.6 | 10 | about thirty-eight percent more for an answer of the same length. | same length (nudge -0.4 s) | `same` | 0.6 | 6:45.6 | -0.00 | OK | Chip '+38%' on 'thirty-eight'; the 'Visible 3,000' block takes an outline on 'same length' |
| 6:47.4 | 11 | Testing multiplies that: | testing | `p2` | 0.4 | 6:47.4 | -0.06 | OK | Phase 1 fades out on 'testing'; a stack of run cards grows on 'multiplies' |
| 6:47.9 | 11 | Testing multiplies that: | multiplies | `runs` | 0.8 | 6:47.9 | +0.03 | OK | Phase 1 fades out on 'testing'; a stack of run cards grows on 'multiplies' |
| 6:49.6 | 12 | twenty-five runs at zero point two zero four | twenty-five runs | `mult` | 0.6 | 6:49.7 | -0.06 | OK | '25 runs × 0.204' on 'twenty-five runs' |
| 6:54.0 | 13 | come to five point one units. | five point | `e51` | 0.6 | 6:54.2 | -0.24 | OK | '= 5.1 units' on 'five point' |
| 6:59.6 | 14 | Every run also has to fit in the window. | window | `win` | 0.6 | 6:59.4 | +0.23 | OK | An empty window bar 'Illustrative window of 128,000 tokens' on 'window' |
| 7:00.9 | 15 | Sixty-two thousand input tokens plus twenty-five thousand reserved | sixty-two | `inp` | 0.8 | 7:00.9 | -0.06 | OK | 'Input 62,000' fills on 'sixty-two'; 'Reserve 25,000' on 'twenty-five' |
| 7:03.6 | 15 | Sixty-two thousand input tokens plus twenty-five thousand reserved | twenty-five (nudge +0.3 s) | `res` | 0.8 | 7:03.6 | +0.00 | OK | 'Input 62,000' fills on 'sixty-two'; 'Reserve 25,000' on 'twenty-five' |
| 7:08.4 | 16 | for reasoning and the answer makes eighty-seven thousand, | eighty-seven (nudge +0.3 s) | `tot` | 0.6 | 7:08.4 | +0.00 | OK | Bracket 'Total 87,000' on 'eighty-seven' |
| 7:10.4 | 17 | which fits an illustrative window of one hundred twenty-eight thousand | fits | `fit` | 0.5 | 7:10.4 | -0.03 | OK | A green tick at the end of the total on 'fits' |
| 7:14.8 | 18 | tokens with forty-one thousand to spare. | forty-one | `spare` | 0.6 | 7:14.7 | +0.06 | OK | Block 'Spare 41,000' on 'forty-one' |

## Scene 9: When one prompt may be enough

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:23.3 | 1 | All of that cost is a reason to ask, before building anything bigger, | bigger | `big` | 0.6 | 7:23.1 | +0.20 | OK | A larger grey system outline on 'bigger' |
| 7:25.6 | 2 | whether one well-written prompt already does the job. | prompt | `prompt` | 0.6 | 7:25.5 | +0.18 | OK | A small prompt card on 'prompt'; a question chip on 'already' |
| 7:26.1 | 2 | whether one well-written prompt already does the job. | already | `q` | 0.5 | 7:26.0 | +0.08 | OK | A small prompt card on 'prompt'; a question chip on 'already' |
| 7:28.1 | 3 | Microsoft’s architecture guidance from December twenty twenty-six | microsoft | `src` | 0.6 | 7:28.2 | -0.06 | OK | Source chip 'Microsoft, December 2026' on 'Microsoft' |
| 7:33.0 | 4 | says to use the lowest level of complexity that meets the need. | lowest level | `s1` | 0.6 | 7:32.8 | +0.14 | OK | Step 1 of a three-step stair lights and the rule sentence appears on 'lowest level' |
| 7:38.4 | 5 | The lowest level is a direct model call with a well-crafted prompt, | direct model call | `single` | 0.6 | 7:38.3 | +0.12 | OK | Step label 'Direct model call' on 'direct model call'; 'with a well-crafted prompt' on 'well-crafted' |
| 7:39.8 | 5 | The lowest level is a direct model call with a well-crafted prompt, | well-crafted (nudge -0.3 s) | `rex` | 0.6 | 7:39.8 | +0.00 | OK | Step label 'Direct model call' on 'direct model call'; 'with a well-crafted prompt' on 'well-crafted' |
| 7:42.7 | 6 | and above it sit an agent with tools and then several agents. | agent with tools (nudge -0.4 s) | `s2` | 0.9 | 7:42.7 | +0.00 | OK | The higher steps draw with 'Agent with tools' on 'agent with tools' and 'Several agents' on 'several agents' |
| 7:45.0 | 6 | and above it sit an agent with tools and then several agents. | several agents | `s3` | 0.6 | 7:44.7 | +0.22 | OK | The higher steps draw with 'Agent with tools' on 'agent with tools' and 'Several agents' on 'several agents' |
| 7:46.7 | 7 | A prompt may be enough when text goes in and text comes out, | a prompt | `p2` | 0.35 | 7:46.8 | -0.06 | OK | Phase 2: left card head on 'may be enough'; item 1 on 'text goes in' |
| 7:47.2 | 7 | A prompt may be enough when text goes in and text comes out, | may be enough | `lh` | 0.5 | 7:47.3 | -0.14 | OK | Phase 2: left card head on 'may be enough'; item 1 on 'text goes in' |
| 7:48.5 | 7 | A prompt may be enough when text goes in and text comes out, | text goes in | `l1` | 0.6 | 7:48.3 | +0.17 | OK | Phase 2: left card head on 'may be enough'; item 1 on 'text goes in' |
| 7:51.0 | 8 | one step does the work, and a person reviews a volume they can manage. | one step | `l2` | 0.6 | 7:51.0 | -0.06 | OK | Item 2 on 'one step'; item 3 on 'person reviews'; item 4 on 'volume' |
| 7:52.9 | 8 | one step does the work, and a person reviews a volume they can manage. | person reviews | `l3` | 0.6 | 7:53.1 | -0.13 | OK | Item 2 on 'one step'; item 3 on 'person reviews'; item 4 on 'volume' |
| 7:54.1 | 8 | one step does the work, and a person reviews a volume they can manage. | volume | `l4` | 0.6 | 7:54.0 | +0.15 | OK | Item 2 on 'one step'; item 3 on 'person reviews'; item 4 on 'volume' |
| 7:56.5 | 9 | We need more when the answer depends on live data, | need more | `rh` | 0.5 | 7:56.6 | -0.10 | OK | Right card head on 'need more'; item 1 on 'live data' |
| 7:58.7 | 9 | We need more when the answer depends on live data, | live data (nudge -0.3 s) | `r1` | 0.6 | 7:58.7 | -0.00 | OK | Right card head on 'need more'; item 1 on 'live data' |
| 8:01.4 | 10 | when the work needs actions across systems, | actions | `r2` | 0.6 | 8:01.2 | +0.17 | OK | Item 2 on 'actions' |
| 8:04.8 | 11 | or when the volume is beyond what any reviewer could check. | beyond | `r3` | 0.6 | 8:04.8 | +0.07 | OK | Item 3 on 'beyond' |
| 8:09.2 | 12 | These are signals to weigh, and a problem need not show all of them. | weigh (nudge -0.3 s) | `weigh` | 0.6 | 8:09.2 | -0.00 | OK | Tile 'We weigh the signals together.' on 'weigh' |
| 8:13.4 | 13 | For the insurer, reading one claim letter looks like a prompt’s job, | for the insurer | `p3` | 0.4 | 8:13.4 | -0.06 | OK | Phase 3: a two-pan balance 'A prompt' and 'More than a prompt' on 'insurer'; chip 'Read one claim letter' on 'claim letter' |
| 8:13.8 | 13 | For the insurer, reading one claim letter looks like a prompt’s job, | insurer | `bal` | 0.6 | 8:13.6 | +0.19 | OK | Phase 3: a two-pan balance 'A prompt' and 'More than a prompt' on 'insurer'; chip 'Read one claim letter' on 'claim letter' |
| 8:15.1 | 13 | For the insurer, reading one claim letter looks like a prompt’s job, | claim letter | `c1` | 0.6 | 8:15.3 | -0.16 | OK | Phase 3: a two-pan balance 'A prompt' and 'More than a prompt' on 'insurer'; chip 'Read one claim letter' on 'claim letter' |
| 8:18.3 | 14 | while tracking every claim across its systems needs more. | tracking | `c2` | 0.6 | 8:18.2 | +0.08 | OK | Chip 'Track every claim across systems' drops on the other side on 'tracking' |
| 8:23.2 | 15 | We don’t yet know which part is slow, so finding out comes first. | which part (nudge -0.3 s) | `slow` | 0.6 | 8:23.2 | +0.00 | OK | Pill 'Which part is slow?' on 'which part'; tile 'Find out first.' on 'finding out' |
| 8:25.2 | 15 | We don’t yet know which part is slow, so finding out comes first. | finding out | `first` | 0.6 | 8:25.1 | +0.11 | OK | Pill 'Which part is slow?' on 'which part'; tile 'Find out first.' on 'finding out' |
