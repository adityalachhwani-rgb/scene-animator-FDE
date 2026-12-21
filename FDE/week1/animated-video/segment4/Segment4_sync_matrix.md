# Narration-to-animation synchronization matrix: Segment 4

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment4_video.html`. Total runtime 9:11.3. Anchors checked: 157. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 16.9 | 13.488 | 5 | OK |  |
| 2 | s02 | 26.3 | 21.816 | 6 | OK |  |
| 3 | s03 | 59.7 | 52.272 | 15 | OK |  |
| 4 | s04 | 75.8 | 67.032 | 19 | OK |  |
| 5 | s05 | 68.7 | 60.576 | 16 | OK |  |
| 6 | s06 | 57.7 | 50.664 | 14 | OK |  |
| 7 | s07 | 72.9 | 65.448 | 17 | OK |  |
| 8 | s08 | 61.6 | 55.2 | 15 | OK |  |
| 9 | s09 | 53.3 | 46.848 | 14 | OK |  |
| 10 | s10 | 58.4 | 51.336 | 14 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 0:31.4 | 2 | `i3` | hypothesis | +0.34 |
| 0:27.0 | 2 | `i2` | symptom | +0.34 |
| 0:19.1 | 2 | `chips` | order | +0.34 |
| 7:16.8 | 8 | `next` | next | +0.30 |
| 5:55.4 | 7 | `ch3` | paperwork | -0.29 |
| 7:15.1 | 8 | `g` | guess | +0.28 |
| 4:30.0 | 6 | `brk` | payment | +0.28 |
| 1:44.5 | 4 | `sym` | symptom | -0.28 |
| 3:27.1 | 5 | `l4` | refute | +0.28 |
| 2:42.1 | 4 | `b1` | second review | +0.27 |

## Scene 1: From Symptoms to a Testable Hypothesis

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.5 | 1 | Nothing in those notes says which step of a claim is slow, | notes (nudge -0.3 s) | `notes` | 0.6 | 0:01.5 | -0.00 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:02.6 | 1 | Nothing in those notes says which step of a claim is slow, | which step | `path` | 0.8 | 0:02.6 | +0.01 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:03.7 | 1 | Nothing in those notes says which step of a claim is slow, | slow (nudge -0.6 s) | `slow` | 0.5 | 0:03.7 | -0.00 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:05.1 | 2 | or what makes it slow. | what makes | `why` | 0.5 | 0:05.2 | -0.09 | OK | A 'Why?' pill appears under the claim path on 'what makes' |
| 0:10.0 | 3 | So before anything gets fixed, we sort what we saw | saw | `saw` | 0.6 | 0:10.0 | +0.03 | OK | First chip 'What we saw' appears under the notes on 'saw' |
| 0:11.4 | 4 | from what we only heard, | heard | `heard` | 0.6 | 0:11.2 | +0.21 | OK | Second chip 'What we heard' on 'heard' |
| 0:12.9 | 5 | and write the guess in a form the evidence can test. | guess | `guess` | 0.6 | 0:13.0 | -0.09 | OK | Third chip 'A guess we can test' on 'guess'; an arrow from it to the claim path on 'test' |
| 0:14.5 | 5 | and write the guess in a form the evidence can test. | test (nudge -0.5 s) | `test` | 0.9 | 0:14.5 | +0.00 | OK | Third chip 'A guess we can test' on 'guess'; an arrow from it to the claim path on 'test' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:17.7 | 1 | We take things in the order the work itself runs. | we take | `intro` | 0.6 | 0:17.9 | -0.11 | OK | Intro line and four number chips appear on 'order' |
| 0:19.1 | 1 | We take things in the order the work itself runs. | order | `chips` | 0.5 | 0:18.8 | +0.34 | OK | Intro line and four number chips appear on 'order' |
| 0:21.7 | 2 | The notes get sorted first, because everything rests on them. | notes | `i1` | 0.6 | 0:21.7 | +0.02 | OK | Item 1 appears on 'notes' |
| 0:27.0 | 3 | Then we pull the symptom apart from its possible causes, | symptom | `i2` | 0.6 | 0:26.6 | +0.34 | OK | Item 2 appears on 'symptom' |
| 0:31.4 | 4 | and one cause becomes a hypothesis with evidence and a baseline. | hypothesis | `i3` | 0.6 | 0:31.1 | +0.34 | OK | Item 3 appears on 'hypothesis' |
| 0:37.3 | 5 | What stays unknown becomes an open question, | open question | `i4` | 0.6 | 0:37.2 | +0.12 | OK | Item 4 appears on 'open question' |
| 0:39.8 | 6 | and with a model’s help the answers feed a prompt. | help | `spine` | 1 | 0:39.6 | +0.21 | OK | A connector draws down chips 1 to 4 and ends in a 'Prompt' pill on 'prompt' |
| 0:40.8 | 6 | and with a model’s help the answers feed a prompt. | prompt (nudge -0.4 s) | `prompt` | 0.5 | 0:40.8 | -0.01 | OK | A connector draws down chips 1 to 4 and ends in a 'Prompt' pill on 'prompt' |

## Scene 3: Sorting what we heard

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:44.0 | 1 | Discovery is the early work of finding out what a client needs, | discovery | `disc` | 0.6 | 0:44.1 | -0.11 | OK | Grey line 'Discovery notes' and a page icon appear on 'discovery' |
| 0:50.1 | 2 | and its notes hold three kinds of statement, | three kinds | `frames` | 0.7 | 0:50.0 | +0.14 | OK | Three empty column frames appear on 'three kinds' |
| 0:54.1 | 3 | each deserving a different amount of trust. | trust (nudge -0.5 s) | `trust` | 0.9 | 0:54.1 | -0.00 | OK | A trust arrow draws under the columns, 'More trust' to 'Less trust', on 'trust' |
| 0:55.8 | 4 | An observation is something we saw or measured ourselves, | observation | `c1` | 0.6 | 0:55.8 | -0.08 | OK | Column 1 head 'Observed' and its definition on 'observation' |
| 1:00.7 | 5 | such as the dates we read in a claim file. | dates | `e1` | 0.6 | 1:00.4 | +0.23 | OK | Example card 'A date we read in a claim file.' on 'dates' |
| 1:04.0 | 6 | Something we were told comes from a person who knows the work, | told (nudge -0.3 s) | `c2` | 0.6 | 1:04.0 | +0.00 | OK | Column 2 head 'Told' and its definition on 'told' |
| 1:07.8 | 7 | such as the chief operating officer saying claims are slow, | chief | `e2` | 0.6 | 1:07.7 | +0.20 | OK | Example card 'The chief operating officer says claims are slow.' on 'chief' |
| 1:13.8 | 8 | and we take it seriously without having checked it yet. | checked | `tag` | 0.5 | 1:13.6 | +0.14 | OK | Grey tag 'Not checked yet.' under the example on 'checked' |
| 1:15.4 | 9 | An assumption is something we treat as true that nobody has checked, | assumption | `c3` | 0.6 | 1:15.5 | -0.04 | OK | Column 3 head 'Assumed' and its definition on 'assumption' |
| 1:20.8 | 10 | such as every claim following the same path. | every claim | `e3` | 0.6 | 1:20.7 | +0.03 | OK | Example card 'Every claim follows the same path.' on 'every claim' |
| 1:25.2 | 11 | We keep the three apart, because a statement repeated in a meeting | apart | `div` | 0.8 | 1:25.1 | +0.09 | OK | Two dividers draw between the columns on 'apart' |
| 1:29.1 | 12 | can start to feel like an observation by the end of it. | feel like | `warn` | 0.6 | 1:29.1 | -0.01 | OK | A dotted arrow from the Told example toward Observed, with a yellow caution badge, on 'feel like' |
| 1:33.9 | 13 | On the insurer’s project, slow is something we were told. | slow | `ringT` | 0.6 | 1:34.0 | -0.14 | OK | A navy outline rings the Told example on 'slow' |
| 1:37.3 | 14 | It is where the work starts, | starts (nudge -0.4 s) | `t1` | 0.6 | 1:37.3 | -0.00 | OK | Tile 'Slow is our starting point.' appears on 'starts' |
| 1:40.2 | 15 | and nothing in our notes yet says where it comes from. | where | `t2` | 0.6 | 1:40.2 | +0.03 | OK | Tile extends: 'Its cause is still unknown.' on 'where' |

## Scene 4: A symptom and its possible causes

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:44.5 | 1 | Slow is a symptom, a visible sign that something is wrong, | symptom | `sym` | 0.6 | 1:44.8 | -0.28 | OK | Symptom card 'Claims feel slow.' with a yellow caution badge on 'symptom' |
| 1:49.5 | 2 | and a cause is whatever produces it. | cause | `cause` | 0.6 | 1:49.3 | +0.15 | OK | An empty dashed 'Cause?' box appears to the right on 'cause' |
| 1:52.6 | 3 | The Five Whys is a questioning habit | five whys | `why5` | 0.6 | 1:52.6 | +0.03 | OK | Navy pill 'Five Whys' appears above on 'Five Whys' |
| 1:55.6 | 4 | from manufacturing problem-solving. | manufacturing | `mfg` | 0.6 | 1:55.6 | -0.01 | OK | Grey line 'A questioning habit from manufacturing.' under the pill on 'manufacturing' |
| 1:58.6 | 5 | We ask why, take the answer, and ask why again, | ask why | `w1` | 0.6 | 1:58.6 | -0.06 | OK | 'Why?' arrow and box 'Answer one' from the symptom on 'ask why'; 'Answer two' on 'again' |
| 2:02.2 | 5 | We ask why, take the answer, and ask why again, | again | `w2` | 0.6 | 2:02.2 | -0.03 | OK | 'Why?' arrow and box 'Answer one' from the symptom on 'ask why'; 'Answer two' on 'again' |
| 2:03.5 | 6 | to get past the first explanation we hear. | past | `w3` | 0.6 | 2:03.5 | +0.04 | OK | 'Answer three' and an arrow to the 'Cause?' box on 'past' |
| 2:06.7 | 7 | Five is a common starting point, never a required count. | five | `five` | 0.6 | 2:06.7 | -0.06 | OK | Caption 'Five is a starting point.' on 'five' |
| 2:12.2 | 8 | A paper in BMJ Quality and Safety in twenty seventeen, | bmj | `src` | 0.6 | 2:12.1 | +0.09 | OK | Source chip 'BMJ Quality and Safety, 2017' on 'BMJ' |
| 2:18.5 | 9 | writing about root cause analysis in healthcare, | healthcare | `src2` | 0.5 | 2:18.2 | +0.24 | OK | Chip second line 'Root cause analysis in healthcare.' on 'healthcare' |
| 2:21.5 | 10 | argues that the method follows a single chain of reasons, | single chain (nudge -0.3 s) | `chain` | 0.6 | 2:21.5 | -0.00 | OK | The chain of three boxes is outlined as one line on 'single chain' |
| 2:23.8 | 11 | oversimplifies the problem, | oversimplifies | `over` | 0.5 | 2:23.9 | -0.06 | OK | Yellow caution badge on the chain on 'oversimplifies' |
| 2:26.3 | 12 | and should not be used for those healthcare reviews at all. | should not | `stop` | 0.5 | 2:26.3 | -0.04 | OK | Red stop badge and 'Advises against it there.' beside the source chip on 'should not' |
| 2:29.7 | 13 | A slow claims process can have several causes at once, | a slow | `p2` | 0.5 | 2:29.7 | -0.06 | OK | Phase 1 fades out; the symptom card reappears with three branch lines drawing on 'several causes' |
| 2:31.8 | 13 | A slow claims process can have several causes at once, | several causes | `br` | 1.2 | 2:31.7 | +0.12 | OK | Phase 1 fades out; the symptom card reappears with three branch lines drawing on 'several causes' |
| 2:36.9 | 14 | so we keep the habit of asking why and let the answers branch. | branch (nudge -0.5 s) | `whyL` | 0.6 | 2:36.9 | +0.00 | OK | 'Why?' labels appear on the three branches on 'branch' |
| 2:38.8 | 15 | For illustration only, claims might wait for a second review, | illustration | `ill` | 0.5 | 2:38.9 | -0.10 | OK | Grey 'Illustrative' pill; branch 1 box 'Wait for a second review' on 'second review' |
| 2:42.1 | 15 | For illustration only, claims might wait for a second review, | second review | `b1` | 0.6 | 2:41.8 | +0.27 | OK | Grey 'Illustrative' pill; branch 1 box 'Wait for a second review' on 'second review' |
| 2:43.9 | 16 | wait for documents from the claimant, | documents | `b2` | 0.6 | 2:44.0 | -0.07 | OK | Branch 2 box 'Wait for documents from the claimant' on 'documents' |
| 2:46.1 | 17 | or queue while a file passes between teams. | queue | `b3` | 0.6 | 2:46.2 | -0.07 | OK | Branch 3 box 'Queue between teams' on 'queue' |
| 2:51.5 | 18 | Each answer to a why is a hypothesis, | hypothesis (nudge -0.3 s) | `hyp` | 0.5 | 2:51.5 | +0.00 | OK | A 'Hypothesis' tag appears on each branch box on 'hypothesis' |
| 2:54.6 | 19 | and we test it against evidence before we ask the next why. | evidence | `ev` | 0.6 | 2:54.4 | +0.26 | OK | An 'Evidence first' tile appears under the branches on 'evidence' |

## Scene 5: A hypothesis that can be wrong

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:02.1 | 1 | So we take one branch and turn it into a hypothesis, | hypothesis (nudge -0.5 s) | `form` | 0.7 | 3:02.1 | -0.00 | OK | A form card with the head 'Hypothesis' appears on 'hypothesis' |
| 3:03.9 | 2 | a proposed explanation that we can test. | proposed | `sub` | 0.6 | 3:04.0 | -0.10 | OK | Form subtitle 'A proposed explanation we can test.' on 'proposed' |
| 3:08.5 | 3 | Suppose, for illustration only, that the chief operating officer | illustration | `stamp` | 0.5 | 3:08.7 | -0.18 | OK | Grey stamp 'Illustrative' on the form on 'illustration' |
| 3:13.0 | 4 | mentioned a review stage when we asked about delays. | review stage | `r1` | 0.6 | 3:12.9 | +0.15 | OK | Row 'Told' fills: 'The chief operating officer mentions a review stage.' on 'review stage' |
| 3:19.3 | 5 | So we propose that claims wait for a second review before payment. | second review | `r2` | 0.6 | 3:19.1 | +0.19 | OK | Row 'Proposed cause' fills: 'Claims wait for a second review before payment.' on 'second review' |
| 3:24.9 | 6 | It earns its place by saying what evidence would confirm it | confirm | `l3` | 0.5 | 3:24.7 | +0.16 | OK | Empty row label 'Confirmed if' appears on 'confirm' |
| 3:27.1 | 7 | and what evidence would refute it. | refute | `l4` | 0.5 | 3:26.8 | +0.28 | OK | Empty row label 'Refuted if' appears on 'refute' |
| 3:28.7 | 8 | It is confirmed if claims wait longest at that review, | confirmed | `r3` | 0.6 | 3:28.6 | +0.08 | OK | Confirmed row fills 'Claims wait longest at that review.' with a green tick on 'confirmed' |
| 3:34.3 | 9 | once we can see how long each stage takes. | each stage | `ev` | 0.6 | 3:34.1 | +0.22 | OK | Card 'Evidence needed / Time at each stage' joins the Confirmed row on 'each stage' |
| 3:36.6 | 10 | It is refuted if the long wait sits at another stage, | refuted | `r4` | 0.6 | 3:36.5 | +0.10 | OK | Refuted row fills 'The long wait sits at another stage.' with a red stop badge on 'refuted' |
| 3:42.3 | 11 | or if the review turns out to be quick. | quick (nudge -0.4 s) | `r4b` | 0.5 | 3:42.3 | -0.00 | OK | Second line 'Or the review is quick.' on 'quick' |
| 3:47.3 | 12 | We also write down our confidence, and here it is low, | low (nudge -0.4 s) | `conf` | 0.6 | 3:47.3 | +0.00 | OK | Confidence row: a three-step meter fills one step, yellow, 'Low' on 'low' |
| 3:48.7 | 13 | since one conversation produced it. | one conversation | `why` | 0.6 | 3:48.7 | -0.02 | OK | Grey reason 'One conversation produced it.' on 'one conversation' |
| 3:54.1 | 14 | A hypothesis that no evidence could refute tells us nothing, | refute | `oRef` | 0.5 | 3:53.9 | +0.23 | OK | The Refuted row is outlined in navy on 'refute' |
| 3:57.6 | 15 | and one that sounds certain is a conclusion we have not earned. | certain | `oConf` | 0.5 | 3:57.3 | +0.24 | OK | The Confidence row is outlined in navy on 'certain' |
| 4:03.6 | 16 | So until the evidence arrives, we never report it as the cause. | never report | `nf` | 0.6 | 4:03.4 | +0.21 | OK | Yellow caution tile 'Not a finding yet.' appears under the form on 'never report' |

## Scene 6: The baseline we ask for

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:09.5 | 1 | Evidence needs a starting point, and in delivery work | starting point | `path` | 1 | 4:09.3 | +0.16 | OK | An illustrative claim path of four stages draws on 'starting point' |
| 4:14.2 | 2 | that starting point is called a baseline, | baseline (nudge -0.5 s) | `base` | 0.6 | 4:14.2 | -0.00 | OK | Navy pill 'Baseline' on 'baseline' |
| 4:17.1 | 3 | how the process performs today, measured before anything changes. | today (nudge -0.3 s) | `def` | 0.6 | 4:17.1 | -0.00 | OK | Sentence 'How the process performs today, before any change.' on 'today' |
| 4:23.2 | 4 | For the review hypothesis, we would ask the insurer | ask | `ask` | 0.6 | 4:23.2 | -0.09 | OK | Head 'Ask the insurer for' appears on 'ask' |
| 4:24.5 | 5 | for the time each claim spends at every stage, | time (nudge -0.3 s) | `i1` | 0.6 | 4:24.5 | +0.00 | OK | Item 1 'Time at each stage' on 'time'; a '? days' marker under each stage on 'every stage' |
| 4:27.1 | 5 | for the time each claim spends at every stage, | every stage | `marks` | 0.6 | 4:27.0 | +0.10 | OK | Item 1 'Time at each stage' on 'time'; a '? days' marker under each stage on 'every stage' |
| 4:30.0 | 6 | from the first report to payment. | payment | `brk` | 0.8 | 4:29.7 | +0.28 | OK | A bracket under the path from 'Reported' to 'Paid' on 'payment' |
| 4:32.4 | 7 | We would ask for it split by claim type, | claim type (nudge -0.3 s) | `i2` | 0.6 | 4:32.4 | +0.00 | OK | Item 2 'Split by claim type' on 'claim type' |
| 4:34.2 | 8 | since a simple claim and a disputed one rarely move at the same speed. | simple | `i2b` | 0.6 | 4:34.1 | +0.15 | OK | Item 2 sentence 'Simple and disputed claims rarely move at the same speed.' on 'simple' |
| 4:39.9 | 9 | We want recent months, taken from the insurer’s own records. | recent | `i3` | 0.6 | 4:39.9 | -0.01 | OK | Item 3 'A recent period' on 'recent' |
| 4:44.9 | 10 | We do not guess these numbers, | guess (nudge +0.3 s) | `pulse` | 0.6 | 4:44.9 | -0.00 | OK | The '? days' markers pulse once, outlined in yellow, on 'guess' |
| 4:46.4 | 11 | and no figure reaches the client until their records supply it. | no figure | `t1` | 0.6 | 4:46.5 | -0.11 | OK | Tile 'No figure until the records supply one.' on 'no figure' |
| 4:52.6 | 12 | If the records do not exist, collecting them is the first job. | collecting | `t2` | 0.6 | 4:52.8 | -0.19 | OK | Tile second sentence 'Missing records are collected first.' on 'collecting' |
| 4:55.6 | 13 | Without a baseline, a later report that claims got faster is a story, | without | `p2` | 0.5 | 4:55.7 | -0.06 | OK | Phase change: boxes 'Before, Never measured.' and 'After, Reported as faster.' with an arrow between, on 'faster' |
| 4:58.9 | 13 | Without a baseline, a later report that claims got faster is a story, | faster (nudge -0.3 s) | `ba` | 0.7 | 4:58.9 | -0.00 | OK | Phase change: boxes 'Before, Never measured.' and 'After, Reported as faster.' with an arrow between, on 'faster' |
| 5:02.4 | 14 | since nobody can say what they got faster than. | faster than (nudge -0.4 s) | `q` | 0.6 | 5:02.4 | +0.00 | OK | 'Faster than what?' appears under the boxes with a caution badge on the Before box on 'faster than' |

## Scene 7: An assumption tested by discovery

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:06.0 | 1 | A government team in the United Kingdom faced the same question | government | `gov` | 0.6 | 5:06.1 | -0.16 | OK | Navy pill 'UK government team' on 'government' |
| 5:10.5 | 2 | about a different process, and published what it found. | different process | `proc` | 0.6 | 5:10.4 | +0.09 | OK | Grey line 'Temporary accommodation for households' on 'different process' |
| 5:14.4 | 3 | In December twenty twenty-six, the Local AI Incubation team | december | `date` | 0.6 | 5:14.4 | -0.04 | OK | Date chip '11 December 2026' on 'December' |
| 5:19.0 | 4 | in the Ministry of Housing, Communities and Local Government | ministry | `team` | 0.6 | 5:19.0 | +0.04 | OK | Team line 'Local AI Incubation team, MHCLG' on 'Ministry' |
| 5:25.1 | 5 | reported interviews and a survey with nine local housing authorities, | nine | `nine` | 0.6 | 5:25.2 | -0.10 | OK | Counter '9 local housing authorities' on 'nine' |
| 5:28.4 | 6 | run in June and July twenty twenty-six. | june | `june` | 0.6 | 5:28.5 | -0.04 | OK | Chip 'Interviews and a survey, June and July 2026' on 'June' |
| 5:31.6 | 7 | The team had assumed that matching a household to a property | the team | `p2` | 0.45 | 5:31.7 | -0.06 | OK | Phase 1 shrinks away; card 'Assumed' with its sentence on 'assumed' |
| 5:32.2 | 7 | The team had assumed that matching a household to a property | assumed | `asm` | 0.6 | 5:32.2 | +0.06 | OK | Phase 1 shrinks away; card 'Assumed' with its sentence on 'assumed' |
| 5:35.7 | 8 | was the slow, error-prone step in temporary accommodation. | slow | `slow` | 0.5 | 5:35.5 | +0.20 | OK | 'Slow step' highlight under the Assumed card on 'slow' |
| 5:41.9 | 9 | That turned out to be only partly true. | partly (nudge -0.4 s) | `found` | 0.6 | 5:41.9 | +0.00 | OK | Card 'Found' with a half-filled meter 'Partly held' on 'partly' |
| 5:45.6 | 10 | Matching was mainly a problem at scale, | scale (nudge -0.5 s) | `f1` | 0.6 | 5:45.6 | +0.00 | OK | Found line 'Matching was slow mainly at scale.' on 'scale' |
| 5:49.1 | 11 | and for many authorities it was not the main pain point. | main pain point (nudge -0.5 s) | `f2` | 0.6 | 5:49.1 | -0.00 | OK | Grey line 'For many authorities, not the main pain point.' on 'main pain point' |
| 5:51.4 | 12 | Fragmented systems, patchy property data and heavy paperwork | fragmented | `ch1` | 0.5 | 5:51.4 | -0.06 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:53.2 | 12 | Fragmented systems, patchy property data and heavy paperwork | patchy (nudge +0.3 s) | `ch2` | 0.5 | 5:53.2 | -0.00 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:55.4 | 12 | Fragmented systems, patchy property data and heavy paperwork | paperwork | `ch3` | 0.5 | 5:55.7 | -0.29 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:56.9 | 13 | were all confirmed as obstacles. | confirmed | `ticks` | 0.5 | 5:57.0 | -0.02 | OK | Green ticks on the three chips on 'confirmed' |
| 6:02.0 | 14 | The assumption was reasonable, and the interviews separated the part | interviews | `arr` | 0.8 | 6:02.0 | -0.02 | OK | An arrow 'Interviews' draws from Assumed to Found on 'interviews' |
| 6:04.3 | 15 | that held from the part that did not. | held | `held` | 0.5 | 6:04.3 | +0.03 | OK | The meter's held half glows on 'held' |
| 6:08.9 | 16 | For the insurer, our second review sits in exactly that position, | second review | `t1` | 0.6 | 6:09.0 | -0.10 | OK | Tile 'The insurer's second review' appears under the cards on 'second review' |
| 6:14.9 | 17 | a reasonable guess that is still waiting for its evidence. | waiting | `t2` | 0.6 | 6:14.7 | +0.14 | OK | Tile extends: 'is a reasonable guess still waiting for evidence.' on 'waiting' |

## Scene 8: What we do not know yet

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:22.4 | 1 | Whatever we have not established goes on a list of open questions, | open questions | `i1` | 0.6 | 6:22.1 | +0.25 | OK | Chip 1 and head 'Open questions' on 'open questions' |
| 6:24.5 | 2 | each with the reason it matters and the person who could answer it. | reason | `why` | 0.6 | 6:24.4 | +0.19 | OK | Two field tags 'Why it matters' on 'reason' and 'Who can answer' on 'person' |
| 6:26.1 | 2 | each with the reason it matters and the person who could answer it. | person | `who` | 0.6 | 6:25.9 | +0.13 | OK | Two field tags 'Why it matters' on 'reason' and 'Who can answer' on 'person' |
| 6:31.2 | 3 | For the insurer, one open question is whether handling times | handling times | `q` | 0.6 | 6:31.5 | -0.27 | OK | Question card 'Are handling times recorded at every stage?' on 'handling times' |
| 6:32.5 | 4 | are recorded at every stage, | recorded | `v1` | 0.6 | 6:32.4 | +0.09 | OK | Field 'Why it matters' fills 'The baseline depends on it.' on 'recorded' |
| 6:36.3 | 5 | and someone who runs the claims system could answer it. | claims system | `v2` | 0.6 | 6:36.1 | +0.13 | OK | Field 'Who can answer' fills 'Whoever runs the claims system.' on 'claims system' |
| 6:39.1 | 6 | We keep assumptions on the same list, marked as assumptions, | assumptions | `i2` | 0.6 | 6:39.0 | +0.07 | OK | Chip 2 and head 'Assumptions'; card 'Every claim follows the same path.' with a grey 'Assumption' tag on 'assumptions' |
| 6:44.6 | 7 | so nobody mistakes them for findings. | findings (nudge -0.4 s) | `warn` | 0.5 | 6:44.6 | +0.00 | OK | Yellow caution badge on the tag on 'findings' |
| 6:46.3 | 8 | A stakeholder is anyone at the client whose work or decisions | a stakeholder | `p2` | 0.4 | 6:46.4 | -0.06 | OK | Phase change: chip 3 and head 'A summary to rely on'; a person figure 'Stakeholder' on 'stakeholder' |
| 6:47.4 | 8 | A stakeholder is anyone at the client whose work or decisions | anyone | `person` | 0.6 | 6:47.5 | -0.15 | OK | Phase change: chip 3 and head 'A summary to rely on'; a person figure 'Stakeholder' on 'stakeholder' |
| 6:52.7 | 9 | the project affects, and a discovery summary they can rely on | discovery summary (nudge +0.3 s) | `doc` | 0.6 | 6:52.7 | +0.00 | OK | A summary document appears, with an arrow from it to the stakeholder, on 'discovery summary' |
| 6:57.2 | 10 | carries three things: the hypothesis with its confidence and evidence, | hypothesis (nudge +0.6 s) | `s1` | 0.6 | 6:57.2 | +0.00 | OK | Section 1 'Hypothesis, confidence, evidence' fills on 'hypothesis' |
| 7:00.3 | 11 | the facts about the client that we have verified, | facts | `s2` | 0.6 | 7:00.4 | -0.04 | OK | Section 2 'Verified facts' fills on 'facts' |
| 7:03.7 | 12 | and the questions that are still open. | questions | `s3` | 0.6 | 7:03.6 | +0.10 | OK | Section 3 'Open questions' fills on 'questions' |
| 7:07.2 | 13 | Anything we cannot trace to a person, a file or a measurement | trace | `rule` | 0.6 | 7:07.0 | +0.22 | OK | Rule line 'Every line traces to a person, a file or a measurement.' on 'trace' |
| 7:13.5 | 14 | stays out of it, so its readers can see what is solid, | solid | `ok` | 0.5 | 7:13.2 | +0.27 | OK | Section 2 gets a green tick on 'solid' |
| 7:15.1 | 15 | what is still a guess, and what we will do next to firm it up. | guess | `g` | 0.5 | 7:14.8 | +0.28 | OK | Section 1 gets a yellow badge on 'guess'; section 3 an arrow 'Next' on 'next' |
| 7:16.8 | 15 | what is still a guess, and what we will do next to firm it up. | next | `next` | 0.6 | 7:16.5 | +0.30 | OK | Section 1 gets a yellow badge on 'guess'; section 3 an arrow 'Next' on 'next' |

## Scene 9: Where a language model helps

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:21.6 | 1 | A language model can help us prepare for discovery | help | `help` | 0.6 | 7:21.6 | -0.01 | OK | Model figure in the centre and the 'Helps' card head on 'help' |
| 7:23.9 | 2 | and process what we collect. | process | `sub` | 0.6 | 7:23.8 | +0.05 | OK | Card subtitle 'Preparing and processing' on 'process' |
| 7:27.0 | 3 | It can draft interview questions for us to edit, | draft | `h1` | 0.5 | 7:27.0 | +0.02 | OK | Helps item 'Drafts questions for us to edit.' on 'draft' |
| 7:30.3 | 4 | point out gaps in our notes, summarise a transcript, | gaps | `h2` | 0.5 | 7:30.3 | +0.03 | OK | Items 'Points out gaps in our notes.' on 'gaps' and 'Summarises a transcript.' on 'summarise' |
| 7:31.8 | 4 | point out gaps in our notes, summarise a transcript, | summarise | `h3` | 0.5 | 7:31.8 | -0.06 | OK | Items 'Points out gaps in our notes.' on 'gaps' and 'Summarises a transcript.' on 'summarise' |
| 7:34.1 | 5 | and propose hypotheses worth testing. | propose | `h4` | 0.5 | 7:34.0 | +0.03 | OK | Item 'Suggests hypotheses to test.' on 'propose' |
| 7:37.3 | 6 | It cannot replace the conversations, | cannot | `cant` | 0.6 | 7:37.3 | -0.05 | OK | The 'Cannot' card head and item 'It cannot hold the conversations for us.' on 'cannot' |
| 7:40.6 | 7 | since it knows nothing about this insurer beyond what we give it. | knows nothing | `c2` | 0.6 | 7:40.6 | +0.04 | OK | Item 'It knows this insurer only through what we give it.' on 'knows nothing' |
| 7:48.6 | 8 | If we ask it why insurance claims are slow, it returns a fluent list | fluent list | `gen` | 0.6 | 7:48.6 | +0.08 | OK | A card 'Common causes, in general' appears under the model on 'fluent list' |
| 7:50.8 | 9 | of causes that are common across the industry, | common | `genL` | 0.6 | 7:50.5 | +0.24 | OK | Three grey lines fill the card on 'common' |
| 7:54.4 | 10 | and a general cause is no evidence about this claims process. | no evidence | `stop` | 0.5 | 7:54.5 | -0.08 | OK | Red stop badge on the card on 'no evidence' |
| 7:60.0 | 11 | So every suggestion becomes a candidate to test, | candidate | `take` | 0.6 | 7:59.7 | +0.27 | OK | Takeaway tile first sentence appears on 'candidate' |
| 8:03.5 | 12 | we check what a transcript summary left out, | left out (nudge -0.5 s) | `chk` | 0.6 | 8:03.5 | +0.00 | OK | A small 'Check what was left out' chip under the Helps card on 'left out' |
| 8:06.6 | 13 | and we ask what the client allows us to send to a model, | allows | `lock` | 0.6 | 8:06.5 | +0.09 | OK | A padlock appears at the start of the takeaway tile on 'allows' |
| 8:10.1 | 14 | since interview notes can be confidential. | confidential (nudge -0.3 s) | `conf` | 0.5 | 8:10.1 | -0.00 | OK | A navy ring closes round the padlock on 'confidential' |

## Scene 10: Discovery answers become a prompt

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 8:14.8 | 1 | So everything we gathered ends up as the raw material of a prompt, | gathered | `stack` | 0.7 | 8:14.5 | +0.26 | OK | Stack of discovery material at the left on 'gathered'; empty prompt frame at the right on 'prompt' |
| 8:17.7 | 1 | So everything we gathered ends up as the raw material of a prompt, | prompt | `frame` | 0.6 | 8:17.5 | +0.21 | OK | Stack of discovery material at the left on 'gathered'; empty prompt frame at the right on 'prompt' |
| 8:18.7 | 2 | the instructions we give a model when it does part of the work. | instructions | `cap` | 0.6 | 8:18.7 | +0.01 | OK | Prompt frame caption 'Instructions to a model' on 'instructions' |
| 8:23.3 | 3 | The goal comes from what the client wants to happen, | goal | `goal` | 0.8 | 8:23.4 | -0.04 | OK | Arrow and prompt section 'Goal' on 'goal' |
| 8:28.8 | 4 | and for the insurer that means claims that move faster. | faster (nudge -0.6 s) | `gv` | 0.6 | 8:28.8 | -0.00 | OK | Goal section fills 'Claims that move faster.' on 'faster' |
| 8:30.6 | 5 | The context comes from what we have checked, | context | `ctx` | 0.8 | 8:30.6 | -0.03 | OK | Arrow and section 'Context' on 'context' |
| 8:33.4 | 6 | the facts about the claims process, the hypothesis and its confidence, | facts | `f1` | 0.5 | 8:33.4 | +0.00 | OK | Context chips 'Verified facts' on 'facts' and 'Hypothesis, low confidence' on 'hypothesis' |
| 8:35.9 | 6 | the facts about the claims process, the hypothesis and its confidence, | hypothesis | `f2` | 0.5 | 8:35.7 | +0.16 | OK | Context chips 'Verified facts' on 'facts' and 'Hypothesis, low confidence' on 'hypothesis' |
| 8:38.5 | 7 | the open questions, and the files that bear on them. | open questions | `f3` | 0.5 | 8:38.6 | -0.15 | OK | Chips 'Open questions' on 'open questions' and 'Relevant files' on 'files' |
| 8:39.9 | 7 | the open questions, and the files that bear on them. | files | `f4` | 0.5 | 8:39.8 | +0.09 | OK | Chips 'Open questions' on 'open questions' and 'Relevant files' on 'files' |
| 8:43.1 | 8 | The definition of success comes from the measures we agreed, | success | `suc` | 0.8 | 8:42.8 | +0.26 | OK | Arrow and section 'Success' on 'success' |
| 8:46.9 | 9 | starting from the baseline we asked for. | baseline (nudge -0.6 s) | `sv` | 0.6 | 8:46.9 | +0.00 | OK | Success fills 'Measured against the baseline.' on 'baseline' |
| 8:52.6 | 10 | A model cannot supply what the client never told us, | never told | `slot` | 0.6 | 8:52.5 | +0.06 | OK | A grey dashed slot 'What the client never told us' appears under the prompt on 'never told' |
| 8:56.5 | 11 | so a thin interview produces a thin prompt, | thin prompt | `foot` | 0.6 | 8:56.2 | +0.25 | OK | Footer sentence 'A thin interview produces a thin prompt.' on 'thin prompt' |
| 8:57.8 | 12 | however well that prompt is written. | however | `pulse` | 0.6 | 8:57.9 | -0.06 | OK | The empty slot pulses once, yellow outline, on 'however' |
| 9:00.9 | 13 | With a hypothesis, its evidence and a baseline in hand, | with a | `o1` | 0.5 | 9:00.9 | -0.06 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 9:02.8 | 13 | With a hypothesis, its evidence and a baseline in hand, | evidence | `o2` | 0.5 | 9:02.9 | -0.13 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 9:04.1 | 13 | With a hypothesis, its evidence and a baseline in hand, | baseline | `o3` | 0.5 | 9:04.1 | +0.05 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 9:07.4 | 14 | most of the prompt is written before anyone types a word. | before anyone (nudge -0.4 s) | `tick` | 0.5 | 9:07.4 | +0.00 | OK | Green tick on the prompt frame on 'before anyone types' |
