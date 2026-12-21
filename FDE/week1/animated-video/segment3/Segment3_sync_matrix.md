# Narration-to-animation synchronization matrix: Segment 3

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment3_video.html`. Total runtime 8:25.4. Anchors checked: 175. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 16.3 | 12.84 | 3 | OK |  |
| 2 | s02 | 17.7 | 14.64 | 4 | OK |  |
| 3 | s03 | 67.1 | 59.568 | 16 | OK |  |
| 4 | s04 | 50.9 | 43.68 | 12 | OK |  |
| 5 | s05 | 52.1 | 46.416 | 12 | OK |  |
| 6 | s06 | 75.5 | 65.736 | 19 | OK |  |
| 7 | s07 | 62.9 | 55.512 | 18 | OK |  |
| 8 | s08 | 60.8 | 53.328 | 17 | OK |  |
| 9 | s09 | 102.1 | 90.264 | 26 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 6:25.5 | 8 | `g4` | owner | +0.41 |
| 7:35.8 | 9 | `oq3` | open question (nudge -0.6 s) | -0.40 |
| 8:11.4 | 9 | `narrow` | narrow | +0.38 |
| 2:00.3 | 4 | `q3` | regulator | +0.37 |
| 0:13.8 | 1 | `q` | what to fix | +0.36 |
| 0:07.4 | 1 | `st2` | complaints | -0.35 |
| 3:04.4 | 5 | `k2` | workflow | +0.35 |
| 4:26.2 | 6 | `attrUl` | name | +0.34 |
| 0:22.0 | 2 | `i2` | each gap | -0.34 |
| 4:19.6 | 6 | `two` | two places | +0.33 |

## Scene 1: Finding the Real Problem Behind a Vague Request

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:04.0 | 1 | The request holds more than slow claims and the board’s deadline. | board's deadline | `st4` | 0.6 | 0:04.0 | +0.00 | OK | COO figure, request sheet and four empty slots on 'the request'; statement 1 on 'slow claims'; statement 4 on 'board's deadline' |
| 0:00.8 | 1 | The request holds more than slow claims and the board’s deadline. | the request | `coo` | 0.7 | 0:00.9 | -0.11 | OK | COO figure, request sheet and four empty slots on 'the request'; statement 1 on 'slow claims'; statement 4 on 'board's deadline' |
| 0:01.0 | 1 | The request holds more than slow claims and the board’s deadline. | request | `sheet` | 0.7 | 0:01.0 | -0.02 | OK | COO figure, request sheet and four empty slots on 'the request'; statement 1 on 'slow claims'; statement 4 on 'board's deadline' |
| 0:01.5 | 1 | The request holds more than slow claims and the board’s deadline. | holds | `slots` | 0.7 | 0:01.6 | -0.11 | OK | COO figure, request sheet and four empty slots on 'the request'; statement 1 on 'slow claims'; statement 4 on 'board's deadline' |
| 0:02.6 | 1 | The request holds more than slow claims and the board’s deadline. | slow claims | `st1` | 0.6 | 0:02.4 | +0.18 | OK | COO figure, request sheet and four empty slots on 'the request'; statement 1 on 'slow claims'; statement 4 on 'board's deadline' |
| 0:07.4 | 2 | It also reports rising complaints and questions from the regulator. | complaints | `st2` | 0.6 | 0:07.8 | -0.35 | OK | Statement 2 on 'complaints'; statement 3 on 'regulator' |
| 0:09.9 | 2 | It also reports rising complaints and questions from the regulator. | regulator | `st3` | 0.6 | 0:09.6 | +0.30 | OK | Statement 2 on 'complaints'; statement 3 on 'regulator' |
| 0:13.8 | 3 | None of those four statements says what to fix. | what to fix | `q` | 0.5 | 0:13.4 | +0.36 | OK | A blue question marker lands on each statement on 'what to fix' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:17.1 | 1 | We’ll define discovery, stakeholder and executive sponsor, | we'll | `intro` | 0.6 | 0:17.2 | -0.11 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:17.1 | 1 | We’ll define discovery, stakeholder and executive sponsor, | we'll | `nums` | 0.5 | 0:17.2 | -0.11 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:17.4 | 1 | We’ll define discovery, stakeholder and executive sponsor, | define | `i1` | 0.6 | 0:17.3 | +0.12 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:17.9 | 1 | We’ll define discovery, stakeholder and executive sponsor, | discovery | `t1` | 0.5 | 0:17.8 | +0.19 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:18.8 | 1 | We’ll define discovery, stakeholder and executive sponsor, | stakeholder | `t2` | 0.5 | 0:18.7 | +0.05 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:20.0 | 1 | We’ll define discovery, stakeholder and executive sponsor, | executive sponsor | `t3` | 0.5 | 0:19.9 | +0.12 | OK | Intro line and number chips on 'we'll'; item 1 on 'define'; term pills on each term as it is said |
| 0:22.0 | 2 | turn each gap in the request into a question, | each gap | `i2` | 0.6 | 0:22.4 | -0.34 | OK | Item 2 on 'each gap' |
| 0:25.2 | 3 | keep what stakeholders said apart from our assumptions, | keep | `i3` | 0.6 | 0:25.3 | -0.06 | OK | Item 3 on 'keep'; pills 'Said' on 'said' and 'Assumed' on 'assumptions' |
| 0:26.4 | 3 | keep what stakeholders said apart from our assumptions, | said | `res` | 0.5 | 0:26.3 | +0.06 | OK | Item 3 on 'keep'; pills 'Said' on 'said' and 'Assumed' on 'assumptions' |
| 0:27.5 | 3 | keep what stakeholders said apart from our assumptions, | assumptions | `meth` | 0.5 | 0:27.3 | +0.20 | OK | Item 3 on 'keep'; pills 'Said' on 'said' and 'Assumed' on 'assumptions' |
| 0:29.4 | 4 | and prepare the sponsor interview and its four kinds of question. | sponsor interview | `i4` | 0.6 | 0:29.2 | +0.14 | OK | Item 4 on 'sponsor interview'; a connector draws down through chips 1 to 4 on 'four kinds' |
| 0:31.0 | 4 | and prepare the sponsor interview and its four kinds of question. | four kinds | `spine` | 1.2 | 0:30.8 | +0.13 | OK | Item 4 on 'sponsor interview'; a connector draws down through chips 1 to 4 on 'four kinds' |

## Scene 3: Three words from client work

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:35.2 | 1 | Those three words give the whole team one vocabulary, | three words | `frames` | 0.7 | 0:35.2 | -0.02 | OK | Three term pills, Discovery, Stakeholder and Executive sponsor, on 'three words' |
| 0:40.4 | 2 | and a team that means different things by sponsor | different things | `strip` | 0.6 | 0:40.3 | +0.11 | OK | Two figures with chips 'Sponsor means funder.' and 'Sponsor means owner.' on 'different things' |
| 0:42.4 | 3 | ends up arguing about the wrong thing. | arguing | `clash` | 0.5 | 0:42.4 | -0.03 | OK | Warning badge between the two chips on 'arguing' |
| 0:43.8 | 3 | ends up arguing about the wrong thing. | thing | `p1out` | 0.5 | 0:43.5 | +0.30 | OK | Warning badge between the two chips on 'arguing' |
| 0:44.8 | 4 | Discovery is the work of finding out what problem a client really has | discovery | `c1` | 0.6 | 0:44.9 | -0.06 | OK | Phase 1 fades; three column frames, then column 1 head 'Discovery' and its sentence on 'discovery' |
| 0:52.7 | 5 | before anyone proposes a solution, and it comes first. | comes first (nudge -0.5 s) | `first` | 0.5 | 0:52.8 | -0.08 | OK | Pill 'Comes first' under column 1 on 'comes first' |
| 0:54.8 | 6 | A stakeholder is anyone affected by the problem or by what we build. | stakeholder | `c2` | 0.6 | 0:54.9 | -0.09 | OK | Column 2 head 'Stakeholder' and its sentence on 'stakeholder' |
| 1:01.6 | 7 | For the insurer that includes the chief operating officer, the board, | chief operating officer (nudge -0.7 s) | `coo` | 0.5 | 1:01.7 | -0.08 | OK | Chips 'Chief operating officer' and 'Board' in column 2 on their words |
| 1:04.2 | 7 | For the insurer that includes the chief operating officer, the board, | board | `board` | 0.5 | 1:04.0 | +0.19 | OK | Chips 'Chief operating officer' and 'Board' in column 2 on their words |
| 1:05.1 | 8 | the regulator, the people who handle claims | regulator | `reg` | 0.5 | 1:05.1 | +0.00 | OK | Chips 'Regulator' and 'Claims handlers' on their words |
| 1:07.0 | 8 | the regulator, the people who handle claims | handle claims | `hand` | 0.5 | 1:06.7 | +0.23 | OK | Chips 'Regulator' and 'Claims handlers' on their words |
| 1:08.4 | 9 | and the policyholders who make them. | policyholders | `pol` | 0.5 | 1:08.4 | +0.09 | OK | Chip 'Policyholders' on 'policyholders' |
| 1:11.0 | 10 | The executive sponsor is the stakeholder who owns the outcome | executive sponsor | `c3` | 0.6 | 1:11.0 | +0.03 | OK | Column 3 head 'Executive sponsor' and 'Owns the outcome.' on 'executive sponsor' |
| 1:15.7 | 11 | and usually funds the work. | funds | `funds` | 0.5 | 1:15.6 | +0.10 | OK | 'Usually funds the work.' on 'funds' |
| 1:20.0 | 12 | Here the chief operating officer is the closest we have to one, | closest (nudge -0.5 s) | `closest` | 0.6 | 1:20.1 | -0.08 | OK | Chip 'Chief operating officer: closest so far' in column 3 on 'closest' |
| 1:25.3 | 13 | and we say closest because the request names no owner. | no owner (nudge -0.6 s) | `noOwner` | 0.6 | 1:25.3 | -0.08 | OK | Dashed tag 'No owner named' with a warning badge on 'no owner' |
| 1:30.4 | 14 | Finding out who truly owns the problem is part of discovery. | part of discovery | `link` | 1 | 1:30.3 | +0.07 | OK | Dotted link from the tag back to column 1 on 'part of discovery' |
| 1:33.1 | 15 | These words shift a little between organisations, | shift | `vary` | 0.6 | 1:33.0 | +0.12 | OK | Bottom tile 'Meanings vary between organisations.' on 'shift' |
| 1:36.9 | 16 | so early on we ask each person what they mean by them. | ask | `ask` | 0.6 | 1:37.0 | -0.11 | OK | Tile second sentence 'So we ask what each person means.' with a tick on 'ask' |

## Scene 4: What the request leaves open

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:42.1 | 1 | The request needs the same care, | request | `note` | 0.6 | 1:42.0 | +0.09 | OK | Caption 'The request is the illustrative insurer case.' on 'request' |
| 1:46.1 | 2 | since each of its four statements hides a question we write down. | four statements | `stm` | 0.6 | 1:46.0 | +0.07 | OK | Four statement chips on 'four statements'; arrows to empty question fields on 'write down' |
| 1:48.3 | 2 | since each of its four statements hides a question we write down. | write down | `fields` | 0.9 | 1:48.1 | +0.23 | OK | Four statement chips on 'four statements'; arrows to empty question fields on 'write down' |
| 1:50.2 | 3 | Too slow compared with what, and for which claims? | compared with what | `q1` | 0.6 | 1:50.5 | -0.32 | OK | Question 1 fills on 'compared with what' |
| 1:54.4 | 4 | Rising complaints about what: the delay, or something else? | complaints | `q2` | 0.6 | 1:54.3 | +0.03 | OK | Question 2 fills on 'complaints' |
| 2:00.3 | 5 | What exactly has the regulator asked? | regulator | `q3` | 0.6 | 1:59.9 | +0.37 | OK | Question 3 fills on 'regulator' |
| 2:02.7 | 6 | And is an AI solution the answer, or only the first idea someone had? | ai solution | `q4` | 0.6 | 2:02.5 | +0.26 | OK | Question 4 fills on 'AI solution' |
| 2:07.7 | 7 | Three things are missing altogether: | three things | `p1out` | 0.5 | 2:07.8 | -0.06 | OK | Phase 1 fades out; three dashed empty boxes appear on 'missing' |
| 2:08.7 | 7 | Three things are missing altogether: | missing | `boxes` | 0.6 | 2:08.4 | +0.28 | OK | Phase 1 fades out; three dashed empty boxes appear on 'missing' |
| 2:10.8 | 8 | there are no numbers, no description of the process, | no numbers | `b1` | 0.5 | 2:10.5 | +0.30 | OK | Box labels 'No numbers' and 'No process description' on their words |
| 2:11.8 | 8 | there are no numbers, no description of the process, | description | `b2` | 0.5 | 2:12.0 | -0.22 | OK | Box labels 'No numbers' and 'No process description' on their words |
| 2:14.9 | 9 | and no named owner. | owner | `b3` | 0.5 | 2:14.8 | +0.19 | OK | Box label 'No named owner' on 'owner' |
| 2:20.3 | 10 | Every gap stays an open question with its answer left blank. | blank | `blank` | 0.6 | 2:20.0 | +0.26 | OK | Each box gets 'Answer left blank.' on 'blank' |
| 2:23.1 | 11 | Any number or cause we supplied now would be ours and no one else’s, | supplied | `guess` | 0.6 | 2:22.9 | +0.18 | OK | A grey 'Our guess' chip with a red stop badge on 'supplied' |
| 2:28.1 | 12 | and the client would hear it back as if it were theirs. | hear it back | `take` | 0.7 | 2:27.9 | +0.24 | OK | Takeaway tile 'Every gap is written as a question and answered later by evidence.' on 'hear it back' |

## Scene 5: A request is a starting point

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:36.2 | 1 | People who build AI systems have described what that gap costs. | that gap | `req` | 0.6 | 2:35.8 | +0.33 | OK | Request card 'Claims are too slow.' on 'that gap'; warning badge on 'costs' |
| 2:36.4 | 1 | People who build AI systems have described what that gap costs. | costs (nudge -0.4 s) | `cost` | 0.5 | 2:36.4 | +0.02 | OK | Request card 'Claims are too slow.' on 'that gap'; warning badge on 'costs' |
| 2:39.6 | 2 | In August twenty twenty-four, RAND Corporation published interviews | rand | `src` | 0.6 | 2:39.8 | -0.28 | OK | Source chip 'RAND Corporation, August 2024' on 'RAND' |
| 2:42.1 | 3 | with sixty-five experienced data scientists and engineers | sixty-five | `num` | 1.2 | 2:42.1 | -0.01 | OK | The number counts up to 65 on 'sixty-five' |
| 2:48.2 | 4 | about why AI projects fail. | fail | `cap` | 0.6 | 2:48.0 | +0.23 | OK | Caption sentence under the number on 'fail' |
| 2:49.4 | 5 | The first root cause they named was a problem misunderstood | the first | `p1out` | 0.5 | 2:49.5 | -0.06 | OK | Phase 1 fades; tile 'First root cause named' on 'first'; its sentence on 'misunderstood' |
| 2:49.6 | 5 | The first root cause they named was a problem misunderstood | first | `rc` | 0.6 | 2:49.5 | +0.04 | OK | Phase 1 fades; tile 'First root cause named' on 'first'; its sentence on 'misunderstood' |
| 2:52.6 | 5 | The first root cause they named was a problem misunderstood | misunderstood | `rcT` | 0.7 | 2:52.5 | +0.14 | OK | Phase 1 fades; tile 'First root cause named' on 'first'; its sentence on 'misunderstood' |
| 2:56.3 | 6 | or miscommunicated by the stakeholders who asked for the work. | asked | `ul` | 0.7 | 2:56.3 | +0.05 | OK | The sentence gets a blue underline on 'asked' |
| 3:00.8 | 7 | They described models optimised for the wrong measure, | wrong measure | `k1` | 0.6 | 3:00.5 | +0.29 | OK | Consequence 1 with a warning badge on 'wrong measure' |
| 3:04.4 | 8 | and tools that didn’t fit the real workflow. | workflow | `k2` | 0.6 | 3:04.0 | +0.35 | OK | Consequence 2 with a warning badge on 'workflow' |
| 3:06.1 | 9 | These are accounts of experience, so they show what’s associated | accounts | `n1` | 0.6 | 3:06.0 | +0.08 | OK | Note 'Interviews describe experience.' on 'accounts'; 'Associated with failure, as reported.' on 'associated' |
| 3:08.5 | 9 | These are accounts of experience, so they show what’s associated | associated | `n2` | 0.6 | 3:08.4 | +0.07 | OK | Note 'Interviews describe experience.' on 'accounts'; 'Associated with failure, as reported.' on 'associated' |
| 3:11.9 | 10 | with failure, and they don’t measure how often it happens. | how often | `n3` | 0.6 | 3:11.6 | +0.32 | OK | Note third line 'They do not measure how often projects fail.' on 'how often' |
| 3:14.1 | 11 | For the insurer, a confident request from a senior person | for the insurer | `p2out` | 0.5 | 3:14.2 | -0.06 | OK | Phase 2 fades; the insurer's request card returns on 'insurer' |
| 3:14.6 | 11 | For the insurer, a confident request from a senior person | insurer | `back` | 0.6 | 3:14.4 | +0.20 | OK | Phase 2 fades; the insurer's request card returns on 'insurer' |
| 3:19.0 | 12 | is still a starting point, and the problem comes first. | starting point | `start` | 0.6 | 3:19.0 | -0.06 | OK | Tag 'Starting point' on 'starting point'; green tick and 'Understand the problem first.' on 'problem comes first' |
| 3:20.8 | 12 | is still a starting point, and the problem comes first. | problem comes first | `und` | 0.6 | 3:20.6 | +0.25 | OK | Tag 'Starting point' on 'starting point'; green tick and 'Understand the problem first.' on 'problem comes first' |

## Scene 6: Stakeholder expectations

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:24.8 | 1 | Understanding the problem means knowing who will judge the result, | understanding | `panels` | 0.7 | 3:24.9 | -0.10 | OK | Two panels on 'understanding'; three small figures along the right panel on 'who will judge' |
| 3:27.4 | 1 | Understanding the problem means knowing who will judge the result, | who will judge | `people` | 0.6 | 3:27.3 | +0.02 | OK | Two panels on 'understanding'; three small figures along the right panel on 'who will judge' |
| 3:31.2 | 2 | and the request gives us the words of only one person. | words (nudge -0.7 s) | `lhead` | 0.6 | 3:31.2 | +0.02 | OK | Left panel head 'What was said' on 'words' |
| 3:34.8 | 3 | The chief operating officer tells us the board wants an AI solution | chief operating officer | `attr` | 0.5 | 3:34.8 | +0.02 | OK | Attribution 'Chief operating officer, in the request' on 'chief operating officer'; the quote on 'board wants' |
| 3:36.8 | 3 | The chief operating officer tells us the board wants an AI solution | board wants (nudge -0.5 s) | `quote` | 0.6 | 3:36.7 | +0.02 | OK | Attribution 'Chief operating officer, in the request' on 'chief operating officer'; the quote on 'board wants' |
| 3:41.4 | 4 | this quarter, and we keep that exactly as said. | exactly as said | `asSaid` | 0.5 | 3:41.1 | +0.31 | OK | Pill 'As said' on the quote on 'exactly as said' |
| 3:43.7 | 5 | That names a method and a deadline, and no result. | method (nudge -0.3 s) | `meth` | 0.5 | 3:43.7 | +0.02 | OK | Tags 'Method' and 'Deadline' on their words; dashed 'Result?' on 'no result' |
| 3:44.6 | 5 | That names a method and a deadline, and no result. | deadline (nudge -0.4 s) | `dead` | 0.5 | 3:44.5 | +0.02 | OK | Tags 'Method' and 'Deadline' on their words; dashed 'Result?' on 'no result' |
| 3:46.0 | 5 | That names a method and a deadline, and no result. | no result | `result` | 0.6 | 3:45.7 | +0.25 | OK | Tags 'Method' and 'Deadline' on their words; dashed 'Result?' on 'no result' |
| 3:48.7 | 6 | Nobody has said what success means to them yet, | success | `whom` | 0.5 | 3:48.5 | +0.25 | OK | Line 'Success for whom?' on 'success' |
| 3:50.9 | 7 | so anything we write here is our assumption. | anything we write | `illus` | 0.5 | 3:51.2 | -0.30 | OK | Right panel head 'Our assumptions, to confirm' on 'assumption'; grey pill 'Illustrative' on 'anything we write' |
| 3:53.1 | 7 | so anything we write here is our assumption. | assumption | `rhead` | 0.6 | 3:53.0 | +0.08 | OK | Right panel head 'Our assumptions, to confirm' on 'assumption'; grey pill 'Illustrative' on 'anything we write' |
| 3:55.2 | 8 | Perhaps the chief operating officer means claims settled faster. | chief operating officer | `w1` | 0.5 | 3:55.0 | +0.18 | OK | Row 1: 'Chief operating officer' on its name; 'Claims settled faster.' on 'faster' |
| 3:57.9 | 8 | Perhaps the chief operating officer means claims settled faster. | faster (nudge -0.5 s) | `r1` | 0.6 | 3:57.9 | +0.02 | OK | Row 1: 'Chief operating officer' on its name; 'Claims settled faster.' on 'faster' |
| 3:59.7 | 9 | The regulator might look for evidence | regulator | `w2` | 0.5 | 3:59.6 | +0.02 | OK | Row 2: 'Regulator' on 'regulator' |
| 4:02.2 | 10 | that complaints are handled properly. | complaints | `r2` | 0.6 | 4:02.2 | +0.03 | OK | 'Complaints handled properly.' on 'complaints' |
| 4:05.5 | 11 | And the people who handle claims could care most about less rework. | people who handle | `w3` | 0.5 | 4:05.3 | +0.22 | OK | Row 3: 'Claims handlers' on 'people who handle'; 'Less rework.' on 'rework' |
| 4:08.7 | 11 | And the people who handle claims could care most about less rework. | rework (nudge -0.4 s) | `r3` | 0.6 | 4:08.7 | +0.02 | OK | Row 3: 'Claims handlers' on 'people who handle'; 'Less rework.' on 'rework' |
| 4:10.8 | 12 | Those are three different results, | three different | `diff` | 1 | 4:10.8 | +0.08 | OK | The three rows get a blue outline in turn on 'three different' |
| 4:12.9 | 13 | and one tool can serve one of them well and the others badly. | one tool | `tool` | 0.6 | 4:13.0 | -0.08 | OK | Tool chip 'AI solution' on 'one tool'; links to row 1 with a tick, rows 2 and 3 with warnings on 'badly' |
| 4:16.0 | 13 | and one tool can serve one of them well and the others badly. | badly (nudge -0.4 s) | `links` | 0.7 | 4:15.9 | +0.02 | OK | Tool chip 'AI solution' on 'one tool'; links to row 1 with a tick, rows 2 and 3 with warnings on 'badly' |
| 4:17.5 | 14 | That’s why the record keeps two places apart. | that's why | `toolOut` | 0.5 | 4:17.5 | -0.06 | OK | Tool chip, links and row outlines fade on 'that's why'; both panel outlines pulse on 'two places' |
| 4:19.6 | 14 | That’s why the record keeps two places apart. | two places | `two` | 1 | 4:19.2 | +0.33 | OK | Tool chip, links and row outlines fade on 'that's why'; both panel outlines pulse on 'two places' |
| 4:22.9 | 15 | One holds what a person actually said, | actually said | `outL` | 0.6 | 4:22.7 | +0.20 | OK | Left panel takes a navy outline on 'actually said' |
| 4:26.2 | 16 | in their own words and with their name. | name | `attrUl` | 0.6 | 4:25.9 | +0.34 | OK | The attribution line gets a navy underline on 'name' |
| 4:28.2 | 17 | The other holds our assumptions, labelled as ours, | assumptions (nudge -0.4 s) | `outR` | 0.6 | 4:28.1 | +0.02 | OK | Right panel takes a blue outline on 'assumptions' |
| 4:32.0 | 18 | each marked to confirm with that person. | confirm | `conf` | 0.5 | 4:31.8 | +0.16 | OK | Pill 'To confirm' on each row on 'confirm' |
| 4:34.4 | 19 | Nothing moves across until they’ve told us themselves. | nothing moves | `warn` | 0.6 | 4:34.4 | -0.06 | OK | The three 'To confirm' pills take a yellow warning outline on 'nothing moves' |

## Scene 7: Preparing the sponsor interview

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:40.4 | 1 | Hearing it from them starts with | hearing | `who` | 0.6 | 4:40.5 | -0.14 | OK | Small sponsor figure appears on 'hearing' |
| 4:43.4 | 2 | the executive sponsor interview, | interview | `lab` | 0.6 | 4:43.5 | -0.08 | OK | Label 'Executive sponsor interview' on 'interview' |
| 4:48.6 | 3 | our first and most valuable conversation, and it needs preparation. | preparation | `n1` | 0.6 | 4:48.5 | +0.08 | OK | Node 1 'Prepare' on 'preparation' |
| 4:51.0 | 4 | We read what is public about the insurer, | public | `pub` | 0.6 | 4:51.0 | +0.03 | OK | 'Read what is public.' under Prepare on 'public' |
| 4:54.0 | 5 | so we don’t spend the sponsor’s time on basics, | sponsor's time | `time` | 0.6 | 4:53.7 | +0.32 | OK | 'Save the sponsor's time.' under it on 'sponsor's time' |
| 4:58.3 | 6 | and we list what we most need to learn: the process, the measures, | the process | `b1` | 0.5 | 4:58.1 | +0.12 | OK | Band chips 'Process' and 'Measures' on their words |
| 4:59.1 | 6 | and we list what we most need to learn: the process, the measures, | the measures | `b2` | 0.5 | 4:59.0 | +0.08 | OK | Band chips 'Process' and 'Measures' on their words |
| 5:00.5 | 7 | the owner, what has been tried, | owner | `b3` | 0.5 | 5:00.7 | -0.15 | OK | Band chips 'Owner' and 'Tried before' on their words |
| 5:02.0 | 7 | the owner, what has been tried, | tried | `b4` | 0.5 | 5:01.7 | +0.30 | OK | Band chips 'Owner' and 'Tried before' on their words |
| 5:03.2 | 8 | and what a good outcome would look like. | good outcome | `b5` | 0.5 | 5:03.1 | +0.12 | OK | Band chip 'Good outcome' on 'good outcome' |
| 5:05.3 | 9 | When we ask for the meeting, we agree how long we have | when we ask | `bandOut` | 0.5 | 5:05.4 | -0.06 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:05.7 | 9 | When we ask for the meeting, we agree how long we have | ask | `n2` | 0.6 | 5:05.6 | +0.13 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:07.4 | 9 | When we ask for the meeting, we agree how long we have | agree | `agree` | 0.6 | 5:07.2 | +0.17 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:09.4 | 10 | and say what we’ll do with what we hear. | what we'll do | `use` | 0.6 | 5:09.6 | -0.16 | OK | 'Say how we use it.' under Ask on 'what we'll do' |
| 5:13.2 | 11 | During the conversation we listen for words | listen | `n3` | 0.6 | 5:13.1 | +0.10 | OK | Arrow to node 3 'Listen' on 'listen' |
| 5:17.1 | 12 | that carry unexamined weight, like slow, | slow (nudge -0.5 s) | `slow` | 0.5 | 5:17.0 | +0.02 | OK | Chip 'Loaded words, like slow' under Listen on 'slow' |
| 5:19.1 | 13 | and for the names of people who can show us the process. | names | `names` | 0.5 | 5:18.9 | +0.19 | OK | Chip 'Names to follow up' on 'names' |
| 5:23.6 | 14 | Within the day we write up what each person said, under their name, | write up | `n4` | 0.6 | 5:23.4 | +0.16 | OK | Arrow to node 4 'Write up' on 'write up'; tag 'Said, with name' on 'what each person said' |
| 5:24.2 | 14 | Within the day we write up what each person said, under their name, | what each person said | `said` | 0.5 | 5:23.9 | +0.25 | OK | Arrow to node 4 'Write up' on 'write up'; tag 'Said, with name' on 'what each person said' |
| 5:27.8 | 15 | with our own assumptions in a separate list, | assumptions | `ours` | 0.5 | 5:27.8 | +0.03 | OK | Separate dashed tag 'Our assumptions' on 'assumptions' |
| 5:31.8 | 16 | and send the sponsor a short summary to correct. | summary | `summ` | 0.6 | 5:31.5 | +0.28 | OK | A small page 'Summary to correct.' on 'summary' |
| 5:33.9 | 17 | Their corrections and the names they gave us | corrections | `pulse` | 1 | 5:33.8 | +0.03 | OK | Write up node outline pulses on 'corrections' |
| 5:36.9 | 18 | shape the next conversation, so the routine goes round again. | next conversation | `loop` | 1.4 | 5:37.0 | -0.13 | OK | Loop arrow draws from Write up back to Prepare on 'next conversation'; a dot travels it once on 'round again' |

## Scene 8: Four kinds of question

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:45.9 | 1 | Each round of that routine runs on questions, | questions | `cells` | 0.7 | 5:45.7 | +0.26 | OK | Four empty cells fade in on 'questions' |
| 5:47.2 | 2 | and four kinds carry most of an interview, each suited | four kinds | `lift` | 0.6 | 5:47.3 | -0.08 | OK | The cells lift in turn on 'four kinds' |
| 5:51.8 | 3 | to a different gap in the request. | gap | `slots` | 0.6 | 5:51.5 | +0.27 | OK | A dashed empty gap slot appears in each cell on 'gap' |
| 5:55.2 | 4 | Nobody has described the process yet, | process (nudge -0.4 s) | `g1` | 0.6 | 5:55.3 | -0.17 | OK | Cell 1 gap chip 'No process description' on 'process' |
| 5:57.9 | 5 | which calls for an open question, | open | `h1` | 0.6 | 5:57.7 | +0.26 | OK | Arrow and head 'Open' in cell 1 on 'open' |
| 6:00.8 | 6 | inviting the client to tell the story in their own words. | story (nudge -0.3 s) | `b1` | 0.6 | 6:00.9 | -0.04 | OK | Cell 1 sentence on 'story' |
| 6:05.5 | 7 | Where the request leans on a word like slow, | slow (nudge -0.7 s) | `g2` | 0.6 | 6:05.4 | +0.05 | OK | Cell 2 gap chip 'The word slow' on 'slow' |
| 6:06.9 | 8 | a probing question follows what was just said | probing | `h2` | 0.6 | 6:07.0 | -0.17 | OK | Arrow and head 'Probing' on 'probing' |
| 6:11.1 | 9 | and goes one level deeper. | deeper | `b2` | 0.6 | 6:10.9 | +0.21 | OK | Cell 2 sentence on 'deeper' |
| 6:12.8 | 10 | With no numbers on the table, | numbers | `g3` | 0.6 | 6:12.8 | +0.00 | OK | Cell 3 gap chip 'No numbers' on 'numbers' |
| 6:14.9 | 11 | we ask quantifying questions, | quantifying | `h3` | 0.6 | 6:15.0 | -0.20 | OK | Arrow and head 'Quantifying' on 'quantifying' |
| 6:18.0 | 12 | which turn a word into a number: how many, how long, how often. | number (nudge -1.0 s) | `b3` | 0.6 | 6:18.1 | -0.04 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 6:19.1 | 12 | which turn a word into a number: how many, how long, how often. | how many (nudge -0.7 s) | `m1` | 0.4 | 6:19.1 | -0.07 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 6:20.2 | 12 | which turn a word into a number: how many, how long, how often. | how long (nudge -0.4 s) | `m2` | 0.4 | 6:20.2 | -0.01 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 6:21.5 | 12 | which turn a word into a number: how many, how long, how often. | how often | `m3` | 0.4 | 6:21.4 | +0.12 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 6:25.5 | 13 | And because the request names no owner, | owner | `g4` | 0.6 | 6:25.0 | +0.41 | OK | Cell 4 gap chip 'No named owner' on 'owner' |
| 6:27.2 | 14 | we close with a confirming question, | confirming | `h4` | 0.6 | 6:27.1 | +0.16 | OK | Arrow and head 'Confirming' on 'confirming' |
| 6:29.0 | 15 | saying back what we understood and asking whether it’s right, | saying back | `b4` | 0.6 | 6:29.0 | -0.06 | OK | Cell 4 sentence on 'saying back' |
| 6:33.2 | 16 | catching our misreading while the person is still in the room. | catching | `tick` | 0.5 | 6:33.2 | -0.06 | OK | Green tick in cell 4 on 'catching' |
| 6:39.5 | 17 | Together they’re a working set, and none of them assumes the answer. | none of them | `take` | 0.7 | 6:39.3 | +0.11 | OK | Takeaway tile 'None of the four kinds of question assumes the answer.' on 'none of them' |

## Scene 9: A first conversation with the sponsor

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:44.1 | 1 | A rehearsal of the first minutes shows the four kinds at work, | rehearsal | `legend` | 0.6 | 6:44.3 | -0.13 | OK | Speaker labels 'We' and 'Chief operating officer' appear on 'rehearsal' |
| 6:49.5 | 2 | told as an illustration. | illustration | `illus` | 0.5 | 6:49.4 | +0.02 | OK | Pill 'Illustrative exchange' on 'illustration' |
| 6:51.2 | 3 | None of the answers in it is a fact about the insurer. | none of the answers | `capt` | 0.6 | 6:51.3 | -0.06 | OK | Caption 'Illustrative exchange. None of the answers is a fact about the insurer.' on 'none of the answers' |
| 6:58.4 | 4 | We open by asking the chief operating officer to walk us through | walk us through | `o1a` | 0.6 | 6:58.4 | +0.03 | OK | Our bubble 1 with tag 'Open', first line, on 'walk us through' |
| 7:01.1 | 5 | what happens from the moment a claim arrives | claim arrives (nudge -0.4 s) | `o1b` | 0.5 | 7:01.2 | -0.08 | OK | Bubble 1 second line on 'claim arrives' |
| 7:04.6 | 6 | to the moment the policyholder hears back. | hears back | `o1c` | 0.5 | 7:04.3 | +0.29 | OK | Bubble 1 third line on 'hears back' |
| 7:07.0 | 7 | The answer is that it’s slow everywhere, | slow everywhere (nudge -0.7 s) | `r1` | 0.6 | 7:07.2 | -0.27 | OK | Reply bubble 1 'It's slow everywhere, honestly.' on 'slow everywhere' |
| 7:09.8 | 8 | which is a feeling, so we probe it: | feeling | `op` | 0.5 | 7:09.5 | +0.30 | OK | Tag 'Their opinion' on reply 1 on 'feeling' |
| 7:11.9 | 9 | which claims feel slowest, and slow compared with what? | which claims | `o2` | 0.6 | 7:12.0 | -0.06 | OK | Our bubble 2 with tag 'Probing' on 'which claims' |
| 7:16.4 | 10 | Slower than customers expect, we hear, and complaints are up. | slower | `r2` | 0.6 | 7:16.5 | -0.06 | OK | Reply bubble 2 'Slower than customers expect. Complaints are up.' on 'slower' |
| 7:24.2 | 11 | That’s still a word without a number, so we quantify: | so we quantify | `p1out` | 0.5 | 7:23.9 | +0.31 | OK | Phase 1 fades on 'so we quantify' |
| 7:25.6 | 12 | how many claims arrived last month, | how many | `o3a` | 0.6 | 7:25.6 | -0.06 | OK | Our bubble 3 with tag 'Quantifying', first line, on 'how many' |
| 7:28.4 | 13 | and how long did a typical one take? | how long | `o3b` | 0.5 | 7:28.4 | +0.02 | OK | Bubble 3 second line on 'how long' |
| 7:33.1 | 14 | The answer is that they’d have to find out, | find out (nudge -0.5 s) | `r3` | 0.6 | 7:33.1 | -0.03 | OK | Reply bubble 3 'I'd have to find out.' on 'find out' |
| 7:35.8 | 15 | and that goes down as an open question, never as a guess. | open question (nudge -0.6 s) | `oq3` | 0.5 | 7:36.2 | -0.40 | OK | Dashed tag 'Open question' on reply 3 on 'open question' |
| 7:39.9 | 16 | Then we say back what we think we’ve understood: | say back | `o4a` | 0.6 | 7:39.8 | +0.08 | OK | Our bubble 4 with tag 'Confirming' on 'say back' |
| 7:42.7 | 17 | the deadline comes from the board and the request from the sponsor, | deadline | `o4b` | 0.5 | 7:42.7 | -0.09 | OK | Bubble 4 first line on 'deadline' |
| 7:48.4 | 18 | so is that right, and who owns the result? | who owns (nudge +0.4 s) | `o4c` | 0.5 | 7:48.4 | -0.04 | OK | Bubble 4 second line on 'who owns' |
| 7:50.4 | 19 | Partly, comes the answer, and the owner needs more thought, | partly | `r4` | 0.6 | 7:50.5 | -0.06 | OK | Reply bubble 4 'Partly. The owner needs more thought.' on 'partly' |
| 7:56.0 | 20 | so the owner gap stays open. | stays open | `oq4` | 0.5 | 7:55.8 | +0.22 | OK | Dashed tag 'Open question' on reply 4 on 'stays open' |
| 7:57.5 | 21 | That rehearsal gives us the question set for the real interview. | that rehearsal | `p2out` | 0.5 | 7:57.5 | -0.06 | OK | Phase 2 fades; heading on 'question set'; four empty rows on 'real interview' |
| 7:59.3 | 21 | That rehearsal gives us the question set for the real interview. | question set | `head` | 0.6 | 7:59.2 | +0.03 | OK | Phase 2 fades; heading on 'question set'; four empty rows on 'real interview' |
| 8:00.7 | 21 | That rehearsal gives us the question set for the real interview. | real interview | `rows` | 0.6 | 8:00.6 | +0.14 | OK | Phase 2 fades; heading on 'question set'; four empty rows on 'real interview' |
| 8:03.4 | 22 | It runs from open to probing, to quantifying, to confirming, | open | `q1` | 0.5 | 8:03.3 | +0.03 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:04.1 | 22 | It runs from open to probing, to quantifying, to confirming, | probing | `q2` | 0.5 | 8:03.9 | +0.19 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:05.1 | 22 | It runs from open to probing, to quantifying, to confirming, | quantifying | `q3` | 0.5 | 8:05.1 | -0.01 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:06.5 | 22 | It runs from open to probing, to quantifying, to confirming, | confirming | `q4` | 0.5 | 8:06.4 | +0.06 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:11.4 | 23 | so the sponsor tells the story in their own words before we narrow it. | narrow | `narrow` | 1 | 8:11.0 | +0.38 | OK | A narrowing arrow draws down the rows on 'narrow' |
| 8:12.7 | 24 | Answers go down as said, under the speaker’s name, | answers | `fields` | 0.6 | 8:12.7 | -0.06 | OK | Empty answer fields on 'answers'; tag 'As said, with name' on 'as said' |
| 8:13.7 | 24 | Answers go down as said, under the speaker’s name, | as said | `tSaid` | 0.4 | 8:13.8 | -0.06 | OK | Empty answer fields on 'answers'; tag 'As said, with name' on 'as said' |
| 8:17.2 | 25 | and our own assumptions go on a separate list. | assumptions | `tOurs` | 0.4 | 8:17.2 | +0.08 | OK | Separate dashed tag 'Our assumptions, kept apart' on 'assumptions' |
| 8:22.5 | 26 | The blanks stay blank until someone can show us the number. | show us the number | `blankQ` | 0.6 | 8:22.5 | +0.03 | OK | The quantifying field gets a question marker and holds on 'show us the number' |
