# Narration-to-animation synchronization matrix: Segment 3

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment3_video.html`. Total runtime 9:08.6. Anchors checked: 173. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 26.4 | 20.976 | 8 | OK |  |
| 2 | s02 | 31.6 | 27.0 | 8 | OK |  |
| 3 | s03 | 67.1 | 59.568 | 16 | OK |  |
| 4 | s04 | 51.7 | 44.712 | 12 | OK |  |
| 5 | s05 | 73.4 | 65.832 | 18 | OK |  |
| 6 | s06 | 69.9 | 60.936 | 17 | OK |  |
| 7 | s07 | 62.4 | 54.984 | 18 | OK |  |
| 8 | s08 | 61.2 | 53.688 | 17 | OK |  |
| 9 | s09 | 104.9 | 93.288 | 27 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 6:26.1 | 8 | `cells` | questions | +0.35 |
| 2:15.0 | 4 | `q1` | compared with what | -0.35 |
| 3:43.0 | 5 | `k2` | workflow | +0.34 |
| 2:25.5 | 4 | `q3` | regulator | +0.34 |
| 0:23.9 | 1 | `q` | what to fix | +0.33 |
| 3:08.3 | 5 | `src` | rand | -0.33 |
| 3:56.6 | 5 | `back` | insurer | +0.33 |
| 3:17.0 | 5 | `aca` | fifteen | +0.32 |
| 0:33.1 | 2 | `nums` | order | +0.32 |
| 4:22.9 | 6 | `quote` | ai solution | +0.32 |

## Scene 1: Finding the Real Problem Behind a Vague Request

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:00.8 | 1 | Written out in full, the chief operating officer’s request | written | `coo` | 0.7 | 0:00.9 | -0.08 | OK | COO figure appears; the request sheet frame appears on 'request' |
| 0:04.4 | 1 | Written out in full, the chief operating officer’s request | request | `sheet` | 0.7 | 0:04.5 | -0.08 | OK | COO figure appears; the request sheet frame appears on 'request' |
| 0:05.5 | 2 | makes four statements. | four statements | `slots` | 0.7 | 0:05.5 | +0.04 | OK | Four empty statement slots fade in on 'four statements' |
| 0:07.5 | 3 | Claims are too slow. | claims | `st1` | 0.6 | 0:07.6 | -0.06 | OK | Statement 1 fills: 'Claims are too slow.' |
| 0:09.7 | 4 | Complaints are rising. | complaints | `st2` | 0.6 | 0:09.7 | -0.06 | OK | Statement 2 fills: 'Complaints are rising.' |
| 0:11.9 | 5 | The regulator has started asking questions. | regulator | `st3` | 0.6 | 0:11.9 | +0.01 | OK | Statement 3 fills on 'regulator' |
| 0:15.6 | 6 | And the board wants an AI solution within the quarter. | board | `st4` | 0.6 | 0:15.4 | +0.22 | OK | Statement 4 fills on 'board' |
| 0:20.6 | 7 | Each one sounds like a fact, | fact (nudge -0.6 s) | `fact` | 0.5 | 0:20.7 | -0.08 | OK | Grey label 'Sounds like a fact' appears over the sheet on 'fact' |
| 0:23.9 | 8 | and none of them yet tells us what to fix. | what to fix | `q` | 0.5 | 0:23.6 | +0.33 | OK | A blue question marker lands on each statement on 'what to fix' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:28.0 | 1 | Seeing those gaps clearly takes a few steps, | gaps (nudge -0.4 s) | `intro` | 0.6 | 0:28.1 | -0.08 | OK | Intro line 'In this segment we will:' fades in on 'gaps' |
| 0:33.1 | 2 | and they follow the order a client conversation needs. | order | `nums` | 0.5 | 0:32.8 | +0.32 | OK | Number chips 1 to 4 appear down the left on 'order' |
| 0:35.8 | 3 | Three words come first: discovery, stakeholder and executive sponsor. | three words | `i1` | 0.6 | 0:35.9 | -0.06 | OK | Item 1 on 'three words'; term pills on each term as it is said |
| 0:37.7 | 3 | Three words come first: discovery, stakeholder and executive sponsor. | discovery | `t1` | 0.5 | 0:37.9 | -0.19 | OK | Item 1 on 'three words'; term pills on each term as it is said |
| 0:38.7 | 3 | Three words come first: discovery, stakeholder and executive sponsor. | stakeholder | `t2` | 0.5 | 0:38.9 | -0.24 | OK | Item 1 on 'three words'; term pills on each term as it is said |
| 0:40.0 | 3 | Three words come first: discovery, stakeholder and executive sponsor. | executive sponsor | `t3` | 0.5 | 0:40.0 | +0.06 | OK | Item 1 on 'three words'; term pills on each term as it is said |
| 0:42.4 | 4 | Then each gap in the request becomes a question, | each gap | `i2` | 0.6 | 0:42.5 | -0.04 | OK | Item 2 on 'each gap' |
| 0:45.9 | 5 | and we separate the result the client wants | separate | `i3` | 0.6 | 0:45.9 | -0.01 | OK | Item 3 on 'separate' |
| 0:46.6 | 5 | and we separate the result the client wants | result | `res` | 0.5 | 0:46.6 | +0.01 | OK | Item 3 on 'separate' |
| 0:48.6 | 6 | from the method it has named. | method | `meth` | 0.5 | 0:48.3 | +0.27 | OK | Two pills under item 3, 'Result' and 'Method', on 'method' |
| 0:52.2 | 7 | Last, we prepare the sponsor interview | sponsor interview | `i4` | 0.6 | 0:52.3 | -0.15 | OK | Item 4 on 'sponsor interview' |
| 0:54.0 | 8 | and the four kinds of question we’ll ask in it. | four kinds | `spine` | 1.2 | 0:53.9 | +0.10 | OK | A connector draws down through chips 1 to 4 on 'four kinds' |

## Scene 3: Three words from client work

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:59.2 | 1 | Those three words give the whole team one vocabulary, | three words | `frames` | 0.7 | 0:59.2 | -0.02 | OK | Three term pills, Discovery, Stakeholder and Executive sponsor, on 'three words' |
| 1:04.4 | 2 | and a team that means different things by sponsor | different things | `strip` | 0.6 | 1:04.3 | +0.11 | OK | Two figures with chips 'Sponsor means funder.' and 'Sponsor means owner.' on 'different things' |
| 1:06.4 | 3 | ends up arguing about the wrong thing. | arguing | `clash` | 0.5 | 1:06.4 | -0.03 | OK | Warning badge between the two chips on 'arguing' |
| 1:07.8 | 3 | ends up arguing about the wrong thing. | thing | `p1out` | 0.5 | 1:07.5 | +0.30 | OK | Warning badge between the two chips on 'arguing' |
| 1:08.8 | 4 | Discovery is the work of finding out what problem a client really has | discovery | `c1` | 0.6 | 1:08.9 | -0.06 | OK | Phase 1 fades; three column frames, then column 1 head 'Discovery' and its sentence on 'discovery' |
| 1:16.7 | 5 | before anyone proposes a solution, and it comes first. | comes first (nudge -0.5 s) | `first` | 0.5 | 1:16.8 | -0.08 | OK | Pill 'Comes first' under column 1 on 'comes first' |
| 1:18.9 | 6 | A stakeholder is anyone affected by the problem or by what we build. | stakeholder | `c2` | 0.6 | 1:19.0 | -0.09 | OK | Column 2 head 'Stakeholder' and its sentence on 'stakeholder' |
| 1:25.6 | 7 | For the insurer that includes the chief operating officer, the board, | chief operating officer (nudge -0.7 s) | `coo` | 0.5 | 1:25.7 | -0.08 | OK | Chips 'Chief operating officer' and 'Board' in column 2 on their words |
| 1:28.3 | 7 | For the insurer that includes the chief operating officer, the board, | board | `board` | 0.5 | 1:28.1 | +0.19 | OK | Chips 'Chief operating officer' and 'Board' in column 2 on their words |
| 1:29.2 | 8 | the regulator, the people who handle claims | regulator | `reg` | 0.5 | 1:29.2 | +0.00 | OK | Chips 'Regulator' and 'Claims handlers' on their words |
| 1:31.0 | 8 | the regulator, the people who handle claims | handle claims | `hand` | 0.5 | 1:30.8 | +0.23 | OK | Chips 'Regulator' and 'Claims handlers' on their words |
| 1:32.5 | 9 | and the policyholders who make them. | policyholders | `pol` | 0.5 | 1:32.4 | +0.09 | OK | Chip 'Policyholders' on 'policyholders' |
| 1:35.0 | 10 | The executive sponsor is the stakeholder who owns the outcome | executive sponsor | `c3` | 0.6 | 1:35.0 | +0.03 | OK | Column 3 head 'Executive sponsor' and 'Owns the outcome.' on 'executive sponsor' |
| 1:39.7 | 11 | and usually funds the work. | funds | `funds` | 0.5 | 1:39.6 | +0.10 | OK | 'Usually funds the work.' on 'funds' |
| 1:44.0 | 12 | Here the chief operating officer is the closest we have to one, | closest (nudge -0.5 s) | `closest` | 0.6 | 1:44.1 | -0.08 | OK | Chip 'Chief operating officer: closest so far' in column 3 on 'closest' |
| 1:49.3 | 13 | and we say closest because the request names no owner. | no owner (nudge -0.6 s) | `noOwner` | 0.6 | 1:49.4 | -0.08 | OK | Dashed tag 'No owner named' with a warning badge on 'no owner' |
| 1:54.4 | 14 | Finding out who truly owns the problem is part of discovery. | part of discovery | `link` | 1 | 1:54.3 | +0.07 | OK | Dotted link from the tag back to column 1 on 'part of discovery' |
| 1:57.2 | 15 | These words shift a little between organisations, | shift | `vary` | 0.6 | 1:57.1 | +0.12 | OK | Bottom tile 'Meanings vary between organisations.' on 'shift' |
| 2:00.9 | 16 | so early on we ask each person what they mean by them. | ask | `ask` | 0.6 | 2:01.0 | -0.11 | OK | Tile second sentence 'So we ask what each person means.' with a tick on 'ask' |

## Scene 4: What the request leaves open

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:06.6 | 1 | So each of the four statements leaves open a question | four statements | `stm` | 0.6 | 2:06.5 | +0.13 | OK | Four statement chips appear down the left on 'four statements' |
| 2:12.2 | 2 | that a careful engineer asks first, so we write each one down. | write | `fields` | 0.9 | 2:12.0 | +0.18 | OK | Arrows draw from each statement to an empty question field on 'write' |
| 2:15.0 | 3 | Too slow compared with what, and for which claims? | compared with what | `q1` | 0.6 | 2:15.3 | -0.35 | OK | Question 1 fills on 'compared with what' |
| 2:19.4 | 4 | Rising complaints about what: the delay, or something else? | complaints | `q2` | 0.6 | 2:19.3 | +0.06 | OK | Question 2 fills on 'complaints' |
| 2:25.5 | 5 | What exactly has the regulator asked? | regulator | `q3` | 0.6 | 2:25.2 | +0.34 | OK | Question 3 fills on 'regulator' |
| 2:27.9 | 6 | And is an AI solution the answer, or only the first idea someone had? | ai solution | `q4` | 0.6 | 2:27.7 | +0.24 | OK | Question 4 fills on 'AI solution' |
| 2:32.9 | 7 | Three things are missing altogether: | three things | `p1out` | 0.5 | 2:32.9 | -0.06 | OK | Phase 1 fades out; three dashed empty boxes appear on 'missing' |
| 2:33.9 | 7 | Three things are missing altogether: | missing | `boxes` | 0.6 | 2:33.6 | +0.23 | OK | Phase 1 fades out; three dashed empty boxes appear on 'missing' |
| 2:36.0 | 8 | there are no numbers, no description of the process, | no numbers | `b1` | 0.5 | 2:35.7 | +0.30 | OK | Box labels 'No numbers' and 'No process description' on their words |
| 2:37.0 | 8 | there are no numbers, no description of the process, | description | `b2` | 0.5 | 2:37.2 | -0.14 | OK | Box labels 'No numbers' and 'No process description' on their words |
| 2:40.1 | 9 | and no named owner. | owner | `b3` | 0.5 | 2:39.9 | +0.21 | OK | Box label 'No named owner' on 'owner' |
| 2:45.2 | 10 | We write every gap as an open question and leave its answer blank. | blank | `blank` | 0.6 | 2:44.9 | +0.31 | OK | Each box gets 'Answer left blank.' on 'blank' |
| 2:47.9 | 11 | Any number or cause we supplied now would be ours and no one else’s, | supplied | `guess` | 0.6 | 2:47.8 | +0.14 | OK | A grey 'Our guess' chip with a red stop badge on 'supplied' |
| 2:52.5 | 12 | and the client would hear it back as if it were theirs. | hear it back (nudge -0.5 s) | `take` | 0.7 | 2:52.6 | -0.08 | OK | Takeaway tile 'Every gap is written as a question and answered later by evidence.' on 'hear it back' |

## Scene 5: A request is a starting point

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:57.6 | 1 | Requests like this one arrive vague all the time, | requests | `req` | 0.6 | 2:57.7 | -0.11 | OK | A small request card 'Claims are too slow.' appears on 'requests' |
| 3:05.0 | 2 | and practitioners have described what leaving them vague costs. | costs (nudge -0.7 s) | `cost` | 0.5 | 3:05.1 | -0.08 | OK | A warning badge lands on the request card on 'costs' |
| 3:08.3 | 3 | In August twenty twenty-four, RAND Corporation published interviews | rand | `src` | 0.6 | 3:08.7 | -0.33 | OK | Source chip 'RAND Corporation, August 2024' on 'RAND' |
| 3:10.9 | 4 | with sixty-five experienced AI engineers and researchers, | sixty-five | `num` | 1.2 | 3:10.9 | +0.04 | OK | The number counts up to 65 on 'sixty-five' |
| 3:15.3 | 5 | fifty from industry and fifteen from academia, | fifty | `ind` | 0.8 | 3:15.3 | -0.06 | OK | Split bar: 50 industry on 'fifty', 15 academia on 'fifteen', one scale |
| 3:17.0 | 5 | fifty from industry and fifteen from academia, | fifteen | `aca` | 0.6 | 3:16.7 | +0.32 | OK | Split bar: 50 industry on 'fifty', 15 academia on 'fifteen', one scale |
| 3:19.8 | 6 | each with at least five years building AI models, | five years (nudge -0.6 s) | `yrs` | 0.6 | 3:19.9 | -0.08 | OK | Chip 'At least five years each' on 'five years' |
| 3:25.2 | 7 | about why AI projects fail. | fail | `cap` | 0.6 | 3:25.0 | +0.22 | OK | Caption sentence under the number on 'fail' |
| 3:26.4 | 8 | The first of the root causes they named was business leaders | the first | `p1out` | 0.5 | 3:26.5 | -0.06 | OK | Phase 1 fades; tile 'First root cause named' on 'first' |
| 3:26.5 | 8 | The first of the root causes they named was business leaders | first | `rc` | 0.6 | 3:26.5 | -0.02 | OK | Phase 1 fades; tile 'First root cause named' on 'first' |
| 3:30.0 | 9 | misunderstanding or miscommunicating the problem | misunderstanding | `rcT` | 0.7 | 3:30.0 | -0.06 | OK | Tile sentence 'Leaders misunderstand or miscommunicate the problem.' on 'misunderstanding' |
| 3:35.5 | 10 | the AI is meant to solve. | solve | `ul` | 0.7 | 3:35.3 | +0.17 | OK | The sentence gets a blue underline on 'solve' |
| 3:38.9 | 11 | They described models optimised for the wrong measure, | wrong measure (nudge -0.5 s) | `k1` | 0.6 | 3:39.0 | -0.08 | OK | Consequence 1 with a warning badge on 'wrong measure' |
| 3:43.0 | 12 | and tools that didn’t fit the real workflow. | workflow | `k2` | 0.6 | 3:42.6 | +0.34 | OK | Consequence 2 with a warning badge on 'workflow' |
| 3:45.6 | 13 | These are practitioners’ accounts of what they’ve seen, | accounts | `n1` | 0.6 | 3:45.4 | +0.14 | OK | Note tile 'Interviews describe experience.' on 'accounts' |
| 3:50.2 | 14 | so the finding tells us what practitioners associate with failure, | associate | `n2` | 0.6 | 3:50.0 | +0.19 | OK | Note tile second line 'Associated with failure, as reported.' on 'associate' |
| 3:53.1 | 15 | and it doesn’t measure how often projects fail. | how often (nudge -0.5 s) | `n3` | 0.6 | 3:53.2 | -0.08 | OK | Note tile third line 'They do not measure how often projects fail.' on 'how often' |
| 3:56.0 | 16 | For the insurer it settles one point: | for the insurer | `p2out` | 0.5 | 3:56.1 | -0.06 | OK | Phase 2 fades; the insurer's request card returns on 'insurer' |
| 3:56.6 | 16 | For the insurer it settles one point: | insurer | `back` | 0.6 | 3:56.2 | +0.33 | OK | Phase 2 fades; the insurer's request card returns on 'insurer' |
| 4:02.7 | 17 | a confident request from a senior person is still a starting point, | starting point | `start` | 0.6 | 4:02.5 | +0.19 | OK | Tag 'Starting point' on 'starting point' |
| 4:05.6 | 18 | and our first job is to understand the problem it tries to describe. | understand | `und` | 0.6 | 4:05.8 | -0.25 | OK | Green tick and tile 'Understand the problem first.' on 'understand' |

## Scene 6: Result wanted, method proposed

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:15.1 | 1 | Even a well-understood problem carries more than one expectation, | expectation | `panels` | 0.7 | 4:14.9 | +0.16 | OK | Two empty panels fade in on 'expectation' |
| 4:16.5 | 2 | and each stakeholder wants something different from the work. | each stakeholder | `people` | 0.6 | 4:16.8 | -0.31 | OK | Three small figures fade in along the second panel on 'each stakeholder' |
| 4:20.9 | 3 | The board’s sentence asks for an AI solution within the quarter. | board's sentence | `lhead` | 0.6 | 4:20.8 | +0.04 | OK | First panel head 'Method already named' and the quote on 'board's sentence' |
| 4:22.9 | 3 | The board’s sentence asks for an AI solution within the quarter. | ai solution | `quote` | 0.6 | 4:22.5 | +0.32 | OK | First panel head 'Method already named' and the quote on 'board's sentence' |
| 4:26.1 | 4 | That names a method and a deadline, | method (nudge -0.5 s) | `meth` | 0.5 | 4:26.2 | -0.08 | OK | Tags 'Method' and 'Deadline' under the quote on their words |
| 4:27.6 | 4 | That names a method and a deadline, | deadline | `dead` | 0.5 | 4:27.4 | +0.29 | OK | Tags 'Method' and 'Deadline' under the quote on their words |
| 4:30.0 | 5 | and it says nothing about the result. | result (nudge -0.4 s) | `result` | 0.6 | 4:30.1 | -0.08 | OK | A dashed empty 'Result' tag with '?' on 'result' |
| 4:31.7 | 6 | So we ask what would have to be true | ask | `rhead` | 0.6 | 4:31.9 | -0.15 | OK | Second panel head 'Results stakeholders may want' on 'ask' |
| 4:36.0 | 7 | for each stakeholder to call this a success. | success (nudge -0.6 s) | `whom` | 0.5 | 4:36.1 | -0.08 | OK | Line 'Success for whom?' on 'success' |
| 4:40.7 | 8 | Picture three possible answers, as examples only. | examples | `illus` | 0.5 | 4:40.4 | +0.23 | OK | Grey pill 'Illustrative' on 'examples' |
| 4:46.0 | 9 | The chief operating officer may want claims settled faster. | faster (nudge -0.5 s) | `r1` | 0.6 | 4:46.1 | -0.08 | OK | Row 1: 'Chief operating officer' and 'Claims settled faster.' on 'faster' |
| 4:49.2 | 10 | The regulator may want evidence that complaints are handled properly. | evidence | `r2` | 0.6 | 4:49.1 | +0.04 | OK | Row 2: 'Regulator' and 'Complaints handled properly.' on 'evidence' |
| 4:55.6 | 11 | The people who handle claims may want less rework. | rework (nudge -0.5 s) | `r3` | 0.6 | 4:55.7 | -0.08 | OK | Row 3: 'Claims handlers' and 'Less rework.' on 'rework' |
| 4:57.9 | 12 | Those are three different results, | three different | `diff` | 1 | 4:57.8 | +0.11 | OK | The three rows get a blue outline in turn on 'three different' |
| 4:60.0 | 13 | and one tool can serve one of them well and the others badly. | one tool | `tool` | 0.6 | 5:00.1 | -0.08 | OK | Tool chip 'AI solution' links to row 1 with a tick, rows 2 and 3 with warnings on 'badly' |
| 5:02.9 | 13 | and one tool can serve one of them well and the others badly. | badly (nudge -0.5 s) | `links` | 0.7 | 5:03.0 | -0.08 | OK | Tool chip 'AI solution' links to row 1 with a tick, rows 2 and 3 with warnings on 'badly' |
| 5:04.5 | 14 | We write each expectation down in the stakeholder’s own words, | we write | `toolOut` | 0.5 | 5:04.5 | -0.06 | OK | Tool chip and links fade; quote marks frame each result on 'own words' |
| 5:08.0 | 14 | We write each expectation down in the stakeholder’s own words, | own words | `quotes` | 0.6 | 5:07.7 | +0.21 | OK | Tool chip and links fade; quote marks frame each result on 'own words' |
| 5:11.4 | 15 | with their name, and mark which ones we heard directly | heard | `heard` | 0.5 | 5:11.3 | +0.18 | OK | A 'Heard' tag outline appears on each row on 'heard' |
| 5:13.7 | 16 | and which ones we’re still guessing. | guessing (nudge -0.3 s) | `guessed` | 0.5 | 5:13.8 | -0.08 | OK | Each tag reads 'Guessed' on 'guessing' |
| 5:17.5 | 17 | At this stage, every one of them is a guess. | guess (nudge -0.6 s) | `warn` | 0.6 | 5:17.6 | -0.08 | OK | The three 'Guessed' tags take a yellow warning outline on 'guess' |

## Scene 7: Preparing the sponsor interview

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:20.9 | 1 | Turning those guesses into things we’ve heard starts with | turning | `who` | 0.6 | 5:21.0 | -0.11 | OK | Small sponsor figure appears on 'turning' |
| 5:25.5 | 2 | the executive sponsor interview, | interview | `lab` | 0.6 | 5:25.5 | +0.07 | OK | Label 'Executive sponsor interview' on 'interview' |
| 5:30.8 | 3 | our first and most valuable conversation, and it needs preparation. | preparation | `n1` | 0.6 | 5:30.7 | +0.12 | OK | Node 1 'Prepare' on 'preparation' |
| 5:33.2 | 4 | We read what is public about the insurer, | public | `pub` | 0.6 | 5:33.2 | +0.03 | OK | 'Read what is public.' under Prepare on 'public' |
| 5:36.1 | 5 | so we don’t spend the sponsor’s time on basics, | sponsor's time | `time` | 0.6 | 5:35.8 | +0.28 | OK | 'Save the sponsor's time.' under it on 'sponsor's time' |
| 5:40.1 | 6 | and we list what we most need to learn: the process, the measures, | the process | `b1` | 0.5 | 5:40.1 | -0.05 | OK | Band chips 'Process' and 'Measures' on their words |
| 5:40.9 | 6 | and we list what we most need to learn: the process, the measures, | the measures | `b2` | 0.5 | 5:41.1 | -0.20 | OK | Band chips 'Process' and 'Measures' on their words |
| 5:42.2 | 7 | the owner, what has been tried, | owner | `b3` | 0.5 | 5:42.3 | -0.12 | OK | Band chips 'Owner' and 'Tried before' on their words |
| 5:43.4 | 7 | the owner, what has been tried, | tried (nudge -0.5 s) | `b4` | 0.5 | 5:43.5 | -0.08 | OK | Band chips 'Owner' and 'Tried before' on their words |
| 5:45.1 | 8 | and what a good outcome would look like. | good outcome | `b5` | 0.5 | 5:45.0 | +0.13 | OK | Band chip 'Good outcome' on 'good outcome' |
| 5:47.3 | 9 | When we ask for the meeting, we agree how long we have | when we ask | `bandOut` | 0.5 | 5:47.3 | -0.06 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:47.7 | 9 | When we ask for the meeting, we agree how long we have | ask | `n2` | 0.6 | 5:47.6 | +0.10 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:49.3 | 9 | When we ask for the meeting, we agree how long we have | agree | `agree` | 0.6 | 5:49.2 | +0.13 | OK | Band fades; arrow to node 2 'Ask' and 'Agree the time.' on 'ask' |
| 5:51.3 | 10 | and say what we’ll do with what we hear. | what we'll do | `use` | 0.6 | 5:51.4 | -0.12 | OK | 'Say how we use it.' under Ask on 'what we'll do' |
| 5:55.1 | 11 | During the conversation we listen for words | listen | `n3` | 0.6 | 5:55.1 | +0.04 | OK | Arrow to node 3 'Listen' on 'listen' |
| 5:58.7 | 12 | that carry unexamined weight, like slow, | slow (nudge -0.6 s) | `slow` | 0.5 | 5:58.8 | -0.08 | OK | Chip 'Loaded words: slow' under Listen on 'slow' |
| 6:00.7 | 13 | and for the names of people who can show us the process. | names | `names` | 0.5 | 6:00.6 | +0.18 | OK | Chip 'Names to follow up' on 'names' |
| 6:04.9 | 14 | Within the day we write up what we heard, | write up | `n4` | 0.6 | 6:04.9 | +0.00 | OK | Arrow to node 4 'Write up' on 'write up' |
| 6:07.0 | 15 | marking facts, opinions and guesses apart, | facts | `fact` | 0.4 | 6:07.0 | -0.01 | OK | Tags 'Fact', 'Opinion', 'Guess' on their words |
| 6:07.9 | 15 | marking facts, opinions and guesses apart, | opinions (nudge +0.3 s) | `opin` | 0.4 | 6:08.0 | -0.08 | OK | Tags 'Fact', 'Opinion', 'Guess' on their words |
| 6:08.6 | 15 | marking facts, opinions and guesses apart, | guesses | `guess` | 0.4 | 6:08.7 | -0.06 | OK | Tags 'Fact', 'Opinion', 'Guess' on their words |
| 6:11.7 | 16 | and send the sponsor a short summary to correct. | summary | `summ` | 0.6 | 6:11.5 | +0.26 | OK | A small page with an arrow back to the sponsor figure on 'summary' |
| 6:13.8 | 17 | Their corrections and the names they gave us | corrections | `pulse` | 1 | 6:13.8 | +0.05 | OK | Write up node outline pulses on 'corrections' |
| 6:17.0 | 18 | shape the next conversation, so the routine goes round again. | next conversation | `loop` | 1.4 | 6:17.1 | -0.08 | OK | Loop arrow draws from Write up back to Prepare on 'next conversation'; a dot travels it once on 'round again' |

## Scene 8: Four kinds of question

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:26.1 | 1 | The list of what we need to learn becomes questions, | questions | `cells` | 0.7 | 6:25.8 | +0.35 | OK | Four empty cells fade in on 'questions' |
| 6:27.3 | 2 | and four kinds carry most of an interview, each one suited | four kinds | `lift` | 0.6 | 6:27.4 | -0.11 | OK | The cells lift in turn on 'four kinds' |
| 6:31.8 | 3 | to a different gap in the request. | gap | `slots` | 0.6 | 6:31.6 | +0.23 | OK | A dashed empty gap slot appears in each cell on 'gap' |
| 6:35.8 | 4 | The request has no description of the process, | process (nudge -0.5 s) | `g1` | 0.6 | 6:35.9 | -0.08 | OK | Cell 1 gap chip 'No process description' on 'process' |
| 6:38.4 | 5 | so it calls for an open question, | open | `h1` | 0.6 | 6:38.1 | +0.27 | OK | Arrow and head 'Open' in cell 1 on 'open' |
| 6:41.9 | 6 | which invites the client to tell the story in their own words. | story | `b1` | 0.6 | 6:41.6 | +0.23 | OK | Cell 1 sentence on 'story' |
| 6:45.3 | 7 | The request leans on the word slow, | slow (nudge -0.6 s) | `g2` | 0.6 | 6:45.4 | -0.08 | OK | Cell 2 gap chip 'The word slow' on 'slow' |
| 6:47.5 | 8 | so it calls for a probing question, which follows something just said | probing | `h2` | 0.6 | 6:47.3 | +0.19 | OK | Arrow and head 'Probing' on 'probing' |
| 6:52.2 | 9 | and goes one level deeper. | deeper | `b2` | 0.6 | 6:52.0 | +0.25 | OK | Cell 2 sentence on 'deeper' |
| 6:54.7 | 10 | The request has no numbers, | numbers | `g3` | 0.6 | 6:54.7 | -0.01 | OK | Cell 3 gap chip 'No numbers' on 'numbers' |
| 6:56.6 | 11 | so it calls for a quantifying question, | quantifying | `h3` | 0.6 | 6:56.4 | +0.19 | OK | Arrow and head 'Quantifying' on 'quantifying' |
| 6:59.4 | 12 | which turns a word into a number: how many, how long, how often. | number (nudge -1.1 s) | `b3` | 0.6 | 6:59.5 | -0.08 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 7:00.5 | 12 | which turns a word into a number: how many, how long, how often. | how many (nudge -0.7 s) | `m1` | 0.4 | 7:00.6 | -0.08 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 7:01.7 | 12 | which turns a word into a number: how many, how long, how often. | how long (nudge -0.4 s) | `m2` | 0.4 | 7:01.8 | -0.08 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 7:03.0 | 12 | which turns a word into a number: how many, how long, how often. | how often | `m3` | 0.4 | 7:02.9 | +0.11 | OK | Cell 3 sentence on 'number'; chips 'How many', 'How long', 'How often' on their words |
| 7:06.6 | 13 | And the request names no owner, | owner | `g4` | 0.6 | 7:06.4 | +0.19 | OK | Cell 4 gap chip 'No named owner' on 'owner' |
| 7:08.5 | 14 | so it calls for a confirming question, | confirming | `h4` | 0.6 | 7:08.3 | +0.17 | OK | Arrow and head 'Confirming' on 'confirming' |
| 7:10.3 | 15 | which says back what we understood and asks whether it’s right, | says back | `b4` | 0.6 | 7:10.3 | -0.01 | OK | Cell 4 sentence on 'says back' |
| 7:13.8 | 16 | catching our misreading while the person is still in the room. | catching | `tick` | 0.5 | 7:13.9 | -0.06 | OK | Green tick in cell 4 on 'catching' |
| 7:19.9 | 17 | These four are a working set, and none of them assumes the answer. | none of them | `take` | 0.7 | 7:19.9 | -0.01 | OK | Takeaway tile 'None of the four kinds of question assumes the answer.' on 'none of them' |

## Scene 9: A first conversation with the sponsor

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:25.1 | 1 | It helps to rehearse the first minutes of that interview, | rehearse | `legend` | 0.6 | 7:25.1 | +0.01 | OK | Speaker labels 'We' and 'Chief operating officer' appear on 'rehearse' |
| 7:29.2 | 2 | told as an illustration. | illustration | `illus` | 0.5 | 7:29.5 | -0.24 | OK | Pill 'Illustrative exchange' on 'illustration' |
| 7:31.2 | 3 | None of the answers in it is a fact about the insurer. | none of the answers | `capt` | 0.6 | 7:31.3 | -0.06 | OK | Caption 'Illustrative exchange. None of the answers is a fact about the insurer.' on 'none of the answers' |
| 7:38.4 | 4 | We open by asking the chief operating officer to walk us through | walk us through | `o1a` | 0.6 | 7:38.6 | -0.24 | OK | Our bubble 1 with tag 'Open', first line, on 'walk us through' |
| 7:41.3 | 5 | what happens from the moment a claim arrives | claim arrives | `o1b` | 0.5 | 7:41.0 | +0.30 | OK | Bubble 1 second line on 'claim arrives' |
| 7:44.4 | 6 | to the moment the policyholder hears back. | hears back | `o1c` | 0.5 | 7:44.2 | +0.26 | OK | Bubble 1 third line on 'hears back' |
| 7:47.0 | 7 | The answer is that it’s slow everywhere, | slow everywhere (nudge -0.7 s) | `r1` | 0.6 | 7:47.0 | -0.08 | OK | Reply bubble 1 'It's slow everywhere, honestly.' on 'slow everywhere' |
| 7:49.9 | 8 | which is a feeling, so we probe it: | feeling | `op` | 0.5 | 7:49.6 | +0.29 | OK | Tag 'Opinion' on reply 1 on 'feeling' |
| 7:52.0 | 9 | which claims feel slowest, and slow compared with what? | which claims | `o2` | 0.6 | 7:52.1 | -0.06 | OK | Our bubble 2 with tag 'Probing' on 'which claims' |
| 7:56.8 | 10 | Slower than customers expect, we hear, and complaints are up. | slower | `r2` | 0.6 | 7:56.9 | -0.06 | OK | Reply bubble 2 'Slower than customers expect. Complaints are up.' on 'slower' |
| 8:04.4 | 11 | That’s still a word without a number, so we quantify: | so we quantify | `p1out` | 0.5 | 8:04.1 | +0.28 | OK | Phase 1 fades on 'so we quantify' |
| 8:05.9 | 12 | how many claims arrived last month, | how many | `o3a` | 0.6 | 8:05.9 | -0.06 | OK | Our bubble 3 with tag 'Quantifying', first line, on 'how many' |
| 8:08.7 | 13 | and how long did a typical one take? | how long | `o3b` | 0.5 | 8:08.7 | +0.02 | OK | Bubble 3 second line on 'how long' |
| 8:13.1 | 14 | The answer is that they’d have to find out, | find out (nudge -0.5 s) | `r3` | 0.6 | 8:13.1 | -0.08 | OK | Reply bubble 3 'I'd have to find out.' on 'find out' |
| 8:15.5 | 15 | and that goes down as an open question, never as a guess. | open question (nudge -0.6 s) | `oq3` | 0.5 | 8:15.6 | -0.08 | OK | Dashed tag 'Open question' on reply 3 on 'open question' |
| 8:19.3 | 16 | Then we say back what we think we’ve understood: | say back | `o4a` | 0.6 | 8:19.3 | +0.07 | OK | Our bubble 4 with tag 'Confirming' on 'say back' |
| 8:22.0 | 17 | the deadline comes from the board and the request from the sponsor, | deadline | `o4b` | 0.5 | 8:22.0 | -0.07 | OK | Bubble 4 first line on 'deadline' |
| 8:27.5 | 18 | so is that right, and who owns the result? | who owns | `o4c` | 0.5 | 8:27.9 | -0.32 | OK | Bubble 4 second line on 'who owns' |
| 8:29.9 | 19 | Partly, comes the answer, and the owner needs more thought, | partly | `r4` | 0.6 | 8:29.9 | -0.06 | OK | Reply bubble 4 'Partly. The owner needs more thought.' on 'partly' |
| 8:35.4 | 20 | so the owner gap stays open. | stays open | `oq4` | 0.5 | 8:35.2 | +0.19 | OK | Dashed tag 'Open question' on reply 4 on 'stays open' |
| 8:36.9 | 21 | That rehearsal gives us the question set | that rehearsal | `p2out` | 0.5 | 8:36.9 | -0.06 | OK | Phase 2 fades; heading 'Question set for the sponsor interview' on 'question set' |
| 8:38.7 | 21 | That rehearsal gives us the question set | question set | `head` | 0.6 | 8:38.6 | +0.10 | OK | Phase 2 fades; heading 'Question set for the sponsor interview' on 'question set' |
| 8:40.7 | 22 | we take into the real interview with the sponsor. | real interview | `rows` | 0.6 | 8:40.7 | +0.00 | OK | Four empty rows fade in on 'real interview' |
| 8:44.4 | 23 | It runs from open to probing, to quantifying, to confirming, | open | `q1` | 0.5 | 8:44.2 | +0.16 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:45.1 | 23 | It runs from open to probing, to quantifying, to confirming, | probing | `q2` | 0.5 | 8:44.9 | +0.25 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:46.3 | 23 | It runs from open to probing, to quantifying, to confirming, | quantifying | `q3` | 0.5 | 8:46.3 | -0.07 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:47.7 | 23 | It runs from open to probing, to quantifying, to confirming, | confirming | `q4` | 0.5 | 8:47.7 | +0.00 | OK | Rows fill with type pill and question on 'open', 'probing', 'quantifying', 'confirming' |
| 8:52.5 | 24 | so the sponsor tells the story in their own words before we narrow it, | narrow | `narrow` | 1 | 8:52.2 | +0.32 | OK | A narrowing bracket draws down the rows on 'narrow' |
| 8:56.3 | 25 | and every question asks for information and assumes none. | assumes none | `fields` | 0.6 | 8:56.1 | +0.21 | OK | Empty answer fields appear on each row on 'assumes none' |
| 9:00.5 | 26 | Each answer goes on the page as heard, marked fact, opinion or guess, | fact (nudge -0.7 s) | `tf` | 0.4 | 9:00.6 | -0.08 | OK | Field header tags 'Fact', 'Opinion', 'Guess' on their words |
| 9:01.7 | 26 | Each answer goes on the page as heard, marked fact, opinion or guess, | opinion | `to` | 0.4 | 9:01.4 | +0.29 | OK | Field header tags 'Fact', 'Opinion', 'Guess' on their words |
| 9:02.0 | 26 | Each answer goes on the page as heard, marked fact, opinion or guess, | guess (nudge -0.5 s) | `tg` | 0.4 | 9:02.0 | -0.08 | OK | Field header tags 'Fact', 'Opinion', 'Guess' on their words |
| 9:05.8 | 27 | and the blanks stay blank until someone can show us the number. | show us the number | `blankQ` | 0.6 | 9:05.6 | +0.21 | OK | The quantifying field gets a question marker and holds on 'show us the number' |
