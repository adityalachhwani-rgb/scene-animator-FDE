# Narration-to-animation synchronization matrix: Segment 5

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment5_video.html`. Total runtime 8:42.0. Anchors checked: 163. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 19.1 | 15.648 | 5 | OK |  |
| 2 | s02 | 23.5 | 19.464 | 6 | OK |  |
| 3 | s03 | 61.0 | 54.048 | 13 | OK |  |
| 4 | s04 | 78.6 | 70.464 | 20 | OK |  |
| 5 | s05 | 56.9 | 50.184 | 14 | OK |  |
| 6 | s06 | 57.5 | 50.472 | 15 | OK |  |
| 7 | s07 | 91.5 | 81.816 | 22 | OK |  |
| 8 | s08 | 66.9 | 58.464 | 17 | OK |  |
| 9 | s09 | 67.1 | 59.808 | 17 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 1:35.6 | 3 | `a4` | success criteria | +0.40 |
| 5:12.5 | 7 | `goal1` | list the stages | -0.40 |
| 4:06.7 | 6 | `tick` | testable | +0.40 |
| 6:43.6 | 8 | `q1s` | sponsor | +0.40 |
| 7:53.4 | 9 | `proj` | foundry project | +0.39 |
| 0:45.7 | 3 | `cards` | pattern | -0.39 |
| 6:46.5 | 8 | `q2` | every statement | -0.38 |
| 5:56.2 | 7 | `check` | check | +0.38 |
| 4:25.9 | 6 | `s1` | cites | +0.38 |
| 1:56.8 | 4 | `o2` | last year | -0.37 |

## Scene 1: Writing a Prompt That Says What Success Is

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:00.9 | 1 | The prompt about slow claims comes straight from | prompt about | `box` | 0.6 | 0:01.0 | -0.10 | OK | Prompt box with the vague prompt appears centre on 'prompt' |
| 0:04.5 | 2 | the insurer’s chief operating officer, typed as an instruction, | chief operating | `coo` | 0.6 | 0:04.4 | +0.16 | OK | COO figure appears left on 'chief operating officer'; bubble 'Claims are too slow.' on 'typed' |
| 0:06.4 | 2 | the insurer’s chief operating officer, typed as an instruction, | typed | `bubble` | 0.6 | 0:06.6 | -0.21 | OK | COO figure appears left on 'chief operating officer'; bubble 'Claims are too slow.' on 'typed' |
| 0:09.8 | 3 | and it is the one we rewrite. | rewrite (nudge -0.2 s) | `rew` | 0.6 | 0:09.6 | +0.23 | OK | A dashed empty card labelled 'Rewrite' appears beneath the prompt box on 'rewrite' |
| 0:13.1 | 4 | So the first question is a practical one: | practical | `ring` | 0.6 | 0:12.7 | +0.32 | OK | The prompt box takes a blue outline on 'practical' |
| 0:15.0 | 5 | what would a model have to guess before it could answer it? | model | `bot` | 0.6 | 0:14.7 | +0.29 | OK | Model figure appears right on 'model' with an arrow from the prompt to it; a '?' over the arrow and 'What must it guess?' on 'guess' |
| 0:15.0 | 5 | what would a model have to guess before it could answer it? | model | `arrow` | 0.8 | 0:14.7 | +0.29 | OK | Model figure appears right on 'model' with an arrow from the prompt to it; a '?' over the arrow and 'What must it guess?' on 'guess' |
| 0:15.8 | 5 | what would a model have to guess before it could answer it? | guess | `q` | 0.6 | 0:15.6 | +0.15 | OK | Model figure appears right on 'model' with an arrow from the prompt to it; a '?' over the arrow and 'What must it guess?' on 'guess' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:20.9 | 1 | So we remove those guesses in the order a careful engineer would. | guesses | `intro` | 0.6 | 0:20.9 | -0.02 | OK | Intro 'In this segment we will:' on 'guesses'; four number chips appear down the left on 'order' |
| 0:21.8 | 1 | So we remove those guesses in the order a careful engineer would. | order | `chips` | 0.5 | 0:21.7 | +0.15 | OK | Intro 'In this segment we will:' on 'guesses'; four number chips appear down the left on 'order' |
| 0:25.5 | 2 | First we name the three decisions a prompt has to make, | three decisions | `i1` | 0.6 | 0:25.2 | +0.28 | OK | Item 1 appears beside chip 1 on 'three decisions' |
| 0:29.9 | 3 | and then we see what leaving them open costs us. | leaving them open | `i2` | 0.6 | 0:29.8 | +0.10 | OK | Item 2 appears beside chip 2 on 'leaving them open' |
| 0:32.8 | 4 | Next we write each decision for the insurer’s prompt, | write | `i3` | 0.6 | 0:32.8 | -0.01 | OK | Item 3 appears beside chip 3 on 'write' |
| 0:37.3 | 5 | and we finish by judging an answer | judging | `i4` | 0.6 | 0:37.2 | +0.07 | OK | Item 4 appears beside chip 4 on 'judging' |
| 0:40.3 | 6 | and placing the prompt in a model call. | model call | `spine` | 1 | 0:40.0 | +0.29 | OK | A connector draws down through the four chips on 'model call' |

## Scene 3: Goal, Context and Success

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:45.7 | 1 | Goal, Context and Success is the pattern we use to write a prompt, | pattern | `cards` | 0.7 | 0:46.1 | -0.39 | OK | Three empty column frames fade in on 'pattern' |
| 0:49.3 | 2 | and we call it GCS for short. | gcs (nudge -0.3 s) | `gcs` | 0.5 | 0:49.0 | +0.22 | OK | The three initials G, C, S light in turn at the column tops on 'GCS' |
| 0:51.7 | 3 | The goal states the result we want, in a sentence the sponsor, | goal | `goalH` | 0.5 | 0:51.6 | +0.01 | OK | Column 1 fills: head 'Goal' on 'goal', body on 'result' |
| 0:52.8 | 3 | The goal states the result we want, in a sentence the sponsor, | result | `goalB` | 0.6 | 0:52.4 | +0.34 | OK | Column 1 fills: head 'Goal' on 'goal', body on 'result' |
| 0:56.9 | 4 | the person who asked for the work, would recognise as their own. | asked for the work | `sponsor` | 0.6 | 0:56.9 | +0.08 | OK | A small 'Sponsor' person chip appears under the Goal body on 'asked for the work' |
| 1:00.9 | 5 | The context gives the model what it cannot know alone: | context | `ctxH` | 0.5 | 1:00.9 | +0.05 | OK | Column 2 fills: head 'Context' on 'context', body on 'cannot know' |
| 1:03.4 | 5 | The context gives the model what it cannot know alone: | cannot know | `ctxB` | 0.6 | 1:03.1 | +0.31 | OK | Column 2 fills: head 'Context' on 'context', body on 'cannot know' |
| 1:05.2 | 6 | who the answer is for, the situation, the facts we have verified, | who the answer | `reader` | 0.5 | 1:05.3 | -0.06 | OK | Three small chips under the Context body: Reader on 'who', Facts on 'verified' |
| 1:08.8 | 6 | who the answer is for, the situation, the facts we have verified, | verified | `facts` | 0.5 | 1:08.6 | +0.25 | OK | Three small chips under the Context body: Reader on 'who', Facts on 'verified' |
| 1:10.3 | 7 | and the material it may use. | material | `material` | 0.5 | 1:10.0 | +0.26 | OK | Chip 'Material' on 'material' |
| 1:12.3 | 8 | Success says what a good answer looks like, in terms we can check. | success | `sucH` | 0.5 | 1:12.4 | -0.06 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:13.5 | 8 | Success says what a good answer looks like, in terms we can check. | good answer | `sucB` | 0.6 | 1:13.4 | +0.07 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:15.8 | 8 | Success says what a good answer looks like, in terms we can check. | check (nudge -0.2 s) | `tick` | 0.5 | 1:15.6 | +0.24 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:19.0 | 9 | The pattern is ours, and the advice behind it is widely shared. | advice | `advice` | 0.6 | 1:18.9 | +0.07 | OK | Row label 'What vendor prompting guides advise' appears below the columns on 'advice' |
| 1:22.1 | 10 | Microsoft’s, OpenAI’s and Google’s prompting guides all ask | microsoft's | `ms` | 0.5 | 1:22.2 | -0.06 | OK | Three publisher names appear on the row label line on 'Microsoft', 'OpenAI', 'Google' |
| 1:23.0 | 10 | Microsoft’s, OpenAI’s and Google’s prompting guides all ask | openai's | `oa` | 0.5 | 1:23.4 | -0.37 | OK | Three publisher names appear on the row label line on 'Microsoft', 'OpenAI', 'Google' |
| 1:24.1 | 10 | Microsoft’s, OpenAI’s and Google’s prompting guides all ask | google's | `gg` | 0.5 | 1:24.4 | -0.31 | OK | Three publisher names appear on the row label line on 'Microsoft', 'OpenAI', 'Google' |
| 1:27.1 | 11 | for clear instructions, relevant context and a stated format. | clear instructions | `a1` | 0.5 | 1:27.1 | -0.03 | OK | Advice tiles under Goal on 'clear instructions', under Context on 'relevant context', under Success on 'stated format' |
| 1:28.6 | 11 | for clear instructions, relevant context and a stated format. | relevant context | `a2` | 0.5 | 1:28.7 | -0.04 | OK | Advice tiles under Goal on 'clear instructions', under Context on 'relevant context', under Success on 'stated format' |
| 1:30.3 | 11 | for clear instructions, relevant context and a stated format. | stated format | `a3` | 0.5 | 1:30.2 | +0.17 | OK | Advice tiles under Goal on 'clear instructions', under Context on 'relevant context', under Success on 'stated format' |
| 1:35.6 | 12 | Anthropic’s guidance goes further and asks for success criteria, | success criteria | `a4` | 0.6 | 1:35.2 | +0.40 | OK | Second advice tile under Success: 'Success criteria first (Anthropic)' on 'success criteria' |
| 1:38.2 | 13 | and a way to test against them, before we refine any prompt. | test | `ring` | 0.6 | 1:38.0 | +0.12 | OK | The Success column takes a blue outline on 'test' |

## Scene 4: What a vague prompt leaves open

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:46.3 | 1 | A model reading that one sentence meets four gaps, | sentence | `box` | 0.6 | 1:46.0 | +0.29 | OK | Prompt box with the vague prompt appears at the top on 'sentence'; four empty gap tiles and connectors below on 'four gaps' |
| 1:47.2 | 1 | A model reading that one sentence meets four gaps, | four gaps (nudge -0.3 s) | `gaps` | 0.7 | 1:47.0 | +0.24 | OK | Prompt box with the vague prompt appears at the top on 'sentence'; four empty gap tiles and connectors below on 'four gaps' |
| 1:49.0 | 2 | and it fills each one with a guess of its own. | fills | `bot` | 0.5 | 1:48.9 | +0.08 | OK | A small model figure labelled 'Model' beside the box on 'fills'; '?' marks appear in the four tiles on 'guess' |
| 1:50.5 | 2 | and it fills each one with a guess of its own. | guess | `qs` | 0.5 | 1:50.5 | +0.01 | OK | A small model figure labelled 'Model' beside the box on 'fills'; '?' marks appear in the four tiles on 'guess' |
| 1:53.5 | 3 | It has to guess what slow is measured against: | slow (nudge -0.3 s) | `g1` | 0.5 | 1:53.3 | +0.21 | OK | Gap 1 fills: 'Slow against what?' on 'slow' |
| 1:56.0 | 4 | a target, last year, or another insurer. | a target | `o1` | 0.4 | 1:56.1 | -0.06 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 1:56.8 | 4 | a target, last year, or another insurer. | last year | `o2` | 0.4 | 1:57.2 | -0.37 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 1:58.0 | 4 | a target, last year, or another insurer. | another insurer | `o3` | 0.4 | 1:58.3 | -0.25 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 2:01.1 | 5 | It has to guess which files count, and which pages of them, | which files | `g2` | 0.5 | 2:01.0 | +0.10 | OK | Gap 2 fills: 'Which files and pages?' on 'which files' |
| 2:04.4 | 6 | who reads the answer and in what form, | who reads | `g3` | 0.5 | 2:04.4 | -0.06 | OK | Gap 3 fills: 'Who reads it, in what form?' on 'who reads' |
| 2:08.7 | 7 | and what to do when the files say nothing. | say nothing | `g4` | 0.5 | 2:08.6 | +0.17 | OK | Gap 4 fills: 'What if the files say nothing?' on 'say nothing' |
| 2:10.1 | 8 | Researchers at Carnegie Mellon University studied exactly this | researchers | `p2` | 0.4 | 2:10.2 | -0.06 | OK | Phase 1 fades; study card 'Carnegie Mellon University researchers' appears left on 'Carnegie Mellon' |
| 2:11.0 | 8 | Researchers at Carnegie Mellon University studied exactly this | carnegie | `card` | 0.6 | 2:10.9 | +0.10 | OK | Phase 1 fades; study card 'Carnegie Mellon University researchers' appears left on 'Carnegie Mellon' |
| 2:14.8 | 9 | in a preprint posted in May twenty twenty-five | preprint | `pre` | 0.5 | 2:14.8 | -0.06 | OK | Card line 'Preprint, May 2025' on 'preprint' |
| 2:17.9 | 10 | and revised in April twenty twenty-six. | revised | `rev` | 0.5 | 2:17.9 | +0.01 | OK | Card line 'Revised April 2026' on 'revised' |
| 2:23.2 | 11 | Testing several versions of two model families, | two model families | `fam` | 0.5 | 2:23.1 | +0.06 | OK | Card line 'Versions of two model families' on 'two model families' |
| 2:26.8 | 12 | they found that prompts which left requirements unstated | requirements | `chart` | 0.6 | 2:26.7 | +0.18 | OK | Chart frame with axis label 'Relative chance a result got worse' appears right; row 'Stated' with its bar on 'requirements' |
| 2:26.8 | 12 | they found that prompts which left requirements unstated | requirements | `bar1` | 0.8 | 2:26.7 | +0.18 | OK | Chart frame with axis label 'Relative chance a result got worse' appears right; row 'Stated' with its bar on 'requirements' |
| 2:29.0 | 13 | were about twice as likely to get worse | twice | `bar2` | 1 | 2:28.8 | +0.15 | OK | Row 'Left unstated' bar grows to twice the length on 'twice'; label 'About twice as likely' |
| 2:29.0 | 13 | were about twice as likely to get worse | twice | `lab2` | 0.5 | 2:28.8 | +0.15 | OK | Row 'Left unstated' bar grows to twice the length on 'twice'; label 'About twice as likely' |
| 2:33.3 | 14 | when the model or the prompt changed. | changed | `chg` | 0.5 | 2:32.9 | +0.31 | OK | Caption under the bars 'after a model or prompt change' on 'changed' |
| 2:35.0 | 15 | Simply listing every requirement did not reliably fix it. | listing | `fix` | 0.5 | 2:35.0 | +0.02 | OK | Caution badge and 'Listing every requirement did not reliably fix it.' on 'listing' |
| 2:39.8 | 16 | A separate preprint on text classification, first posted | a separate | `p3` | 0.4 | 2:39.9 | -0.06 | OK | Phase 2 fades; a second study card 'Text classification preprint' appears on 'text classification' |
| 2:41.4 | 16 | A separate preprint on text classification, first posted | text classification | `card2` | 0.6 | 2:41.4 | -0.03 | OK | Phase 2 fades; a second study card 'Text classification preprint' appears on 'text classification' |
| 2:44.1 | 17 | in February twenty twenty-six, found that results varied more | february | `feb` | 0.5 | 2:44.1 | -0.06 | OK | Card line 'February 2026'; a scatter of dots widens on 'varied more' |
| 2:47.3 | 17 | in February twenty twenty-six, found that results varied more | varied more | `spread` | 1 | 2:47.1 | +0.28 | OK | Card line 'February 2026'; a scatter of dots widens on 'varied more' |
| 2:50.4 | 18 | when prompts left the task underspecified. | underspecified | `under` | 0.5 | 2:50.3 | +0.09 | OK | Label 'Underspecified prompts: wider spread' on 'underspecified' |
| 2:55.6 | 19 | For the insurer, a prompt that works today can drift tomorrow, | drift | `drift` | 0.6 | 2:55.4 | +0.17 | OK | Tile 'A prompt that works today can drift tomorrow.' on 'drift' |
| 2:59.9 | 20 | so we choose which requirements to state, and then we test. | test (nudge -0.4 s) | `tst` | 0.5 | 2:59.7 | +0.20 | OK | Green tick beside 'State, then test.' on 'test' |

## Scene 5: Context that earns its place

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:03.0 | 1 | Context is where most of the writing lives, | context | `cells` | 0.7 | 3:03.1 | -0.11 | OK | Four empty cell frames fade in on 'context' |
| 3:06.5 | 2 | and each piece is there because something goes wrong without it. | each piece | `label` | 0.6 | 3:06.8 | -0.27 | OK | The frames hold; a faint 'Context' label sits above the grid on 'each piece' |
| 3:12.4 | 3 | We say who the answer is for, because a note for the regulator | who the answer | `c1` | 0.5 | 3:12.5 | -0.12 | OK | Cell 1 fills: head 'Audience' on 'who the answer is for' |
| 3:15.2 | 3 | We say who the answer is for, because a note for the regulator | regulator | `r1` | 0.5 | 3:15.2 | +0.10 | OK | Cell 1 fills: head 'Audience' on 'who the answer is for' |
| 3:16.9 | 4 | and a note for a claims handler are different pieces of writing. | claims handler | `r2` | 0.5 | 3:17.1 | -0.15 | OK | Two small reader chips 'Regulator' and 'Claims handler' appear in cell 1 on 'regulator' and 'claims handler' |
| 3:21.3 | 5 | We supply the facts we have verified and the pages it may use, | facts | `c2` | 0.5 | 3:21.2 | +0.12 | OK | Cell 2 fills: head 'Facts and material' on 'facts' |
| 3:26.1 | 6 | so it works from the client’s own pages. | client's own pages | `pages` | 0.6 | 3:25.8 | +0.37 | OK | Two page icons appear in cell 2 on 'client's own pages' |
| 3:28.5 | 7 | We state constraints, such as using only the supplied text | constraints | `c3` | 0.5 | 3:28.4 | +0.09 | OK | Cell 3 fills: head 'Constraints' on 'constraints' |
| 3:34.3 | 8 | and keeping the answer to a stated length. | stated length | `bar` | 0.8 | 3:34.0 | +0.32 | OK | A length bar with an end stop appears in cell 3 on 'stated length' |
| 3:36.1 | 9 | And we give the model an out, a sentence telling it | an out (nudge -1.0 s) | `c4` | 0.5 | 3:36.0 | +0.11 | OK | Cell 4 fills: head 'An out' on 'an out' |
| 3:39.8 | 10 | to answer not found when the pages do not say. | not found | `nf` | 0.5 | 3:40.0 | -0.21 | OK | Chip 'not found' appears in cell 4 on 'not found' |
| 3:43.6 | 11 | Microsoft’s prompt engineering guide recommends that out | microsoft's | `src` | 0.6 | 3:43.6 | -0.06 | OK | Source caption fades in at the bottom on 'Microsoft' |
| 3:49.6 | 12 | as a way to help a model avoid false answers. | false answers | `ring` | 0.6 | 3:49.3 | +0.30 | OK | Cell 4 takes a blue outline on 'false answers' |
| 3:52.8 | 13 | It reduces them and guarantees nothing, | guarantees nothing | `warn` | 0.5 | 3:52.8 | -0.01 | OK | Caution badge and 'Reduces false answers; guarantees nothing.' under the grid on 'guarantees nothing' |
| 3:57.0 | 14 | which is why every answer still gets checked. | checked | `ok` | 0.5 | 3:56.6 | +0.31 | OK | Green tick beside 'Every answer is checked.' on 'checked' |

## Scene 6: Two kinds of criteria

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:59.9 | 1 | Success is the part of a prompt that is easiest to leave out, | success | `left` | 0.6 | 3:60.0 | -0.10 | OK | Left panel frame appears with head 'Success criteria in the prompt' on 'success' |
| 4:06.7 | 2 | and it is the part that makes a prompt testable. | testable | `tick` | 0.5 | 4:06.3 | +0.40 | OK | A small test tick appears beside the head on 'testable' |
| 4:11.2 | 3 | A success criterion in a prompt tells the model what to aim for: | aim for (nudge -0.3 s) | `aim` | 0.5 | 4:11.0 | +0.17 | OK | Target mark appears in the left panel on 'aim for' |
| 4:12.6 | 4 | the form, the length, what each statement must rest on, | form | `f1` | 0.4 | 4:12.5 | +0.08 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:13.4 | 4 | the form, the length, what each statement must rest on, | length | `f2` | 0.4 | 4:13.4 | +0.02 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:15.9 | 4 | the form, the length, what each statement must rest on, | rest on (nudge -0.3 s) | `f3` | 0.4 | 4:15.7 | +0.20 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:18.7 | 5 | and what to do with the unknown. | unknown | `f4` | 0.4 | 4:18.3 | +0.35 | OK | Chip 'The unknown' on 'unknown' |
| 4:19.8 | 6 | For the insurer, one criterion might be | for the insurer | `ill` | 0.5 | 4:19.9 | -0.06 | OK | Grey pill 'Illustrative, for the insurer' on 'for the insurer' |
| 4:25.9 | 7 | that every statement about the claims process cites the supplied text, | cites | `s1` | 0.6 | 4:25.6 | +0.38 | OK | Sentence 'Every statement cites the supplied text.' on 'cites' |
| 4:29.2 | 8 | and that anything the text does not support | does not support | `s2` | 0.6 | 4:29.2 | -0.02 | OK | Sentence 'Anything unsupported is listed apart as unknown.' begins on 'does not support' |
| 4:32.1 | 9 | goes on a separate list, marked unknown. | marked unknown | `s2b` | 0.5 | 4:32.1 | -0.01 | OK | A small 'Unknown' list tag appears beside the sentence on 'marked unknown' |
| 4:33.9 | 10 | Acceptance criteria are a separate instrument. | acceptance criteria | `right` | 0.6 | 4:34.0 | -0.06 | OK | Right panel frame appears with head 'Acceptance criteria' on 'acceptance criteria' |
| 4:37.6 | 11 | People set them, usually with the client, | people | `people` | 0.6 | 4:37.7 | -0.06 | OK | Two person figures 'People and the client' on 'people' |
| 4:42.8 | 12 | they decide whether an answer passes, | passes | `pass` | 0.6 | 4:42.4 | +0.33 | OK | Sentence 'They decide whether an answer passes.' with a pass tick on 'passes' |
| 4:44.7 | 13 | and they can carry numbers the client has agreed to. | numbers | `nums` | 0.6 | 4:44.5 | +0.14 | OK | Sentence 'They can carry numbers agreed with the client.' on 'numbers' |
| 4:49.1 | 14 | So the prompt’s criteria steer the model, | steer | `steer` | 0.6 | 4:48.9 | +0.19 | OK | Bottom of left panel: 'Steers the model' band on 'steer' |
| 4:53.1 | 15 | and acceptance criteria let us judge what it returns. | judge | `judge` | 0.6 | 4:53.1 | +0.03 | OK | Bottom of right panel: 'Judges what it returns' band on 'judge' |

## Scene 7: The insurer’s prompt, rewritten

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:00.5 | 1 | With those pieces in hand, we can rewrite the insurer’s prompt | insurer's prompt | `left` | 0.6 | 5:00.4 | +0.10 | OK | Left card 'As typed' with the vague prompt appears on 'insurer's prompt' |
| 5:01.9 | 2 | and compare it with the one we started from. | compare | `right` | 0.6 | 5:02.0 | -0.06 | OK | Right card frame 'Rewritten with GCS' appears on 'compare' |
| 5:05.9 | 3 | The rewrite is illustrative, and it holds no facts about the insurer. | illustrative | `ill` | 0.5 | 5:06.2 | -0.31 | OK | Grey pill 'Illustrative' on the right card header on 'illustrative' |
| 5:11.1 | 4 | The goal comes first: list the stages a claim passes through, | goal | `goalH` | 0.5 | 5:11.1 | +0.05 | OK | Goal block: head pill 'Goal' on 'goal'; first line on 'list the stages' |
| 5:12.5 | 4 | The goal comes first: list the stages a claim passes through, | list the stages | `goal1` | 0.6 | 5:12.9 | -0.40 | OK | Goal block: head pill 'Goal' on 'goal'; first line on 'list the stages' |
| 5:16.3 | 5 | as the attached files describe them, | attached files | `goal1b` | 0.5 | 5:16.3 | -0.00 | OK | Goal line 1 completes on 'attached files' |
| 5:20.6 | 6 | and say where the files themselves report delay. | report delay | `goal2` | 0.6 | 5:20.2 | +0.37 | OK | Goal line 2 on 'report delay' |
| 5:22.2 | 7 | The context follows: the answer is for the chief operating officer | context | `ctxH` | 0.5 | 5:22.2 | +0.02 | OK | Context block: head pill on 'context'; line 1 on 'chief operating officer' |
| 5:24.7 | 7 | The context follows: the answer is for the chief operating officer | chief operating | `ctx1` | 0.6 | 5:24.7 | -0.03 | OK | Context block: head pill on 'context'; line 1 on 'chief operating officer' |
| 5:29.4 | 8 | early in the engagement, the model may use only the pages we attach, | only the pages | `ctx2` | 0.6 | 5:29.1 | +0.30 | OK | Context line 2 on 'only the pages' |
| 5:32.5 | 9 | and it answers not found when they do not say. | not found | `nf` | 0.5 | 5:32.3 | +0.20 | OK | 'not found' in the Context block lights on 'not found' |
| 5:35.4 | 10 | The success criteria close it: every statement cites its page, | success criteria | `sucH` | 0.5 | 5:35.3 | +0.08 | OK | Success block: head pill on 'success criteria'; line 1 on 'cites its page' |
| 5:38.9 | 10 | The success criteria close it: every statement cites its page, | cites its page | `suc1` | 0.6 | 5:38.6 | +0.33 | OK | Success block: head pill on 'success criteria'; line 1 on 'cites its page' |
| 5:46.2 | 12 | and the answer fits on one page. | one page | `suc2` | 0.6 | 5:45.8 | +0.37 | OK | 'One page' lights on 'one page' |
| 5:46.2 | 12 | and the answer fits on one page. | one page | `one` | 0.5 | 5:45.8 | +0.37 | OK | 'One page' lights on 'one page' |
| 5:51.0 | 13 | The rewrite asks a smaller question than the original, | original | `small` | 0.6 | 5:50.7 | +0.29 | OK | Left card note 'Asks why, with nothing to check against.' on 'original' |
| 5:56.2 | 14 | and that is deliberate, because it is a question we can check. | check | `check` | 0.5 | 5:55.8 | +0.38 | OK | Green tick and 'A question we can check' on the right header on 'check' |
| 5:57.3 | 15 | Each part also has a home in discovery, the interviews and reading | each part | `p2` | 0.4 | 5:57.3 | -0.06 | OK | Left card fades; card 'What discovery supplies' appears in its place on 'discovery' |
| 5:59.1 | 15 | Each part also has a home in discovery, the interviews and reading | discovery | `disc` | 0.6 | 5:59.2 | -0.05 | OK | Left card fades; card 'What discovery supplies' appears in its place on 'discovery' |
| 6:02.2 | 16 | we do before we build anything. | before we build | `sub` | 0.5 | 6:02.5 | -0.36 | OK | Card subhead 'Interviews and reading, before building' on 'before anything' |
| 6:06.9 | 17 | What slow means to the sponsor sharpens the goal. | sharpens the goal | `r1` | 0.6 | 6:06.7 | +0.12 | OK | Row 1 'Still needed: [what slow means to the sponsor]' and an arrow into the Goal block on 'sharpens the goal' |
| 6:11.3 | 18 | The files the client agrees to share become the context. | become the context | `r2` | 0.6 | 6:11.2 | +0.07 | OK | Row 2 '[the claim files the client will share]' and an arrow into the Context block on 'become the context' |
| 6:15.8 | 19 | How the sponsor wants findings presented shapes success. | shapes success (nudge -0.2 s) | `r3` | 0.6 | 6:15.5 | +0.24 | OK | Row 3 '[how the sponsor wants findings shown]' and an arrow into the Success block on 'shapes success' |
| 6:20.0 | 20 | Until discovery supplies them, they sit in the prompt | sit in the prompt | `chips` | 0.6 | 6:20.2 | -0.19 | OK | Bracketed placeholder chips appear inside each block on 'sit in the prompt' |
| 6:21.4 | 21 | as marked placeholders, and the prompt tells the model | marked placeholders | `marked` | 0.5 | 6:21.6 | -0.12 | OK | Bracketed chips take a dashed outline on 'marked placeholders' |
| 6:25.1 | 22 | to leave them alone. | leave them alone | `alone` | 0.6 | 6:25.2 | -0.06 | OK | The three placeholder chips pulse once on 'leave them alone'; the finished comparison holds |

## Scene 8: Reading an answer against the need

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:28.9 | 1 | A fluent, well-formed answer can still miss the point, | fluent | `card` | 0.6 | 6:29.1 | -0.17 | OK | An answer card 'An answer comes back' with grey prose lines appears left on 'fluent' |
| 6:34.7 | 2 | so we read what comes back the way the client would. | the client | `head` | 0.6 | 6:34.7 | +0.03 | OK | Heading 'Three questions for every answer' appears right on 'the client' |
| 6:36.7 | 3 | We ask three things of it. | three things | `nums` | 0.5 | 6:36.7 | -0.00 | OK | Three number chips appear down the right on 'three things' |
| 6:40.8 | 4 | First, whether it answers the question we agreed, | question we agreed | `q1` | 0.5 | 6:40.7 | +0.13 | OK | Check 1 'Does it answer the question we agreed?' on 'question we agreed' |
| 6:43.6 | 5 | at the level the sponsor needs. | sponsor | `q1s` | 0.5 | 6:43.2 | +0.40 | OK | Check 1 subline 'At the level the sponsor needs.' on 'sponsor' |
| 6:46.5 | 6 | Second, whether every statement rests on the attached pages. | every statement | `q2` | 0.5 | 6:46.9 | -0.38 | OK | Check 2 'Does every statement rest on the pages?' on 'every statement' |
| 6:51.9 | 7 | Third, whether it separates what the files state | separates | `q3` | 0.5 | 6:52.0 | -0.19 | OK | Check 3 'Does it separate stated from inferred?' on 'separates' |
| 6:55.1 | 8 | from what the model inferred. | inferred | `q3s` | 0.5 | 6:55.0 | +0.17 | OK | Check 3 subline on 'inferred' |
| 6:57.1 | 9 | Suppose, for illustration only, that the answer lists | illustration | `hyp` | 0.6 | 6:57.4 | -0.28 | OK | Answer card 'Hypothetical answer' appears left with grey pill 'Illustrative' on 'illustration' |
| 6:59.8 | 10 | four causes of delay, each in confident prose, | four causes | `rows` | 0.5 | 6:59.9 | -0.06 | OK | Four cause rows fill the card one after another on 'four causes' |
| 7:06.4 | 11 | and the attached pages contain no timing data at all. | no timing data | `pages` | 0.6 | 7:06.2 | +0.19 | OK | Page icon 'Attached pages: no timing data' under the card on 'no timing data' |
| 7:09.8 | 12 | It also answers a bigger question than the one we asked, | bigger question | `w1` | 0.5 | 7:09.8 | +0.01 | OK | Caution badge on check 1 on 'bigger question' |
| 7:14.8 | 13 | naming causes where we asked for stages. | stages (nudge -0.3 s) | `n1` | 0.5 | 7:14.6 | +0.22 | OK | Note under check 1 'Causes, where we asked for stages.' on 'stages' |
| 7:18.8 | 14 | That answer is well written, and it fails our criteria, | fails | `fail` | 0.5 | 7:18.7 | +0.13 | OK | Stop badges on checks 2 and 3 on 'fails' |
| 7:21.6 | 15 | since the model inferred the causes and nothing marks them as such. | inferred | `inf` | 0.6 | 7:21.5 | +0.05 | OK | Card rows get the grey tag 'Inferred, unmarked' on 'inferred' |
| 7:28.2 | 16 | Reading against the success criteria finds the failure in seconds, | finds the failure | `verdict` | 0.6 | 7:27.9 | +0.25 | OK | Verdict tile 'Well written, and it fails our success criteria.' on 'finds the failure' |
| 7:31.5 | 17 | and reading for fluency would have passed it. | fluency | `fluent` | 0.6 | 7:31.2 | +0.28 | OK | Grey note 'Read for fluency alone, it would pass.' beside the verdict on 'fluency' |

## Scene 9: Where the prompt sits in a model call

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:38.3 | 1 | On Microsoft’s own platform, Microsoft Foundry, a prompt like this one | foundry | `mf` | 0.6 | 7:38.6 | -0.30 | OK | Pill 'Microsoft Foundry' appears top left on 'Microsoft Foundry' |
| 7:42.0 | 2 | travels inside a model call, | model call | `call` | 0.6 | 7:41.9 | +0.13 | OK | Call card frame 'Model call' appears right on 'model call' |
| 7:45.1 | 3 | and some pages still use its old name, Azure AI Foundry. | old name (nudge -0.6 s) | `old` | 0.6 | 7:45.0 | +0.10 | OK | Grey note 'Formerly Azure AI Studio and Azure AI Foundry' under the pill on 'old name' |
| 7:49.6 | 4 | The call names a deployment, | deployment | `slot1` | 0.5 | 7:49.4 | +0.23 | OK | Slot 1 'Deployment' appears in the call card on 'deployment' |
| 7:53.4 | 5 | which is a model made available inside a Foundry project, | foundry project | `proj` | 0.7 | 7:53.0 | +0.39 | OK | Project frame with a model figure and 'Deployment' label appears left; arrow from slot 1 to it on 'Foundry project' |
| 7:57.5 | 6 | and it carries standing instructions and the user’s input | user's input | `slot3` | 0.5 | 7:57.2 | +0.34 | OK | Slot 2 'Instructions' on 'standing instructions'; slot 3 'Input' on 'user's input' |
| 7:55.7 | 6 | and it carries standing instructions and the user’s input | standing instructions | `slot2` | 0.5 | 7:55.5 | +0.13 | OK | Slot 2 'Instructions' on 'standing instructions'; slot 3 'Input' on 'user's input' |
| 7:58.6 | 7 | as separate parts. | separate | `div` | 0.6 | 7:58.6 | -0.06 | OK | A divider line draws between slots 2 and 3 on 'separate' |
| 8:01.9 | 8 | The Foundry portal has a playground where we can try a prompt by hand, | playground | `play` | 0.5 | 8:01.7 | +0.17 | OK | Chip 'Playground in the portal' under the project frame on 'playground' |
| 8:06.2 | 9 | and we can make the same call from code | code | `py` | 0.5 | 8:06.2 | +0.00 | OK | Chip 'Python library for projects' on 'code' |
| 8:08.3 | 10 | with Microsoft’s Python library for projects. | library | `link` | 0.6 | 8:08.1 | +0.14 | OK | Both chips hold; dotted links from them to the call card on 'library' |
| 8:13.0 | 11 | So the rewritten prompt now has somewhere to go. | somewhere to go | `dash` | 0.6 | 8:13.3 | -0.28 | OK | The two empty slots take a dashed blue outline on 'somewhere to go' |
| 8:15.2 | 12 | The goal, the rules from the context and the success criteria | goal | `pg` | 0.5 | 8:15.2 | +0.02 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:15.9 | 12 | The goal, the rules from the context and the success criteria | rules | `pc` | 0.5 | 8:16.0 | -0.13 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:18.1 | 12 | The goal, the rules from the context and the success criteria | success criteria | `ps` | 0.5 | 8:17.9 | +0.18 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:22.3 | 13 | are standing guidance, so they travel as the instructions, | instructions | `std` | 0.5 | 8:22.0 | +0.24 | OK | Slot 2 label gains 'standing guidance' on 'instructions' |
| 8:23.6 | 14 | a developer or system message. | developer | `dev` | 0.5 | 8:23.9 | -0.30 | OK | Slot 2 subtitle 'Developer or system message' on 'developer' |
| 8:30.6 | 15 | The question and the attached pages travel as the user’s input. | user's input | `um` | 0.5 | 8:30.3 | +0.26 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:27.1 | 15 | The question and the attached pages travel as the user’s input. | question | `pq` | 0.5 | 8:27.0 | +0.06 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:28.2 | 15 | The question and the attached pages travel as the user’s input. | attached pages (nudge -0.2 s) | `pa` | 0.5 | 8:28.0 | +0.21 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:35.4 | 16 | OpenAI’s guidance gives developer messages priority | priority | `prio` | 0.5 | 8:35.1 | +0.24 | OK | Chip 'Priority' appears on slot 2 on 'priority' |
| 8:39.5 | 17 | over user messages, which is why our criteria belong there. | belong there | `belong` | 0.6 | 8:39.3 | +0.18 | OK | Slot 2 takes a navy outline on 'belong there'; the finished call holds |
