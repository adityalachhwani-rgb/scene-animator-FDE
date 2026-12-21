# Narration-to-animation synchronization matrix: Segment 5

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment5_video.html`. Total runtime 8:30.3. Anchors checked: 165. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 15.5 | 12.336 | 4 | OK |  |
| 2 | s02 | 17.6 | 14.184 | 4 | OK |  |
| 3 | s03 | 68.0 | 59.496 | 16 | OK |  |
| 4 | s04 | 66.8 | 58.896 | 18 | OK |  |
| 5 | s05 | 59.5 | 52.2 | 15 | OK |  |
| 6 | s06 | 57.5 | 50.472 | 15 | OK |  |
| 7 | s07 | 91.6 | 81.072 | 23 | OK |  |
| 8 | s08 | 66.9 | 58.464 | 17 | OK |  |
| 9 | s09 | 67.1 | 59.808 | 17 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 1:33.6 | 3 | `a4` | success criteria | +0.40 |
| 3:55.0 | 6 | `tick` | testable | +0.40 |
| 6:31.9 | 8 | `q1s` | sponsor | +0.40 |
| 7:41.7 | 9 | `proj` | foundry project | +0.39 |
| 6:34.7 | 8 | `q2` | every statement | -0.38 |
| 0:57.8 | 3 | `facts` | verified | +0.38 |
| 4:14.2 | 6 | `s1` | cites | +0.38 |
| 5:23.1 | 7 | `c1` | reader | +0.37 |
| 5:42.9 | 7 | `s2` | marked unknown | +0.36 |
| 5:15.1 | 7 | `g3` | report delay | +0.36 |

## Scene 1: Writing a Prompt That Says What Success Is

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:02.0 | 1 | On this project, we design that prompt, | we design | `des` | 0.6 | 0:02.1 | -0.03 | OK | Designer figure 'We design the prompt.' appears left on 'we design'; prompt box with the vague prompt and an arrow from the designer on 'prompt' |
| 0:03.3 | 1 | On this project, we design that prompt, | prompt | `box` | 0.6 | 0:02.9 | +0.33 | OK | Designer figure 'We design the prompt.' appears left on 'we design'; prompt box with the vague prompt and an arrow from the designer on 'prompt' |
| 0:03.3 | 1 | On this project, we design that prompt, | prompt | `darr` | 0.8 | 0:02.9 | +0.33 | OK | Designer figure 'We design the prompt.' appears left on 'we design'; prompt box with the vague prompt and an arrow from the designer on 'prompt' |
| 0:05.0 | 2 | working from what discovery finds in the interviews | discovery | `disc` | 0.6 | 0:05.0 | +0.00 | OK | Pill 'Discovery' appears under the designer with an arrow up into the designer on 'discovery'; chip 'Interviews' on 'interviews' |
| 0:06.2 | 2 | working from what discovery finds in the interviews | interviews | `ch1` | 0.5 | 0:06.2 | +0.00 | OK | Pill 'Discovery' appears under the designer with an arrow up into the designer on 'discovery'; chip 'Interviews' on 'interviews' |
| 0:07.1 | 3 | and reading we do before we build. | reading | `ch2` | 0.5 | 0:07.2 | -0.10 | OK | Chip 'Reading' appears beside 'Interviews' on 'reading' |
| 0:12.3 | 4 | First, though, it’s worth seeing what a model would have to guess. | model | `bot` | 0.6 | 0:12.2 | +0.02 | OK | Model figure appears right on 'model' with an arrow from the prompt; a '?' over the arrow and 'What must it guess?' on 'guess' |
| 0:12.3 | 4 | First, though, it’s worth seeing what a model would have to guess. | model | `arrow` | 0.8 | 0:12.2 | +0.02 | OK | Model figure appears right on 'model' with an arrow from the prompt; a '?' over the arrow and 'What must it guess?' on 'guess' |
| 0:13.2 | 4 | First, though, it’s worth seeing what a model would have to guess. | guess (nudge -0.3 s) | `q` | 0.6 | 0:13.1 | +0.17 | OK | Model figure appears right on 'model' with an arrow from the prompt; a '?' over the arrow and 'What must it guess?' on 'guess' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:16.6 | 1 | We’ll define the three headings and who decides them, | define | `intro` | 0.6 | 0:16.5 | +0.09 | OK | Intro 'In this segment we will:' and four number chips on 'define'; item 1 on 'three headings' |
| 0:16.6 | 1 | We’ll define the three headings and who decides them, | define | `chips` | 0.5 | 0:16.5 | +0.09 | OK | Intro 'In this segment we will:' and four number chips on 'define'; item 1 on 'three headings' |
| 0:17.3 | 1 | We’ll define the three headings and who decides them, | three headings | `i1` | 0.6 | 0:17.1 | +0.28 | OK | Intro 'In this segment we will:' and four number chips on 'define'; item 1 on 'three headings' |
| 0:21.3 | 2 | then see what a model guesses without them. | guesses | `i2` | 0.6 | 0:21.2 | +0.09 | OK | Item 2 appears beside chip 2 on 'guesses' |
| 0:24.1 | 3 | After that we write each one for the insurer, compare the two prompts, | write | `i3` | 0.6 | 0:23.9 | +0.18 | OK | Item 3 appears beside chip 3 on 'write' |
| 0:28.1 | 4 | judge an answer, and place the prompt in a model call. | judge | `i4` | 0.6 | 0:28.1 | -0.06 | OK | Item 4 appears beside chip 4 on 'judge'; a connector draws down through the chips on 'model call' |
| 0:30.8 | 4 | judge an answer, and place the prompt in a model call. | model call | `spine` | 1 | 0:30.5 | +0.26 | OK | Item 4 appears beside chip 4 on 'judge'; a connector draws down through the chips on 'model call' |

## Scene 3: Goal, Context and Success

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:36.4 | 1 | Goal, Context and Success is the pattern we use to write a prompt, | pattern (nudge +0.3 s) | `cards` | 0.7 | 0:36.6 | -0.15 | OK | Three empty column frames fade in on 'pattern' |
| 0:39.7 | 2 | and we call it GCS for short. | gcs (nudge -0.3 s) | `gcs` | 0.5 | 0:39.5 | +0.22 | OK | The three initials G, C, S light in turn at the column tops on 'GCS' |
| 0:42.1 | 3 | The goal states the result we want, in a sentence the sponsor, | goal | `goalH` | 0.5 | 0:42.1 | -0.01 | OK | Column 1 fills: head 'Goal' on 'goal', body on 'result' |
| 0:43.2 | 3 | The goal states the result we want, in a sentence the sponsor, | result | `goalB` | 0.6 | 0:42.9 | +0.30 | OK | Column 1 fills: head 'Goal' on 'goal', body on 'result' |
| 0:47.2 | 4 | the person who asked for the work, would recognise as their own. | asked for the work | `sponsor` | 0.6 | 0:47.2 | +0.04 | OK | A small 'Sponsor' chip appears under the Goal body on 'asked for the work' |
| 0:51.2 | 5 | The context gives the model what it can’t know alone: | context | `ctxH` | 0.5 | 0:51.2 | +0.01 | OK | Column 2 fills: head 'Context' on 'context', body on 'know alone' |
| 0:54.0 | 5 | The context gives the model what it can’t know alone: | know alone | `ctxB` | 0.6 | 0:53.6 | +0.33 | OK | Column 2 fills: head 'Context' on 'context', body on 'know alone' |
| 0:55.1 | 6 | who the answer is for, the facts we’ve verified, | who the answer | `reader` | 0.5 | 0:55.2 | -0.06 | OK | Chips under the Context body: Reader on 'who', Facts on 'verified' |
| 0:57.8 | 6 | who the answer is for, the facts we’ve verified, | verified | `facts` | 0.5 | 0:57.4 | +0.38 | OK | Chips under the Context body: Reader on 'who', Facts on 'verified' |
| 0:59.2 | 7 | and the material it may use. | material | `material` | 0.5 | 0:59.0 | +0.21 | OK | Chip 'Material' on 'material' |
| 1:01.2 | 8 | Success says what a good answer looks like, in terms we can check. | success | `sucH` | 0.5 | 1:01.3 | -0.06 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:02.3 | 8 | Success says what a good answer looks like, in terms we can check. | good answer | `sucB` | 0.6 | 1:02.3 | -0.02 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:04.5 | 8 | Success says what a good answer looks like, in terms we can check. | check (nudge -0.2 s) | `tick` | 0.5 | 1:04.3 | +0.20 | OK | Column 3 fills: head 'Success' on 'success'; green tick on 'check' |
| 1:08.7 | 9 | All three are decisions, made by whoever designs the prompt. | designs the prompt | `des` | 0.6 | 1:08.8 | -0.04 | OK | Band under the columns: designer figure and 'The person designing the prompt decides all three.' on 'designs the prompt' |
| 1:12.0 | 10 | On this project that’s us, working from discovery, | that's us | `us` | 0.6 | 1:11.8 | +0.17 | OK | Pill 'That is us, from discovery.' in the band on 'us' |
| 1:16.6 | 11 | and the model doesn’t choose any of them. | choose | `no` | 0.6 | 1:16.6 | +0.07 | OK | 'The model does not choose them.' with a stop badge in the band on 'choose' |
| 1:18.7 | 12 | Vendor guidance points the same way. | vendor guidance | `advice` | 0.6 | 1:18.7 | -0.06 | OK | Row label 'What vendor prompting guides ask for' appears on 'vendor guidance' |
| 1:22.1 | 13 | OpenAI’s and Google’s prompting guides ask for clear instructions, | openai's | `oa` | 0.5 | 1:22.2 | -0.06 | OK | Publisher pills OpenAI and Google on their words; advice tile under Goal 'Clear instructions.' on 'clear instructions' |
| 1:23.0 | 13 | OpenAI’s and Google’s prompting guides ask for clear instructions, | google's | `gg` | 0.5 | 1:23.3 | -0.35 | OK | Publisher pills OpenAI and Google on their words; advice tile under Goal 'Clear instructions.' on 'clear instructions' |
| 1:25.5 | 13 | OpenAI’s and Google’s prompting guides ask for clear instructions, | clear instructions | `a1` | 0.5 | 1:25.6 | -0.12 | OK | Publisher pills OpenAI and Google on their words; advice tile under Goal 'Clear instructions.' on 'clear instructions' |
| 1:27.3 | 14 | relevant context and a stated format. | relevant context | `a2` | 0.5 | 1:27.4 | -0.06 | OK | Advice tiles under Context on 'relevant context' and under Success on 'stated format' |
| 1:29.0 | 14 | relevant context and a stated format. | stated format | `a3` | 0.5 | 1:28.9 | +0.15 | OK | Advice tiles under Context on 'relevant context' and under Success on 'stated format' |
| 1:30.8 | 15 | Anthropic’s goes further and asks for success criteria, | anthropic's | `an` | 0.5 | 1:30.8 | -0.06 | OK | Publisher pill Anthropic on 'Anthropic'; second line of the Success tile 'Plus criteria and a test (Anthropic).' on 'success criteria' |
| 1:33.6 | 15 | Anthropic’s goes further and asks for success criteria, | success criteria | `a4` | 0.6 | 1:33.2 | +0.40 | OK | Publisher pill Anthropic on 'Anthropic'; second line of the Success tile 'Plus criteria and a test (Anthropic).' on 'success criteria' |
| 1:36.2 | 16 | and a way to test them, before anyone refines a prompt. | test | `ring` | 0.6 | 1:36.0 | +0.23 | OK | The Success column takes a blue outline on 'test' |

## Scene 4: What a vague prompt leaves open

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:43.4 | 1 | Leave those three decisions open, | decisions | `box` | 0.6 | 1:43.2 | +0.26 | OK | Prompt box with the vague prompt appears at the top on 'decisions' |
| 1:45.6 | 2 | and a model reading that one sentence meets four gaps, | model | `bot` | 0.5 | 1:45.4 | +0.16 | OK | Model figure beside the box on 'model'; four empty gap tiles and connectors below on 'four gaps' |
| 1:48.1 | 2 | and a model reading that one sentence meets four gaps, | four gaps (nudge -0.3 s) | `gaps` | 0.7 | 1:47.9 | +0.18 | OK | Model figure beside the box on 'model'; four empty gap tiles and connectors below on 'four gaps' |
| 1:50.9 | 3 | filling each one with a guess of its own. | guess | `qs` | 0.5 | 1:50.9 | +0.01 | OK | '?' marks appear in the four tiles on 'guess' |
| 1:53.7 | 4 | It has to guess what slow is measured against: | slow (nudge -0.3 s) | `g1` | 0.5 | 1:53.6 | +0.10 | OK | Gap 1 fills: 'Slow against what?' on 'slow' |
| 1:56.2 | 5 | a target, last year, or another insurer. | a target | `o1` | 0.4 | 1:56.2 | -0.06 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 1:57.0 | 5 | a target, last year, or another insurer. | last year | `o2` | 0.4 | 1:57.3 | -0.34 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 1:58.2 | 5 | a target, last year, or another insurer. | another insurer | `o3` | 0.4 | 1:58.5 | -0.27 | OK | Three grey options appear under gap 1 on 'a target', 'last year', 'another insurer' |
| 2:01.3 | 6 | It has to guess which files count, and which pages of them, | which files | `g2` | 0.5 | 2:01.2 | +0.13 | OK | Gap 2 fills: 'Which files and pages?' on 'which files' |
| 2:04.7 | 7 | who reads the answer and in what form, | who reads | `g3` | 0.5 | 2:04.7 | -0.06 | OK | Gap 3 fills: 'Who reads it, in what form?' on 'who reads' |
| 2:09.2 | 8 | and what to do when the files say nothing. | say nothing | `g4` | 0.5 | 2:09.0 | +0.20 | OK | Gap 4 fills: 'What if the files say nothing?' on 'say nothing' |
| 2:10.6 | 9 | Guesses like these don’t hold still. | guesses | `p2` | 0.4 | 2:10.7 | -0.06 | OK | The gaps fade out on 'guesses' |
| 2:14.2 | 10 | Researchers at Carnegie Mellon University | carnegie | `card` | 0.6 | 2:14.2 | +0.02 | OK | Study card 'Carnegie Mellon University' appears left on 'Carnegie Mellon' |
| 2:18.4 | 11 | tested this on versions of two model families, | two model families | `fam` | 0.5 | 2:18.3 | +0.03 | OK | Card lines 'Versions of two model families, GPT-4o and Llama 3' on 'two model families' |
| 2:20.7 | 12 | in a preprint revised in April twenty twenty-six. | preprint | `pre` | 0.5 | 2:20.6 | +0.06 | OK | Card line 'Preprint, revised April 2026' on 'preprint' |
| 2:26.0 | 13 | Prompts that left requirements unstated | requirements | `chart` | 0.6 | 2:25.9 | +0.07 | OK | Chart 'Relative chance a result got worse' appears right with the 'Requirement stated' bar on 'requirements' |
| 2:26.0 | 13 | Prompts that left requirements unstated | requirements | `bar1` | 0.8 | 2:25.9 | +0.07 | OK | Chart 'Relative chance a result got worse' appears right with the 'Requirement stated' bar on 'requirements' |
| 2:28.4 | 14 | were about twice as likely to get worse | twice | `bar2` | 1 | 2:28.3 | +0.13 | OK | Bar 'Requirement left unstated' grows to twice the length on 'twice'; label 'About twice as likely' |
| 2:28.4 | 14 | were about twice as likely to get worse | twice | `lab2` | 0.5 | 2:28.3 | +0.13 | OK | Bar 'Requirement left unstated' grows to twice the length on 'twice'; label 'About twice as likely' |
| 2:32.6 | 15 | when the model or the prompt changed, | changed | `chg` | 0.5 | 2:32.3 | +0.32 | OK | Chart subtitle 'after a model or prompt change (stated = 1)' on 'changed' |
| 2:33.7 | 16 | and listing every requirement didn’t reliably fix it. | listing | `fix` | 0.5 | 2:33.8 | -0.08 | OK | Caution badge and 'Listing every requirement did not reliably fix it.' on 'listing' |
| 2:41.2 | 17 | For the insurer, a prompt that works today can drift tomorrow, | drift | `drift` | 0.6 | 2:41.0 | +0.21 | OK | Band 'A prompt that works today can drift tomorrow, so we state and test.' on 'drift' |
| 2:45.5 | 18 | so we choose which requirements to state, and then we test. | test (nudge -0.4 s) | `tst` | 0.5 | 2:45.3 | +0.18 | OK | Green tick at the end of the band on 'test' |

## Scene 5: Context that earns its place

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:50.7 | 1 | Choosing what to state starts with the context, | context (nudge -0.2 s) | `cells` | 0.7 | 2:50.5 | +0.21 | OK | Four empty cell frames fade in on 'context' |
| 2:52.0 | 2 | and each piece is there because something goes wrong without it. | each piece | `label` | 0.6 | 2:52.3 | -0.29 | OK | Label 'Four parts of the context' above the grid on 'each piece' |
| 2:57.8 | 3 | We say who the answer is for, because a note for the regulator | who the answer | `c1` | 0.5 | 2:57.8 | -0.06 | OK | Cell 1 fills: head 'Audience' on 'who the answer is for'; chip 'Regulator' on 'regulator' |
| 3:00.5 | 3 | We say who the answer is for, because a note for the regulator | regulator | `r1` | 0.5 | 3:00.4 | +0.11 | OK | Cell 1 fills: head 'Audience' on 'who the answer is for'; chip 'Regulator' on 'regulator' |
| 3:02.2 | 4 | and a note for a claims handler are different pieces of writing. | claims handler | `r2` | 0.5 | 3:02.1 | +0.04 | OK | Chip 'Claims handler' in cell 1 on 'claims handler' |
| 3:05.9 | 5 | The facts we’ve verified and the pages the model may use come next, | facts | `c2` | 0.5 | 3:05.9 | +0.03 | OK | Cell 2 fills: head 'Facts and material' on 'facts' |
| 3:12.1 | 6 | so it works from the client’s own material. | own material | `pages` | 0.6 | 3:11.8 | +0.30 | OK | Two page icons appear in cell 2 on 'own material' |
| 3:13.4 | 7 | Constraints keep it inside the lines: only the supplied text, | constraints | `c3` | 0.5 | 3:13.5 | -0.06 | OK | Cell 3 fills: head 'Constraints' on 'constraints' |
| 3:20.3 | 8 | and an answer kept to a stated length. | stated length | `bar` | 0.8 | 3:20.1 | +0.22 | OK | A length bar with an end stop appears in cell 3 on 'stated length' |
| 3:22.1 | 9 | And we give the model an out, a sentence telling it | an out (nudge -1.0 s) | `c4` | 0.5 | 3:22.0 | +0.11 | OK | Cell 4 fills: head 'An out' on 'an out' |
| 3:25.8 | 10 | to answer not found when the pages don’t say. | not found | `nf` | 0.5 | 3:26.0 | -0.30 | OK | Chip 'not found' appears in cell 4 on 'not found' |
| 3:29.5 | 11 | Microsoft’s Foundry guidance on system messages, | microsoft's | `src` | 0.6 | 3:29.5 | -0.06 | OK | Source caption naming the Microsoft Learn page fades in at the bottom on 'Microsoft' |
| 3:33.7 | 12 | updated in December twenty twenty-six, | december | `date` | 0.5 | 3:33.8 | -0.02 | OK | Caption date 'updated 16 December 2026' appears on 'December' |
| 3:37.3 | 13 | recommends that kind of fallback. | fallback (nudge -0.3 s) | `ring` | 0.6 | 3:37.1 | +0.15 | OK | Cell 4 takes a blue outline on 'fallback' |
| 3:41.5 | 14 | It also says instructions like these aren’t a complete solution, | complete solution | `warn` | 0.5 | 3:41.2 | +0.34 | OK | Caution badge and 'A fallback helps, and it still needs testing.' under the grid on 'complete solution' |
| 3:45.2 | 15 | which is why every answer still gets checked. | checked | `ok` | 0.5 | 3:44.9 | +0.28 | OK | Green tick beside 'Every answer is still checked.' on 'checked' |

## Scene 6: Two kinds of criteria

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:48.1 | 1 | Success is the part of a prompt that is easiest to leave out, | success | `left` | 0.6 | 3:48.2 | -0.10 | OK | Left panel frame appears with head 'Success criteria in the prompt' on 'success' |
| 3:55.0 | 2 | and it is the part that makes a prompt testable. | testable | `tick` | 0.5 | 3:54.6 | +0.40 | OK | A small test tick appears beside the head on 'testable' |
| 3:59.4 | 3 | A success criterion in a prompt tells the model what to aim for: | aim for (nudge -0.3 s) | `aim` | 0.5 | 3:59.3 | +0.17 | OK | Target mark appears in the left panel on 'aim for' |
| 4:00.8 | 4 | the form, the length, what each statement must rest on, | form | `f1` | 0.4 | 4:00.8 | +0.08 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:01.7 | 4 | the form, the length, what each statement must rest on, | length | `f2` | 0.4 | 4:01.7 | +0.02 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:04.2 | 4 | the form, the length, what each statement must rest on, | rest on (nudge -0.3 s) | `f3` | 0.4 | 4:04.0 | +0.20 | OK | Chips 'Form', 'Length', 'What it rests on' appear one by one on their words |
| 4:06.9 | 5 | and what to do with the unknown. | unknown | `f4` | 0.4 | 4:06.6 | +0.35 | OK | Chip 'The unknown' on 'unknown' |
| 4:08.1 | 6 | For the insurer, one criterion might be | for the insurer | `ill` | 0.5 | 4:08.1 | -0.06 | OK | Grey pill 'Illustrative, for the insurer' on 'for the insurer' |
| 4:14.2 | 7 | that every statement about the claims process cites the supplied text, | cites | `s1` | 0.6 | 4:13.8 | +0.38 | OK | Sentence 'Every statement cites the supplied text.' on 'cites' |
| 4:17.5 | 8 | and that anything the text does not support | does not support | `s2` | 0.6 | 4:17.5 | -0.02 | OK | Sentence 'Anything unsupported is listed apart as unknown.' begins on 'does not support' |
| 4:20.3 | 9 | goes on a separate list, marked unknown. | marked unknown | `s2b` | 0.5 | 4:20.3 | -0.01 | OK | A small 'Unknown' list tag appears beside the sentence on 'marked unknown' |
| 4:22.2 | 10 | Acceptance criteria are a separate instrument. | acceptance criteria | `right` | 0.6 | 4:22.2 | -0.06 | OK | Right panel frame appears with head 'Acceptance criteria' on 'acceptance criteria' |
| 4:25.9 | 11 | People set them, usually with the client, | people | `people` | 0.6 | 4:25.9 | -0.06 | OK | Two person figures 'People and the client' on 'people' |
| 4:31.0 | 12 | they decide whether an answer passes, | passes | `pass` | 0.6 | 4:30.7 | +0.33 | OK | Sentence 'They decide whether an answer passes.' with a pass tick on 'passes' |
| 4:32.9 | 13 | and they can carry numbers the client has agreed to. | numbers | `nums` | 0.6 | 4:32.8 | +0.14 | OK | Sentence 'They can carry numbers agreed with the client.' on 'numbers' |
| 4:37.4 | 14 | So the prompt’s criteria steer the model, | steer | `steer` | 0.6 | 4:37.2 | +0.19 | OK | Bottom of left panel: 'Steers the model' band on 'steer' |
| 4:41.4 | 15 | and acceptance criteria let us judge what it returns. | judge | `judge` | 0.6 | 4:41.4 | +0.03 | OK | Bottom of right panel: 'Judges what it returns' band on 'judge' |

## Scene 7: The insurer’s prompt, rewritten

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:47.9 | 1 | With the context and the criteria settled, | settled | `heads` | 0.6 | 4:47.7 | +0.19 | OK | Row heads 'Goal', 'Context', 'Success' appear down the left on 'settled' |
| 4:49.2 | 2 | we can rewrite the insurer’s prompt and compare it with the original, | rewrite | `rh` | 0.6 | 4:49.2 | -0.05 | OK | Column head 'The rewrite' on 'rewrite'; the typed prompt strip and column head 'The original' on 'original' |
| 4:52.8 | 2 | we can rewrite the insurer’s prompt and compare it with the original, | original | `strip` | 0.6 | 4:52.5 | +0.32 | OK | Column head 'The rewrite' on 'rewrite'; the typed prompt strip and column head 'The original' on 'original' |
| 4:53.8 | 3 | heading by heading. | heading | `cellsF` | 0.6 | 4:53.8 | -0.06 | OK | Empty cells for both columns fade in on 'heading' |
| 4:56.7 | 4 | The rewrite is illustrative, and it holds no facts about the insurer. | illustrative | `ill` | 0.5 | 4:57.0 | -0.29 | OK | Grey pill 'Illustrative' beside 'The rewrite' on 'illustrative' |
| 5:03.1 | 5 | The original asks why claims are slow, | why claims | `lg1` | 0.6 | 5:02.9 | +0.20 | OK | Original goal cell: 'Asks why claims are slow.' on 'why claims' |
| 5:05.9 | 6 | a question with no answer we could check. | no answer | `lg2` | 0.6 | 5:05.8 | +0.11 | OK | Original goal cell: 'No answer we could check.' on 'no answer' |
| 5:08.1 | 7 | Our goal asks for the stages a claim passes through, | our goal | `ag` | 0.5 | 5:08.2 | -0.06 | OK | Arrow into the rewrite goal cell on 'our goal'; line 'List the stages a claim passes through,' on 'stages' |
| 5:09.5 | 7 | Our goal asks for the stages a claim passes through, | stages | `g1` | 0.6 | 5:09.2 | +0.24 | OK | Arrow into the rewrite goal cell on 'our goal'; line 'List the stages a claim passes through,' on 'stages' |
| 5:12.2 | 8 | as the attached files describe them, and where they report delay. | attached files | `g2` | 0.6 | 5:12.3 | -0.06 | OK | Line 'as the attached files describe them,' on 'attached files'; 'and say where the files report delay.' on 'report delay' |
| 5:15.1 | 8 | as the attached files describe them, and where they report delay. | report delay | `g3` | 0.6 | 5:14.7 | +0.36 | OK | Line 'as the attached files describe them,' on 'attached files'; 'and say where the files report delay.' on 'report delay' |
| 5:19.5 | 9 | For context, the original offers only these claim files. | these claim files | `lc1` | 0.6 | 5:19.4 | +0.05 | OK | Original context cell: 'These claim files, and nothing else.' on 'these claim files' |
| 5:22.4 | 10 | The rewrite names the reader, the chief operating officer, | names | `ac` | 0.5 | 5:22.3 | +0.06 | OK | Arrow into the rewrite context cell on 'names'; line 'For the chief operating officer.' on 'reader' |
| 5:23.1 | 10 | The rewrite names the reader, the chief operating officer, | reader | `c1` | 0.6 | 5:22.8 | +0.37 | OK | Arrow into the rewrite context cell on 'names'; line 'For the chief operating officer.' on 'reader' |
| 5:26.7 | 11 | allows only the attached pages, | only the attached | `c2` | 0.6 | 5:26.9 | -0.29 | OK | Line 'Use only the attached pages.' on 'only the attached' |
| 5:29.6 | 12 | and asks for not found when they don’t say. | not found | `c3` | 0.6 | 5:29.6 | +0.08 | OK | Line 'If they do not say, answer not found.' on 'not found' |
| 5:34.8 | 13 | On success, the original is silent. | silent | `ls1` | 0.6 | 5:34.6 | +0.26 | OK | Original success cell: 'Nothing stated.' on 'silent' |
| 5:36.2 | 14 | Ours requires every statement to cite its page, | ours | `as` | 0.5 | 5:36.2 | -0.06 | OK | Arrow into the rewrite success cell on 'ours'; line 'Every statement cites its page.' on 'cite' |
| 5:38.7 | 14 | Ours requires every statement to cite its page, | cite | `s1` | 0.6 | 5:38.4 | +0.32 | OK | Arrow into the rewrite success cell on 'ours'; line 'Every statement cites its page.' on 'cite' |
| 5:42.9 | 15 | puts unsupported statements on a list marked unknown, | marked unknown | `s2` | 0.6 | 5:42.5 | +0.36 | OK | Line 'Unsupported statements go on a list marked unknown.' on 'marked unknown' |
| 5:45.7 | 16 | and keeps the answer to one page. | one page (nudge -0.3 s) | `s3` | 0.6 | 5:45.5 | +0.21 | OK | Line 'The answer fits on one page.' on 'one page' |
| 5:47.3 | 17 | We made each of those choices, and discovery is where they come from. | we made | `p2` | 0.4 | 5:47.4 | -0.06 | OK | The original's cells fade on 'we made'; column head changes to 'What discovery supplies' on 'discovery' |
| 5:49.9 | 17 | We made each of those choices, and discovery is where they come from. | discovery (nudge +0.2 s) | `disc` | 0.6 | 5:50.1 | -0.21 | OK | The original's cells fade on 'we made'; column head changes to 'What discovery supplies' on 'discovery' |
| 5:54.7 | 18 | What slow means to the sponsor sharpens the goal, | sharpens the goal | `d1` | 0.6 | 5:54.7 | +0.01 | OK | Dashed cell '[What slow means to the sponsor]' in the goal row on 'sharpens the goal' |
| 5:59.0 | 19 | the files the client agrees to share become the context, | become the context | `d2` | 0.6 | 5:58.9 | +0.11 | OK | Dashed cell '[The claim files the client agrees to share]' in the context row on 'become the context' |
| 6:03.9 | 20 | and the way the sponsor wants findings presented shapes success. | shapes success (nudge -0.2 s) | `d3` | 0.6 | 6:03.7 | +0.27 | OK | Dashed cell '[How the sponsor wants findings presented]' in the success row on 'shapes success' |
| 6:08.2 | 21 | Until discovery supplies them, they sit in the prompt | sit in the prompt | `tags` | 0.6 | 6:08.4 | -0.11 | OK | Bracketed placeholder tags appear on the top edge of each rewrite cell on 'sit in the prompt' |
| 6:09.7 | 22 | as marked placeholders, and the prompt tells the model | marked placeholders | `marked` | 0.5 | 6:09.8 | -0.12 | OK | The tags take a dashed outline on 'marked placeholders' |
| 6:13.4 | 23 | to leave them alone. | leave them alone | `alone` | 0.6 | 6:13.5 | -0.07 | OK | The three tags pulse once on 'leave them alone'; the finished comparison holds |

## Scene 8: Reading an answer against the need

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:17.2 | 1 | A fluent, well-formed answer can still miss the point, | fluent | `card` | 0.6 | 6:17.4 | -0.17 | OK | An answer card 'An answer comes back' with grey prose lines appears left on 'fluent' |
| 6:23.0 | 2 | so we read what comes back the way the client would. | the client | `head` | 0.6 | 6:22.9 | +0.03 | OK | Heading 'Three questions for every answer' appears right on 'the client' |
| 6:25.0 | 3 | We ask three things of it. | three things | `nums` | 0.5 | 6:25.0 | -0.00 | OK | Three number chips appear down the right on 'three things' |
| 6:29.1 | 4 | First, whether it answers the question we agreed, | question we agreed | `q1` | 0.5 | 6:29.0 | +0.13 | OK | Check 1 'Does it answer the question we agreed?' on 'question we agreed' |
| 6:31.9 | 5 | at the level the sponsor needs. | sponsor | `q1s` | 0.5 | 6:31.5 | +0.40 | OK | Check 1 subline 'At the level the sponsor needs.' on 'sponsor' |
| 6:34.7 | 6 | Second, whether every statement rests on the attached pages. | every statement | `q2` | 0.5 | 6:35.1 | -0.38 | OK | Check 2 'Does every statement rest on the pages?' on 'every statement' |
| 6:40.1 | 7 | Third, whether it separates what the files state | separates | `q3` | 0.5 | 6:40.3 | -0.19 | OK | Check 3 'Does it separate stated from inferred?' on 'separates' |
| 6:43.4 | 8 | from what the model inferred. | inferred | `q3s` | 0.5 | 6:43.2 | +0.17 | OK | Check 3 subline on 'inferred' |
| 6:45.4 | 9 | Suppose, for illustration only, that the answer lists | illustration | `hyp` | 0.6 | 6:45.6 | -0.28 | OK | Answer card 'Hypothetical answer' appears left with grey pill 'Illustrative' on 'illustration' |
| 6:48.1 | 10 | four causes of delay, each in confident prose, | four causes | `rows` | 0.5 | 6:48.1 | -0.06 | OK | Four cause rows fill the card one after another on 'four causes' |
| 6:54.7 | 11 | and the attached pages contain no timing data at all. | no timing data | `pages` | 0.6 | 6:54.5 | +0.19 | OK | Page icon 'Attached pages: no timing data' under the card on 'no timing data' |
| 6:58.0 | 12 | It also answers a bigger question than the one we asked, | bigger question | `w1` | 0.5 | 6:58.0 | +0.01 | OK | Caution badge on check 1 on 'bigger question' |
| 7:03.0 | 13 | naming causes where we asked for stages. | stages (nudge -0.3 s) | `n1` | 0.5 | 7:02.8 | +0.22 | OK | Note under check 1 'Causes, where we asked for stages.' on 'stages' |
| 7:07.1 | 14 | That answer is well written, and it fails our criteria, | fails | `fail` | 0.5 | 7:07.0 | +0.13 | OK | Stop badges on checks 2 and 3 on 'fails' |
| 7:09.8 | 15 | since the model inferred the causes and nothing marks them as such. | inferred | `inf` | 0.6 | 7:09.8 | +0.05 | OK | Card rows get the grey tag 'Inferred, unmarked' on 'inferred' |
| 7:16.4 | 16 | Reading against the success criteria finds the failure in seconds, | finds the failure | `verdict` | 0.6 | 7:16.2 | +0.25 | OK | Verdict tile 'Well written, and it fails our success criteria.' on 'finds the failure' |
| 7:19.7 | 17 | and reading for fluency would have passed it. | fluency | `fluent` | 0.6 | 7:19.4 | +0.28 | OK | Grey note 'Read for fluency alone, it would pass.' beside the verdict on 'fluency' |

## Scene 9: Where the prompt sits in a model call

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:26.5 | 1 | On Microsoft’s own platform, Microsoft Foundry, a prompt like this one | foundry | `mf` | 0.6 | 7:26.8 | -0.30 | OK | Pill 'Microsoft Foundry' appears top left on 'Microsoft Foundry' |
| 7:30.3 | 2 | travels inside a model call, | model call | `call` | 0.6 | 7:30.2 | +0.13 | OK | Call card frame 'Model call' appears right on 'model call' |
| 7:33.4 | 3 | and some pages still use its old name, Azure AI Foundry. | old name (nudge -0.6 s) | `old` | 0.6 | 7:33.3 | +0.10 | OK | Grey note 'Formerly Azure AI Studio and Azure AI Foundry' under the pill on 'old name' |
| 7:37.9 | 4 | The call names a deployment, | deployment | `slot1` | 0.5 | 7:37.6 | +0.23 | OK | Slot 1 'Deployment' appears in the call card on 'deployment' |
| 7:41.7 | 5 | which is a model made available inside a Foundry project, | foundry project | `proj` | 0.7 | 7:41.3 | +0.39 | OK | Project frame with a model figure and 'Deployment' label appears left; arrow from slot 1 to it on 'Foundry project' |
| 7:45.8 | 6 | and it carries standing instructions and the user’s input | user's input | `slot3` | 0.5 | 7:45.4 | +0.34 | OK | Slot 2 'Instructions' on 'standing instructions'; slot 3 'Input' on 'user's input' |
| 7:43.9 | 6 | and it carries standing instructions and the user’s input | standing instructions | `slot2` | 0.5 | 7:43.8 | +0.13 | OK | Slot 2 'Instructions' on 'standing instructions'; slot 3 'Input' on 'user's input' |
| 7:46.8 | 7 | as separate parts. | separate | `div` | 0.6 | 7:46.9 | -0.06 | OK | A divider line draws between slots 2 and 3 on 'separate' |
| 7:50.2 | 8 | The Foundry portal has a playground where we can try a prompt by hand, | playground | `play` | 0.5 | 7:50.0 | +0.17 | OK | Chip 'Playground in the portal' under the project frame on 'playground' |
| 7:54.5 | 9 | and we can make the same call from code | code | `py` | 0.5 | 7:54.5 | +0.00 | OK | Chip 'Python library for projects' on 'code' |
| 7:56.5 | 10 | with Microsoft’s Python library for projects. | library | `link` | 0.6 | 7:56.4 | +0.14 | OK | Both chips hold; dotted links from them to the call card on 'library' |
| 8:01.3 | 11 | So the rewritten prompt now has somewhere to go. | somewhere to go | `dash` | 0.6 | 8:01.6 | -0.28 | OK | The two empty slots take a dashed blue outline on 'somewhere to go' |
| 8:03.5 | 12 | The goal, the rules from the context and the success criteria | goal | `pg` | 0.5 | 8:03.4 | +0.02 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:04.2 | 12 | The goal, the rules from the context and the success criteria | rules | `pc` | 0.5 | 8:04.3 | -0.13 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:06.3 | 12 | The goal, the rules from the context and the success criteria | success criteria | `ps` | 0.5 | 8:06.2 | +0.18 | OK | Pills 'Goal', 'Context rules', 'Success criteria' appear inside slot 2 on their words |
| 8:10.5 | 13 | are standing guidance, so they travel as the instructions, | instructions | `std` | 0.5 | 8:10.3 | +0.24 | OK | Slot 2 label gains 'standing guidance' on 'instructions' |
| 8:11.9 | 14 | a developer or system message. | developer | `dev` | 0.5 | 8:12.2 | -0.30 | OK | Slot 2 subtitle 'Developer or system message' on 'developer' |
| 8:18.8 | 15 | The question and the attached pages travel as the user’s input. | user's input | `um` | 0.5 | 8:18.6 | +0.26 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:15.3 | 15 | The question and the attached pages travel as the user’s input. | question | `pq` | 0.5 | 8:15.3 | +0.06 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:16.4 | 15 | The question and the attached pages travel as the user’s input. | attached pages (nudge -0.2 s) | `pa` | 0.5 | 8:16.2 | +0.21 | OK | Pills 'The question' and 'The attached pages' appear in slot 3; subtitle 'User message' on 'user's input' |
| 8:23.6 | 16 | OpenAI’s guidance gives developer messages priority | priority | `prio` | 0.5 | 8:23.4 | +0.24 | OK | Chip 'Priority' appears on slot 2 on 'priority' |
| 8:27.7 | 17 | over user messages, which is why our criteria belong there. | belong there | `belong` | 0.6 | 8:27.5 | +0.18 | OK | Slot 2 takes a navy outline on 'belong there'; the finished call holds |
