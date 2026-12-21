# Narration-to-animation synchronization matrix: Segment 4

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment4_video.html`. Total runtime 8:43.2. Anchors checked: 155. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 16.2 | 12.72 | 5 | OK |  |
| 2 | s02 | 18.0 | 14.28 | 4 | OK |  |
| 3 | s03 | 59.5 | 52.056 | 15 | OK |  |
| 4 | s04 | 63.3 | 55.512 | 15 | OK |  |
| 5 | s05 | 70.7 | 62.28 | 17 | OK |  |
| 6 | s06 | 57.6 | 50.832 | 14 | OK |  |
| 7 | s07 | 68.9 | 61.536 | 17 | OK |  |
| 8 | s08 | 59.6 | 53.256 | 15 | OK |  |
| 9 | s09 | 53.3 | 46.848 | 14 | OK |  |
| 10 | s10 | 56.2 | 49.32 | 14 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 8:29.0 | 10 | `foot` | thin prompt | +0.34 |
| 8:15.6 | 10 | `suc` | success | +0.32 |
| 6:51.0 | 8 | `next` | next | +0.31 |
| 2:08.8 | 4 | `br` | several causes | +0.31 |
| 4:10.1 | 6 | `brk` | payment | +0.29 |
| 6:47.9 | 8 | `ok` | solid | +0.29 |
| 3:45.2 | 5 | `cRing` | the cause | +0.28 |
| 7:34.1 | 9 | `take` | candidate | +0.27 |
| 3:05.7 | 5 | `l4` | challenge | +0.26 |
| 6:41.9 | 8 | `rule` | trace | +0.26 |

## Scene 1: From Symptoms to a Testable Hypothesis

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:00.9 | 1 | Our notes don’t say which step of a claim is slow, | notes | `notes` | 0.6 | 0:01.0 | -0.06 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:02.0 | 1 | Our notes don’t say which step of a claim is slow, | which step | `path` | 0.8 | 0:01.9 | +0.09 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:03.1 | 1 | Our notes don’t say which step of a claim is slow, | slow (nudge -0.5 s) | `slow` | 0.5 | 0:03.0 | +0.00 | OK | A page of interview notes appears on 'notes'; a claim path of four 'Step ?' boxes on 'which step'; 'slow' lights up three times in the notes on 'slow' |
| 0:04.3 | 2 | or what makes it slow. | what makes | `why` | 0.5 | 0:04.5 | -0.10 | OK | A 'Why?' pill appears under the claim path on 'what makes' |
| 0:08.8 | 3 | Before anything gets fixed, we sort what we saw | saw | `saw` | 0.6 | 0:08.8 | +0.03 | OK | First chip 'What we saw' appears under the notes on 'saw' |
| 0:10.2 | 4 | from what we only heard, | heard | `heard` | 0.6 | 0:10.0 | +0.19 | OK | Second chip 'What we heard' on 'heard' |
| 0:11.6 | 5 | and write the guess so evidence can support it or challenge it. | guess | `guess` | 0.6 | 0:11.5 | +0.13 | OK | Third chip 'A guess we can test' on 'guess'; an arrow from it to the claim path on 'challenge' |
| 0:13.8 | 5 | and write the guess so evidence can support it or challenge it. | challenge | `test` | 0.9 | 0:13.6 | +0.22 | OK | Third chip 'A guess we can test' on 'guess'; an arrow from it to the claim path on 'challenge' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:17.0 | 1 | First we sort the notes. | first | `intro` | 0.6 | 0:17.1 | -0.15 | OK | Intro line and four number chips appear on 'first'; item 1 on 'notes' |
| 0:17.0 | 1 | First we sort the notes. | first | `chips` | 0.5 | 0:17.1 | -0.15 | OK | Intro line and four number chips appear on 'first'; item 1 on 'notes' |
| 0:17.7 | 1 | First we sort the notes. | notes (nudge -0.5 s) | `i1` | 0.6 | 0:17.7 | +0.00 | OK | Intro line and four number chips appear on 'first'; item 1 on 'notes' |
| 0:19.9 | 2 | Then we pull the symptom apart from its causes. | symptom (nudge -0.4 s) | `i2` | 0.6 | 0:19.9 | -0.00 | OK | Item 2 appears on 'symptom' |
| 0:24.5 | 3 | One cause becomes a hypothesis, with the evidence it needs, | hypothesis | `i3` | 0.6 | 0:24.3 | +0.19 | OK | Item 3 appears on 'hypothesis' |
| 0:30.1 | 4 | and what stays unknown becomes an open question that feeds a prompt. | open question | `i4` | 0.6 | 0:30.0 | +0.17 | OK | Item 4 appears on 'open question'; a connector draws down chips 1 to 4 on 'feeds' and ends in a 'Prompt' pill on 'prompt' |
| 0:31.5 | 4 | and what stays unknown becomes an open question that feeds a prompt. | feeds | `spine` | 1 | 0:31.2 | +0.25 | OK | Item 4 appears on 'open question'; a connector draws down chips 1 to 4 on 'feeds' and ends in a 'Prompt' pill on 'prompt' |
| 0:31.7 | 4 | and what stays unknown becomes an open question that feeds a prompt. | prompt (nudge -0.4 s) | `prompt` | 0.5 | 0:31.7 | +0.00 | OK | Item 4 appears on 'open question'; a connector draws down chips 1 to 4 on 'feeds' and ends in a 'Prompt' pill on 'prompt' |

## Scene 3: Sorting what we heard

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:34.9 | 1 | Discovery is the early work of finding out what a client needs, | discovery | `disc` | 0.6 | 0:35.0 | -0.11 | OK | Grey line 'Discovery notes' and a page icon appear on 'discovery' |
| 0:41.2 | 2 | and its notes hold three kinds of statement, | three kinds | `frames` | 0.7 | 0:41.0 | +0.19 | OK | Three empty column frames appear on 'three kinds' |
| 0:45.2 | 3 | each deserving a different amount of trust. | trust (nudge -0.5 s) | `trust` | 0.9 | 0:45.2 | -0.01 | OK | A trust arrow draws under the columns, 'More trust' to 'Less trust', on 'trust' |
| 0:46.9 | 4 | An observation is something we saw or measured ourselves, | observation | `c1` | 0.6 | 0:46.9 | -0.08 | OK | Column 1 head 'Observed' and its definition on 'observation' |
| 0:51.7 | 5 | such as the dates we read in a claim file. | dates | `e1` | 0.6 | 0:51.6 | +0.15 | OK | Example card 'A date we read in a claim file.' on 'dates' |
| 0:54.8 | 6 | Something we were told comes from a person who knows the work, | told (nudge -0.3 s) | `c2` | 0.6 | 0:54.9 | -0.11 | OK | Column 2 head 'Told' and its definition on 'told' |
| 0:58.4 | 7 | such as the chief operating officer saying claims are slow, | chief | `e2` | 0.6 | 0:58.2 | +0.19 | OK | Example card 'The chief operating officer says claims are slow.' on 'chief' |
| 1:04.4 | 8 | and we take it seriously without having checked it yet. | checked | `tag` | 0.5 | 1:04.3 | +0.08 | OK | Grey tag 'Not checked yet.' under the example on 'checked' |
| 1:06.1 | 9 | An assumption is something we treat as true that nobody has checked, | assumption | `c3` | 0.6 | 1:06.1 | -0.03 | OK | Column 3 head 'Assumed' and its definition on 'assumption' |
| 1:11.8 | 10 | such as every claim following the same path. | every claim | `e3` | 0.6 | 1:11.9 | -0.10 | OK | Example card 'Every claim follows the same path.' on 'every claim' |
| 1:16.3 | 11 | We keep the three apart, because a statement repeated in a meeting | apart | `div` | 0.8 | 1:16.2 | +0.10 | OK | Two dividers draw between the columns on 'apart' |
| 1:20.1 | 12 | can start to feel like an observation by the end of it. | feel like | `warn` | 0.6 | 1:20.1 | -0.00 | OK | A dotted arrow from the Told example toward Observed, with a yellow caution badge, on 'feel like' |
| 1:24.9 | 13 | On the insurer’s project, slow is something we were told. | slow | `ringT` | 0.6 | 1:25.0 | -0.06 | OK | A navy outline rings the Told example on 'slow' |
| 1:28.2 | 14 | It’s where the work starts, | starts (nudge -0.5 s) | `t1` | 0.6 | 1:28.2 | -0.00 | OK | Tile 'Slow is our starting point.' appears on 'starts' |
| 1:30.5 | 15 | and we don’t yet know what produces it. | know | `t2` | 0.6 | 1:30.2 | +0.26 | OK | Tile extends: 'Its cause is still unknown.' on 'know' |

## Scene 4: A symptom and its possible causes

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:35.2 | 1 | Slow is a symptom, a visible sign that something is wrong, | symptom | `sym` | 0.6 | 1:35.4 | -0.19 | OK | Symptom card 'Claims feel slow.' with a yellow caution badge on 'symptom' |
| 1:40.1 | 2 | and a cause is whatever produces it. | cause | `cause` | 0.6 | 1:40.0 | +0.09 | OK | An empty dashed 'Cause?' box appears to the right on 'cause' |
| 1:43.1 | 3 | The Five Whys is a questioning habit | five whys | `why5` | 0.6 | 1:43.1 | +0.03 | OK | Navy pill 'Five Whys' appears above on 'Five Whys' |
| 1:46.3 | 4 | from manufacturing problem-solving. | manufacturing | `mfg` | 0.6 | 1:46.3 | -0.01 | OK | Grey line 'A questioning habit from manufacturing.' under the pill on 'manufacturing' |
| 1:49.3 | 5 | We ask why, take the answer, and ask why again, | ask why | `w1` | 0.6 | 1:49.4 | -0.06 | OK | 'Why?' arrow and box 'Answer one' from the symptom on 'ask why'; 'Answer two' on 'again' |
| 1:52.9 | 5 | We ask why, take the answer, and ask why again, | again | `w2` | 0.6 | 1:52.8 | +0.08 | OK | 'Why?' arrow and box 'Answer one' from the symptom on 'ask why'; 'Answer two' on 'again' |
| 1:54.2 | 6 | to get past the first explanation we hear. | past | `w3` | 0.6 | 1:54.1 | +0.05 | OK | 'Answer three' and an arrow to the 'Cause?' box on 'past' |
| 1:57.2 | 7 | Five is a common starting point, never a required count. | five | `five` | 0.6 | 1:57.3 | -0.06 | OK | Caption 'Five is a common starting point.' on 'five' |
| 2:01.9 | 8 | A single chain of whys can oversimplify, though, | single chain | `chain` | 0.6 | 2:02.0 | -0.08 | OK | The chain of three boxes is outlined as one line on 'single chain'; a yellow caution badge and 'One line of reasons.' on 'oversimplify' |
| 2:03.8 | 8 | A single chain of whys can oversimplify, though, | oversimplify (nudge -0.4 s) | `over` | 0.5 | 2:03.8 | +0.00 | OK | The chain of three boxes is outlined as one line on 'single chain'; a yellow caution badge and 'One line of reasons.' on 'oversimplify' |
| 2:06.5 | 9 | since a slow claims process can have several causes at once. | since | `p2` | 0.5 | 2:06.5 | -0.06 | OK | Phase 1 fades out; the symptom card reappears with three branch lines drawing on 'several causes' |
| 2:08.8 | 9 | since a slow claims process can have several causes at once. | several causes | `br` | 1.2 | 2:08.5 | +0.31 | OK | Phase 1 fades out; the symptom card reappears with three branch lines drawing on 'several causes' |
| 2:15.0 | 10 | The habit of asking why stays; it just runs down several branches. | branches (nudge -0.3 s) | `whyL` | 0.6 | 2:15.0 | -0.00 | OK | 'Why?' labels appear on the three branches on 'branches' |
| 2:17.0 | 11 | For illustration only, claims might wait for a second review, | illustration | `ill` | 0.5 | 2:17.1 | -0.18 | OK | Grey 'Illustrative' pill; branch 1 box 'Wait for a second review' on 'second review' |
| 2:20.4 | 11 | For illustration only, claims might wait for a second review, | second review | `b1` | 0.6 | 2:20.2 | +0.12 | OK | Grey 'Illustrative' pill; branch 1 box 'Wait for a second review' on 'second review' |
| 2:22.2 | 12 | wait for documents from the claimant, | documents | `b2` | 0.6 | 2:22.3 | -0.08 | OK | Branch 2 box 'Wait for documents from the claimant' on 'documents' |
| 2:24.3 | 13 | or queue while a file passes between teams. | queue | `b3` | 0.6 | 2:24.4 | -0.11 | OK | Branch 3 box 'Queue between teams' on 'queue' |
| 2:29.8 | 14 | Every answer to a why is a hypothesis, | hypothesis (nudge -0.4 s) | `hyp` | 0.5 | 2:29.8 | -0.00 | OK | A 'Hypothesis' tag appears on each branch box on 'hypothesis' |
| 2:32.2 | 15 | and it needs evidence of its own before we ask the next why. | evidence | `ev` | 0.6 | 2:32.3 | -0.06 | OK | Tile 'Each branch needs its own evidence.' under the branches on 'evidence' |

## Scene 5: A hypothesis that can be wrong

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:41.2 | 1 | One branch is worth writing out in full as a hypothesis, | hypothesis (nudge -0.4 s) | `form` | 0.7 | 2:41.2 | -0.00 | OK | A form card with the head 'Hypothesis' appears on 'hypothesis' |
| 2:43.0 | 2 | a proposed explanation that evidence can check. | proposed | `sub` | 0.6 | 2:43.1 | -0.10 | OK | Form subtitle 'A proposed explanation we can test.' on 'proposed' |
| 2:48.3 | 3 | Suppose, for illustration only, that the chief operating officer | illustration (nudge +0.5 s) | `stamp` | 0.5 | 2:48.3 | -0.00 | OK | Grey stamp 'Illustrative' on the form on 'illustration' |
| 2:52.3 | 4 | mentioned a review stage when we asked about delays. | review stage | `r1` | 0.6 | 2:52.4 | -0.07 | OK | Row 'Told' fills: 'The chief operating officer mentions a review stage.' on 'review stage' |
| 2:59.1 | 5 | Our proposal is that claims wait for a second review before payment. | second review | `r2` | 0.6 | 2:59.0 | +0.12 | OK | Row 'Proposed cause' fills: 'Claims wait for a second review before payment.' on 'second review' |
| 3:04.3 | 6 | Writing it well means saying what would support it | support | `l3` | 0.5 | 3:04.1 | +0.18 | OK | Empty row label 'Would support' appears on 'support' |
| 3:05.7 | 7 | and what would challenge it. | challenge | `l4` | 0.5 | 3:05.5 | +0.26 | OK | Empty row label 'Would challenge' appears on 'challenge' |
| 3:07.9 | 8 | Claims waiting longest at that review would support it, | longest | `r3` | 0.6 | 3:08.0 | -0.10 | OK | Support row fills 'Claims wait longest at that review.' on 'longest' |
| 3:12.6 | 9 | once we can see how long each stage takes. | each stage | `ev` | 0.6 | 3:12.4 | +0.13 | OK | Card 'Evidence needed / Time at each stage' joins the support row on 'each stage' |
| 3:16.0 | 10 | A long wait at another stage would challenge it, | another stage (nudge +0.4 s) | `r4` | 0.6 | 3:16.0 | +0.00 | OK | Challenge row fills 'A long wait at another stage.' on 'another stage' |
| 3:20.6 | 11 | and so would a review that turns out to be quick. | quick (nudge -0.5 s) | `r4b` | 0.5 | 3:20.6 | -0.00 | OK | Second line 'Or a review that is quick.' on 'quick' |
| 3:25.9 | 12 | We also write down how confident we are, and here it’s low, | low (nudge -0.4 s) | `conf` | 0.6 | 3:25.9 | +0.00 | OK | Confidence row: a three-step meter fills one step, yellow, 'Low' on 'low' |
| 3:27.3 | 13 | since one conversation produced it. | one conversation | `why` | 0.6 | 3:27.3 | -0.04 | OK | Grey reason 'One conversation produced it.' on 'one conversation' |
| 3:32.2 | 14 | A hypothesis no evidence could challenge tells us nothing, | challenge | `oRef` | 0.5 | 3:32.4 | -0.18 | OK | The challenge row is outlined in navy on 'challenge' |
| 3:36.0 | 15 | and one that sounds certain is a conclusion we haven’t earned. | certain | `oConf` | 0.5 | 3:35.8 | +0.15 | OK | The Confidence row is outlined in navy on 'certain' |
| 3:41.7 | 16 | Until that evidence is in, it isn’t a finding, | finding (nudge -0.4 s) | `nf` | 0.6 | 3:41.7 | -0.00 | OK | Yellow caution tile 'Not a finding yet.' appears under the form on 'finding' |
| 3:45.2 | 17 | and we never report it as the cause. | the cause | `cRing` | 0.6 | 3:44.9 | +0.28 | OK | The 'Proposed cause' row takes a yellow outline on 'the cause' |

## Scene 6: The baseline we ask for

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:49.5 | 1 | Evidence needs a starting point, and in delivery work | starting point | `path` | 1 | 3:49.4 | +0.18 | OK | An illustrative claim path of four stages draws on 'starting point' |
| 3:54.1 | 2 | that starting point is called a baseline, | baseline (nudge -0.5 s) | `base` | 0.6 | 3:54.1 | -0.03 | OK | Navy pill 'Baseline' on 'baseline' |
| 3:57.0 | 3 | how the process performs today, measured before anything changes. | today (nudge -0.3 s) | `def` | 0.6 | 3:57.0 | +0.06 | OK | Sentence 'How the process performs today, before any change.' on 'today' |
| 4:03.0 | 4 | For the review hypothesis, we’d ask the insurer | ask | `ask` | 0.6 | 4:03.1 | -0.15 | OK | Head 'Ask the insurer for' appears on 'ask' |
| 4:04.5 | 5 | for the time each claim spends at every stage, | time (nudge -0.3 s) | `i1` | 0.6 | 4:04.4 | +0.07 | OK | Item 1 'Time at each stage' on 'time'; a '? days' marker under each stage on 'every stage' |
| 4:07.2 | 5 | for the time each claim spends at every stage, | every stage | `marks` | 0.6 | 4:07.0 | +0.17 | OK | Item 1 'Time at each stage' on 'time'; a '? days' marker under each stage on 'every stage' |
| 4:10.1 | 6 | from the first report to payment. | payment | `brk` | 0.8 | 4:09.8 | +0.29 | OK | A bracket under the path from 'Reported' to 'Paid' on 'payment' |
| 4:12.7 | 7 | It should come split by claim type, | claim type | `i2` | 0.6 | 4:12.6 | +0.18 | OK | Item 2 'Split by claim type' on 'claim type' |
| 4:14.3 | 8 | since a simple claim and a disputed one rarely move at the same speed, | simple | `i2b` | 0.6 | 4:14.2 | +0.16 | OK | Item 2 sentence 'Simple and disputed claims rarely move at the same speed.' on 'simple' |
| 4:20.4 | 9 | and it should cover recent months, from the insurer’s own records. | recent | `i3` | 0.6 | 4:20.2 | +0.24 | OK | Item 3 'A recent period' on 'recent' |
| 4:24.4 | 10 | We don’t guess these numbers, | guess | `pulse` | 0.6 | 4:24.5 | -0.07 | OK | The '? days' markers pulse once, outlined in yellow, on 'guess' |
| 4:26.3 | 11 | and no figure reaches the client until their records supply it. | no figure | `t1` | 0.6 | 4:26.4 | -0.13 | OK | Tile 'No figure until the records supply one.' on 'no figure' |
| 4:32.5 | 12 | If the records don’t exist, collecting them is the first job. | collecting | `t2` | 0.6 | 4:32.7 | -0.19 | OK | Tile second sentence 'Missing records are collected first.' on 'collecting' |
| 4:35.5 | 13 | Without a baseline, a later report that claims got faster is a story, | without | `p2` | 0.5 | 4:35.6 | -0.06 | OK | Phase change: boxes 'Before, Never measured.' and 'After, Reported as faster.' with an arrow between, on 'faster' |
| 4:38.8 | 13 | Without a baseline, a later report that claims got faster is a story, | faster (nudge -0.3 s) | `ba` | 0.7 | 4:38.8 | -0.02 | OK | Phase change: boxes 'Before, Never measured.' and 'After, Reported as faster.' with an arrow between, on 'faster' |
| 4:42.4 | 14 | since nobody can say what they got faster than. | faster than (nudge -0.4 s) | `q` | 0.6 | 4:42.5 | -0.05 | OK | 'Faster than what?' appears under the boxes with a caution badge on the Before box on 'faster than' |

## Scene 7: Another team’s guess about a slow step

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:46.0 | 1 | A government team in the United Kingdom made the same kind of guess | government | `gov` | 0.6 | 4:46.1 | -0.17 | OK | Navy pill 'UK government team' on 'government' |
| 4:50.5 | 2 | about a different process, and published what happened to it. | different process | `proc` | 0.6 | 4:50.4 | +0.04 | OK | Grey line 'Temporary accommodation for households' on 'different process' |
| 4:54.7 | 3 | In December twenty twenty-six, the Local AI Incubation team | december | `date` | 0.6 | 4:54.7 | -0.05 | OK | Date chip '11 December 2026' on 'December' |
| 4:59.2 | 4 | in the Ministry of Housing, Communities and Local Government | ministry | `team` | 0.6 | 4:59.2 | +0.03 | OK | Team line 'Local AI Incubation team, MHCLG' on 'Ministry' |
| 5:05.4 | 5 | reported interviews and a survey with nine local housing authorities, | nine | `nine` | 0.6 | 5:05.4 | +0.01 | OK | Counter '9 local housing authorities' on 'nine' |
| 5:08.8 | 6 | run in June and July twenty twenty-six. | june | `june` | 0.6 | 5:08.8 | +0.02 | OK | Chip 'Interviews and a survey, June and July 2026' on 'June' |
| 5:12.1 | 7 | The team had assumed that matching a household to a property | the team | `p2` | 0.45 | 5:12.1 | -0.06 | OK | Phase 1 shrinks away; card 'Assumed' with its sentence on 'assumed' |
| 5:12.8 | 7 | The team had assumed that matching a household to a property | assumed | `asm` | 0.6 | 5:12.7 | +0.10 | OK | Phase 1 shrinks away; card 'Assumed' with its sentence on 'assumed' |
| 5:16.5 | 8 | was the slow, error-prone step in temporary accommodation. | slow | `slow` | 0.5 | 5:16.3 | +0.17 | OK | 'Slow step' highlight under the Assumed card on 'slow' |
| 5:22.3 | 9 | That turned out to be only partly true. | partly (nudge -0.4 s) | `found` | 0.6 | 5:22.3 | +0.00 | OK | Card 'Found' with a half-filled meter 'Partly held' on 'partly' |
| 5:25.9 | 10 | Matching was mainly a problem at scale, | scale (nudge -0.5 s) | `f1` | 0.6 | 5:25.9 | +0.04 | OK | Found line 'Matching was slow mainly at scale.' on 'scale' |
| 5:29.4 | 11 | and for many authorities it wasn’t the main pain point. | main pain point (nudge -0.4 s) | `f2` | 0.6 | 5:29.4 | -0.00 | OK | Grey line 'For many authorities, not the main pain point.' on 'main pain point' |
| 5:31.7 | 12 | Fragmented systems, patchy property data and heavy paperwork | fragmented | `ch1` | 0.5 | 5:31.7 | -0.06 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:33.5 | 12 | Fragmented systems, patchy property data and heavy paperwork | patchy (nudge +0.3 s) | `ch2` | 0.5 | 5:33.5 | +0.01 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:35.6 | 12 | Fragmented systems, patchy property data and heavy paperwork | paperwork | `ch3` | 0.5 | 5:35.9 | -0.24 | OK | Three chips: 'Fragmented systems' on 'fragmented', 'Patchy property data' on 'patchy', 'Heavy paperwork' on 'paperwork' |
| 5:37.1 | 13 | were all confirmed as obstacles. | confirmed | `ticks` | 0.5 | 5:37.1 | +0.01 | OK | Green ticks on the three chips on 'confirmed' |
| 5:39.7 | 14 | The interviews separated the part of the guess | interviews | `arr` | 0.8 | 5:39.7 | -0.03 | OK | An arrow 'Interviews' draws from Assumed to Found on 'interviews' |
| 5:42.3 | 15 | that held from the part that didn’t. | held | `held` | 0.5 | 5:42.2 | +0.01 | OK | The meter's held half glows on 'held' |
| 5:45.2 | 16 | Our second review for the insurer is in that position now, | second review | `t1` | 0.6 | 5:45.3 | -0.08 | OK | Tile 'The insurer's second review' appears under the cards on 'second review' |
| 5:50.7 | 17 | a reasonable guess still waiting for its evidence. | waiting | `t2` | 0.6 | 5:50.8 | -0.15 | OK | Tile extends: 'is a reasonable guess still waiting for evidence.' on 'waiting' |

## Scene 8: What we do not know yet

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:57.5 | 1 | Whatever we haven’t established goes on a list of open questions, | open questions (nudge -0.4 s) | `i1` | 0.6 | 5:57.5 | +0.00 | OK | Chip 1 and head 'Open questions' on 'open questions' |
| 5:59.8 | 2 | each with the reason it matters and the person who could answer it. | reason | `why` | 0.6 | 5:59.6 | +0.18 | OK | Two field tags 'Why it matters' on 'reason' and 'Who can answer' on 'person' |
| 6:01.3 | 2 | each with the reason it matters and the person who could answer it. | person | `who` | 0.6 | 6:01.2 | +0.08 | OK | Two field tags 'Why it matters' on 'reason' and 'Who can answer' on 'person' |
| 6:06.3 | 3 | For the insurer, one open question is whether handling times | handling times | `q` | 0.6 | 6:06.5 | -0.22 | OK | Question card 'Are handling times recorded at every stage?' on 'handling times' |
| 6:07.6 | 4 | are recorded at every stage, | recorded | `v1` | 0.6 | 6:07.5 | +0.10 | OK | Field 'Why it matters' fills 'The baseline depends on it.' on 'recorded' |
| 6:11.4 | 5 | and someone who runs the claims system could answer it. | claims system | `v2` | 0.6 | 6:11.2 | +0.19 | OK | Field 'Who can answer' fills 'Whoever runs the claims system.' on 'claims system' |
| 6:14.1 | 6 | We keep assumptions on the same list, marked as assumptions, | assumptions | `i2` | 0.6 | 6:14.1 | +0.07 | OK | Chip 2 and head 'Assumptions'; card 'Every claim follows the same path.' with a grey 'Assumption' tag on 'assumptions' |
| 6:19.5 | 7 | so nobody mistakes them for findings. | findings (nudge -0.4 s) | `warn` | 0.5 | 6:19.5 | +0.04 | OK | Yellow caution badge on the tag on 'findings' |
| 6:21.2 | 8 | A stakeholder is anyone at the client whose work or decisions | a stakeholder | `p2` | 0.4 | 6:21.3 | -0.06 | OK | Phase change: chip 3 and head 'A summary to rely on'; a person figure 'Stakeholder' on 'stakeholder' |
| 6:22.2 | 8 | A stakeholder is anyone at the client whose work or decisions | anyone | `person` | 0.6 | 6:22.2 | -0.01 | OK | Phase change: chip 3 and head 'A summary to rely on'; a person figure 'Stakeholder' on 'stakeholder' |
| 6:27.3 | 9 | the project affects, and a discovery summary they can rely on | discovery summary (nudge +0.3 s) | `doc` | 0.6 | 6:27.3 | -0.01 | OK | A summary document appears, with an arrow from it to the stakeholder, on 'discovery summary' |
| 6:31.3 | 10 | carries three things: the hypothesis and the evidence it still needs, | hypothesis | `s1` | 0.6 | 6:31.5 | -0.19 | OK | Section 1 'Hypothesis and evidence needed' fills on 'hypothesis' |
| 6:35.3 | 11 | the facts about the client that we have verified, | facts | `s2` | 0.6 | 6:35.4 | -0.09 | OK | Section 2 'Verified facts' fills on 'facts' |
| 6:38.4 | 12 | and the questions that are still open. | questions | `s3` | 0.6 | 6:38.3 | +0.10 | OK | Section 3 'Open questions' fills on 'questions' |
| 6:41.9 | 13 | Anything we cannot trace to a person, a file or a measurement | trace | `rule` | 0.6 | 6:41.6 | +0.26 | OK | Rule line 'Every line traces to a person, a file or a measurement.' on 'trace' |
| 6:47.9 | 14 | stays out of it, so its readers can see what is solid, | solid | `ok` | 0.5 | 6:47.6 | +0.29 | OK | Section 2 gets a green tick on 'solid' |
| 6:49.4 | 15 | what is still a guess, and what we will do next to firm it up. | guess | `g` | 0.5 | 6:49.2 | +0.18 | OK | Section 1 gets a yellow badge on 'guess'; section 3 an arrow 'Next' on 'next' |
| 6:51.0 | 15 | what is still a guess, and what we will do next to firm it up. | next | `next` | 0.6 | 6:50.7 | +0.31 | OK | Section 1 gets a yellow badge on 'guess'; section 3 an arrow 'Next' on 'next' |

## Scene 9: Where a language model helps

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:55.7 | 1 | A language model can help us prepare for discovery | help | `help` | 0.6 | 6:55.7 | -0.01 | OK | Model figure in the centre and the 'Helps' card head on 'help' |
| 6:58.0 | 2 | and process what we collect. | process | `sub` | 0.6 | 6:58.0 | +0.05 | OK | Card subtitle 'Preparing and processing' on 'process' |
| 7:01.1 | 3 | It can draft interview questions for us to edit, | draft | `h1` | 0.5 | 7:01.1 | +0.02 | OK | Helps item 'Drafts questions for us to edit.' on 'draft' |
| 7:04.4 | 4 | point out gaps in our notes, summarise a transcript, | gaps | `h2` | 0.5 | 7:04.4 | +0.03 | OK | Items 'Points out gaps in our notes.' on 'gaps' and 'Summarises a transcript.' on 'summarise' |
| 7:05.9 | 4 | point out gaps in our notes, summarise a transcript, | summarise | `h3` | 0.5 | 7:05.9 | -0.06 | OK | Items 'Points out gaps in our notes.' on 'gaps' and 'Summarises a transcript.' on 'summarise' |
| 7:08.2 | 5 | and propose hypotheses worth testing. | propose | `h4` | 0.5 | 7:08.2 | +0.03 | OK | Item 'Suggests hypotheses to test.' on 'propose' |
| 7:11.4 | 6 | It cannot replace the conversations, | cannot | `cant` | 0.6 | 7:11.5 | -0.05 | OK | The 'Cannot' card head and item 'It cannot hold the conversations for us.' on 'cannot' |
| 7:14.8 | 7 | since it knows nothing about this insurer beyond what we give it. | knows nothing | `c2` | 0.6 | 7:14.7 | +0.04 | OK | Item 'It knows this insurer only through what we give it.' on 'knows nothing' |
| 7:22.8 | 8 | If we ask it why insurance claims are slow, it returns a fluent list | fluent list | `gen` | 0.6 | 7:22.7 | +0.08 | OK | A card 'Common causes, in general' appears under the model on 'fluent list' |
| 7:24.9 | 9 | of causes that are common across the industry, | common | `genL` | 0.6 | 7:24.6 | +0.24 | OK | Three grey lines fill the card on 'common' |
| 7:28.6 | 10 | and a general cause is no evidence about this claims process. | no evidence | `stop` | 0.5 | 7:28.6 | -0.08 | OK | Red stop badge on the card on 'no evidence' |
| 7:34.1 | 11 | So every suggestion becomes a candidate to test, | candidate | `take` | 0.6 | 7:33.8 | +0.27 | OK | Takeaway tile first sentence appears on 'candidate' |
| 7:37.6 | 12 | we check what a transcript summary left out, | left out (nudge -0.5 s) | `chk` | 0.6 | 7:37.6 | +0.00 | OK | A small 'Check what was left out' chip under the Helps card on 'left out' |
| 7:40.7 | 13 | and we ask what the client allows us to send to a model, | allows | `lock` | 0.6 | 7:40.6 | +0.09 | OK | A padlock appears at the start of the takeaway tile on 'allows' |
| 7:44.2 | 14 | since interview notes can be confidential. | confidential (nudge -0.3 s) | `conf` | 0.5 | 7:44.2 | -0.00 | OK | A navy ring closes round the padlock on 'confidential' |

## Scene 10: Discovery answers become a prompt

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:49.6 | 1 | Once that’s settled, what we gathered feeds a prompt, | gathered | `stack` | 0.7 | 7:49.5 | +0.14 | OK | Stack of discovery material at the left on 'gathered'; empty prompt frame at the right on 'prompt' |
| 7:50.4 | 1 | Once that’s settled, what we gathered feeds a prompt, | prompt (nudge -0.3 s) | `frame` | 0.6 | 7:50.4 | -0.00 | OK | Stack of discovery material at the left on 'gathered'; empty prompt frame at the right on 'prompt' |
| 7:51.7 | 2 | the instructions we give a model when it does part of the work. | instructions | `cap` | 0.6 | 7:51.8 | -0.03 | OK | Prompt frame caption 'Instructions to a model' on 'instructions' |
| 7:55.8 | 3 | The goal comes from what the client wants to happen, | goal | `goal` | 0.8 | 7:55.8 | -0.06 | OK | Arrow and prompt section 'Goal' on 'goal' |
| 8:01.1 | 4 | and for the insurer that means claims that move faster. | faster (nudge -0.6 s) | `gv` | 0.6 | 8:01.1 | -0.00 | OK | Goal section fills 'Claims that move faster.' on 'faster' |
| 8:02.9 | 5 | The context comes from what we have checked, | context | `ctx` | 0.8 | 8:02.9 | -0.07 | OK | Arrow and section 'Context' on 'context' |
| 8:05.6 | 6 | the facts about the claims process, the hypothesis and its confidence, | facts | `f1` | 0.5 | 8:05.7 | -0.02 | OK | Context chips 'Verified facts' on 'facts' and 'Hypothesis, low confidence' on 'hypothesis' |
| 8:08.1 | 6 | the facts about the claims process, the hypothesis and its confidence, | hypothesis | `f2` | 0.5 | 8:08.0 | +0.08 | OK | Context chips 'Verified facts' on 'facts' and 'Hypothesis, low confidence' on 'hypothesis' |
| 8:10.7 | 7 | the open questions, and the files that bear on them. | open questions | `f3` | 0.5 | 8:10.8 | -0.14 | OK | Chips 'Open questions' on 'open questions' and 'Relevant files' on 'files' |
| 8:12.2 | 7 | the open questions, and the files that bear on them. | files | `f4` | 0.5 | 8:12.3 | -0.08 | OK | Chips 'Open questions' on 'open questions' and 'Relevant files' on 'files' |
| 8:15.6 | 8 | The definition of success comes from the measures we agreed, | success | `suc` | 0.8 | 8:15.3 | +0.32 | OK | Arrow and section 'Success' on 'success' |
| 8:19.5 | 9 | starting from the baseline we asked for. | baseline (nudge -0.6 s) | `sv` | 0.6 | 8:19.5 | -0.01 | OK | Success fills 'Measured against the baseline.' on 'baseline' |
| 8:25.2 | 10 | A model cannot supply what the client never told us, | never told | `slot` | 0.6 | 8:25.1 | +0.14 | OK | A grey dashed slot 'What the client never told us' appears under the prompt on 'never told' |
| 8:29.0 | 11 | so a thin interview produces a thin prompt, | thin prompt | `foot` | 0.6 | 8:28.6 | +0.34 | OK | Footer sentence 'A thin interview produces a thin prompt.' on 'thin prompt' |
| 8:30.3 | 12 | however well that prompt is written. | however | `pulse` | 0.6 | 8:30.3 | -0.06 | OK | The empty slot pulses once, yellow outline, on 'however' |
| 8:33.2 | 13 | A hypothesis, the evidence it needs and a baseline to ask for | a hypothesis | `o1` | 0.5 | 8:33.3 | -0.06 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 8:35.0 | 13 | A hypothesis, the evidence it needs and a baseline to ask for | evidence (nudge +0.4 s) | `o2` | 0.5 | 8:35.0 | -0.00 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 8:36.5 | 13 | A hypothesis, the evidence it needs and a baseline to ask for | baseline | `o3` | 0.5 | 8:36.7 | -0.21 | OK | The three filled sections take a blue outline in turn on 'hypothesis', 'evidence', 'baseline' |
| 8:39.8 | 14 | write most of the prompt before anyone types a word. | before anyone | `tick` | 0.5 | 8:39.8 | +0.03 | OK | Green tick on the prompt frame on 'before anyone types' |
