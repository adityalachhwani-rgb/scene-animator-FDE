# Narration-to-animation synchronization matrix: Segment 6

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment6_video.html`. Total runtime 8:37.5. Anchors checked: 145. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 17.1 | 13.656 | 5 | OK |  |
| 2 | s02 | 19.1 | 15.432 | 5 | OK |  |
| 3 | s03 | 63.1 | 56.448 | 15 | OK |  |
| 4 | s04 | 53.5 | 47.136 | 14 | OK |  |
| 5 | s05 | 86.6 | 78.696 | 20 | OK |  |
| 6 | s06 | 72.7 | 64.416 | 20 | OK |  |
| 7 | s07 | 82.6 | 72.6 | 21 | OK |  |
| 8 | s08 | 63.8 | 55.248 | 17 | OK |  |
| 9 | s09 | 58.9 | 51.6 | 16 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 3:46.6 | 5 | `conf` | confirmed | +0.40 |
| 5:09.1 | 6 | `tick` | same way | +0.39 |
| 4:46.0 | 6 | `sup` | supports | +0.38 |
| 6:27.2 | 7 | `inc` | fell short | +0.37 |
| 3:17.9 | 5 | `hR` | south africa | -0.36 |
| 4:06.8 | 6 | `hi` | half right | +0.35 |
| 5:27.6 | 7 | `legA` | three labels | +0.35 |
| 0:14.7 | 1 | `c3` | unsupported | +0.34 |
| 1:45.0 | 4 | `files` | files | +0.33 |
| 5:34.7 | 7 | `r2` | two match | +0.32 |

## Scene 1: Why a Fluent Answer Can Still Be Wrong

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.0 | 1 | The summary is illustrative, and its three sentences | summary | `card` | 0.7 | 0:01.0 | -0.02 | OK | The summary card fades in with its tag 'Model answer, hypothetical' on 'summary'; grey 'Illustrative' pill on 'illustrative'; the three sentences settle in on 'three sentences' |
| 0:02.2 | 1 | The summary is illustrative, and its three sentences | illustrative (nudge +0.3 s) | `ill` | 0.5 | 0:02.3 | -0.11 | OK | The summary card fades in with its tag 'Model answer, hypothetical' on 'summary'; grey 'Illustrative' pill on 'illustrative'; the three sentences settle in on 'three sentences' |
| 0:03.8 | 1 | The summary is illustrative, and its three sentences | three sentences (nudge +0.2 s) | `sents` | 0.8 | 0:03.9 | -0.11 | OK | The summary card fades in with its tag 'Model answer, hypothetical' on 'summary'; grey 'Illustrative' pill on 'illustrative'; the three sentences settle in on 'three sentences' |
| 0:05.1 | 2 | make four statements that all sound settled. | four statements | `under` | 0.9 | 0:05.2 | -0.14 | OK | Four thin underlines draw under the four statements on 'four statements' |
| 0:09.6 | 3 | Before anyone acts on it, | acts | `q` | 0.6 | 0:09.4 | +0.15 | OK | The pill 'Which parts are true?' rises under the card on 'acts' |
| 0:11.7 | 4 | we want to know which are correct, which are wrong, | correct (nudge -0.5 s) | `c1` | 0.5 | 0:11.7 | +0.01 | OK | Chips 'Correct?' on 'correct' and 'Wrong?' on 'wrong' |
| 0:12.7 | 4 | we want to know which are correct, which are wrong, | wrong (nudge -0.5 s) | `c2` | 0.5 | 0:13.0 | -0.24 | OK | Chips 'Correct?' on 'correct' and 'Wrong?' on 'wrong' |
| 0:14.7 | 5 | and which are unsupported. | unsupported | `c3` | 0.5 | 0:14.4 | +0.34 | OK | Chip 'Unsupported?' on 'unsupported' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:17.9 | 1 | That takes exact words for what goes wrong, | that takes | `intro` | 0.6 | 0:18.0 | -0.11 | OK | Intro line; chip 1 and item 1 on 'exact words' |
| 0:18.5 | 1 | That takes exact words for what goes wrong, | exact words | `i1` | 0.6 | 0:18.4 | +0.10 | OK | Intro line; chip 1 and item 1 on 'exact words' |
| 0:21.2 | 2 | and two cases show what skipping the check costs. | two cases | `i2` | 0.6 | 0:21.5 | -0.24 | OK | Chip 2 and item 2 on 'two cases' |
| 0:25.6 | 3 | Then we split this summary, | split | `i3` | 0.6 | 0:25.4 | +0.22 | OK | Chip 3 and item 3 on 'split' |
| 0:28.0 | 4 | check it both ways against verified facts, | both ways | `p3` | 0.5 | 0:27.9 | +0.12 | OK | Pill 'Both directions' under item 3 on 'both ways' |
| 0:32.4 | 5 | and weigh a gold set’s limits beside software testing. | limits | `i4` | 0.6 | 0:32.1 | +0.30 | OK | Chip 4 and item 4 on 'limits'; a spine draws down through the four chips on 'software testing' |
| 0:33.4 | 5 | and weigh a gold set’s limits beside software testing. | software testing | `spine` | 1 | 0:33.1 | +0.26 | OK | Chip 4 and item 4 on 'limits'; a spine draws down through the four chips on 'software testing' |

## Scene 3: Three words for checking output

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:37.0 | 1 | A hallucination is a statement a model produces that reads fluently | hallucination | `h1` | 0.5 | 0:37.1 | -0.11 | OK | Column 1 head 'Hallucination' on 'hallucination' |
| 0:42.4 | 2 | and is wrong, or reads fluently with nothing verified behind it. | wrong | `b1` | 0.6 | 0:42.3 | +0.07 | OK | Body 'A fluent statement that is wrong or unsupported.' on 'wrong' |
| 0:48.0 | 3 | A survey published in twenty twenty-three by researchers | survey | `src` | 0.5 | 0:48.1 | -0.14 | OK | Source chip 'Survey, November 2023' on 'survey' |
| 0:55.1 | 4 | at the Harbin Institute of Technology and Huawei separates two kinds: | two kinds (nudge -0.6 s) | `slots` | 0.6 | 0:55.1 | -0.00 | OK | Two empty kind slots on 'two kinds' |
| 0:57.5 | 5 | answers that conflict with facts about the world, | conflict | `k1` | 0.6 | 0:57.4 | +0.13 | OK | Kind 1 'Conflicts with world facts' on 'conflict' |
| 1:01.2 | 6 | and answers that drift from the instructions | drift | `k2` | 0.6 | 1:01.2 | -0.03 | OK | Kind 2 'Drifts from what we supplied' on 'drift' |
| 1:03.3 | 7 | or the material we supplied. | material | `pg` | 0.5 | 1:03.2 | +0.09 | OK | A small page icon joins kind 2 on 'material' |
| 1:05.6 | 8 | The second kind matters most on client work, because we hand the model | second kind | `ring` | 0.5 | 1:05.6 | -0.00 | OK | Kind 2 takes a navy outline on 'second kind' |
| 1:12.3 | 9 | the client’s files and expect it to stay inside them. | stay inside | `risk` | 0.5 | 1:12.3 | +0.06 | OK | Caption under kind 2, 'Our usual risk.', on 'stay inside' |
| 1:14.3 | 10 | A gold set is a collection of facts about the client, | gold set | `h2` | 0.5 | 1:14.4 | -0.11 | OK | Column 2 head 'Gold set' on 'gold set'; four fact lines on 'facts' |
| 1:16.1 | 10 | A gold set is a collection of facts about the client, | facts | `facts` | 0.6 | 1:15.8 | +0.23 | OK | Column 2 head 'Gold set' on 'gold set'; four fact lines on 'facts' |
| 1:18.1 | 11 | each checked by someone who knows the client’s files, | checked | `ticks` | 0.6 | 1:18.2 | -0.05 | OK | Ticks land on the four fact lines on 'checked' |
| 1:22.6 | 12 | and kept as the standard we measure answers against. | standard | `b2` | 0.6 | 1:22.4 | +0.14 | OK | Body 'Verified facts, kept as the standard.' on 'standard' |
| 1:25.6 | 13 | An atomic fact is one small statement that we can check on its own, | atomic fact | `h3` | 0.5 | 1:25.6 | -0.03 | OK | Column 3 head 'Atomic fact' on 'atomic fact'; body on 'one small' |
| 1:27.2 | 13 | An atomic fact is one small statement that we can check on its own, | one small (nudge +0.5 s) | `b3` | 0.6 | 1:27.3 | -0.04 | OK | Column 3 head 'Atomic fact' on 'atomic fact'; body on 'one small' |
| 1:31.3 | 14 | such as who approves a payment. | who approves | `ex` | 0.6 | 1:31.3 | -0.06 | OK | Example tag 'Who approves a payment' on 'who approves' |
| 1:33.4 | 15 | Together they let us say exactly how an answer went wrong. | together | `all` | 0.6 | 1:33.5 | -0.06 | OK | The three heads take a blue outline on 'together' |

## Scene 4: Likely words and true statements

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:41.7 | 1 | Why would a model write a fraud panel into the summary | fraud panel | `sent` | 0.6 | 1:41.7 | +0.00 | OK | Card 1: the sentence 'Every claim is also reviewed by a fraud panel.' on 'fraud panel' |
| 1:45.0 | 2 | when the insurer’s files never mention one? | files | `files` | 0.6 | 1:44.7 | +0.33 | OK | Card 2 shell with the insurer's files on 'files'; 'No fraud panel in the files.' on 'never mention' |
| 1:45.5 | 2 | when the insurer’s files never mention one? | never mention | `none` | 0.5 | 1:45.4 | +0.06 | OK | Card 2 shell with the insurer's files on 'files'; 'No fraud panel in the files.' on 'never mention' |
| 1:48.7 | 3 | A model writes the likeliest next words, | likeliest | `hL` | 0.5 | 1:48.5 | +0.26 | OK | Card 1 head 'Likely words' on 'likeliest' |
| 1:53.4 | 4 | and likelihood measures how well words fit | fit | `meter` | 0.9 | 1:53.3 | +0.05 | OK | A fit meter fills on 'fit' |
| 1:54.0 | 5 | what usually comes next in text like this. | usually | `fitL` | 0.5 | 1:54.1 | -0.04 | OK | Label 'Fits the usual pattern.' on 'usually' |
| 2:00.4 | 6 | The sentence sounds like claims handling in general, so it fits. | fits (nudge -0.7 s) | `tick` | 0.5 | 2:00.4 | -0.00 | OK | Green tick on the meter on 'fits' |
| 2:02.1 | 7 | Truth for this insurer is a separate matter, | truth | `hR` | 0.5 | 2:02.1 | -0.06 | OK | Card 2 head 'True for this insurer' on 'truth' |
| 2:07.8 | 8 | and only the insurer’s files and its people can settle it. | people | `person` | 0.5 | 2:07.7 | +0.03 | OK | A person joins the files on 'people' |
| 2:11.9 | 9 | The gap widens when the files are silent, | silent (nudge -0.5 s) | `silent` | 0.5 | 2:11.9 | +0.02 | OK | The files fade to grey; 'The files are silent.' on 'silent' |
| 2:15.7 | 10 | and the model fills the silence with something plausible | plausible | `plaus` | 0.5 | 2:15.5 | +0.21 | OK | Chip 'Plausible filler.' drops into the gap on 'plausible' |
| 2:17.5 | 11 | unless our prompt allowed it to say the files don’t cover the point. | allowed | `nf` | 0.5 | 2:17.6 | -0.04 | OK | Chip 'It may say the files are silent.' replaces it on 'allowed' |
| 2:21.6 | 12 | A confident tone, then, tells us nothing about accuracy, | confident tone | `p2` | 0.6 | 2:21.6 | -0.08 | OK | Cards fade; two bars, 'Confidence' full and 'Accuracy' unknown, on 'confident tone' and 'accuracy' |
| 2:25.1 | 12 | A confident tone, then, tells us nothing about accuracy, | accuracy | `acc` | 0.6 | 2:24.9 | +0.20 | OK | Cards fade; two bars, 'Confidence' full and 'Accuracy' unknown, on 'confident tone' and 'accuracy' |
| 2:27.8 | 13 | and a fluent answer stays a guess until someone checks it | guess | `take` | 0.6 | 2:27.8 | -0.02 | OK | Takeaway tile on 'guess' |
| 2:30.8 | 14 | against something known. | known | `known` | 0.5 | 2:30.5 | +0.28 | OK | A tick joins the tile on 'known' |

## Scene 5: What unchecked output cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:35.0 | 1 | That gap has already cost people money and standing. | cost | `lab` | 0.5 | 2:34.7 | +0.26 | OK | Grey label 'What the sources confirm' on 'cost' |
| 2:37.9 | 2 | In February twenty twenty-six the United States Court of Appeals | february | `hL` | 0.5 | 2:38.0 | -0.11 | OK | Card 1 head 'Tenth Circuit, 9 February 2026' on 'February' |
| 2:45.1 | 3 | for the Tenth Circuit ruled in Amarsingh against Frontier Airlines. | frontier | `l0` | 0.5 | 2:44.8 | +0.30 | OK | Line 'Amarsingh v. Frontier Airlines.' on 'Frontier' |
| 2:48.1 | 4 | The appellant, an attorney representing herself, submitted arguments | attorney | `l1` | 0.5 | 2:48.2 | -0.14 | OK | Line 'The appellant represented herself.' on 'attorney' |
| 2:52.2 | 5 | that cited seven cases the court could not find | seven | `l2` | 0.5 | 2:52.2 | -0.01 | OK | Line 'Seven cited cases could not be found.' on 'seven' |
| 2:56.4 | 6 | and attributed to two real cases quotations they do not contain. | two real | `l3` | 0.5 | 2:56.2 | +0.15 | OK | Line 'Two real cases were misquoted.' on 'two real' |
| 3:01.4 | 7 | She told the court she had used ChatGPT | had used (nudge -0.7 s) | `l4` | 0.5 | 3:01.3 | +0.07 | OK | Line 'ChatGPT was used,' on 'had used' |
| 3:03.9 | 8 | and had not checked the results. | not checked | `l4b` | 0.5 | 3:03.9 | +0.01 | OK | The line extends: 'ChatGPT was used, and the output went unchecked.' on 'not checked' |
| 3:09.1 | 9 | The court ordered her to pay Frontier one thousand dollars | one thousand | `l5` | 0.5 | 3:08.9 | +0.13 | OK | Line 'She must pay Frontier 1,000 dollars.' on 'one thousand' |
| 3:12.5 | 10 | and sent its decision to Maryland’s attorney disciplinary authority. | maryland | `l6` | 0.5 | 3:12.6 | -0.10 | OK | Line 'Maryland's disciplinary authority was told.' on 'Maryland' |
| 3:17.9 | 11 | In April twenty twenty-six, South Africa’s communications minister | south africa | `hR` | 0.5 | 3:18.3 | -0.36 | OK | Card 2 head 'South Africa, 26 April 2026' on 'South Africa' |
| 3:20.6 | 12 | withdrew the country’s draft national artificial intelligence policy, | withdrew | `r0` | 0.5 | 3:20.6 | -0.06 | OK | Line 'The draft national AI policy was withdrawn.' on 'withdrew' |
| 3:28.5 | 13 | after confirming that its reference list contained fictitious sources. | fictitious (nudge -0.3 s) | `r1` | 0.5 | 3:28.3 | +0.13 | OK | Line 'Its reference list held fictitious sources.' on 'fictitious' |
| 3:33.9 | 14 | He said the most plausible explanation was citations generated by AI | generated by ai (nudge -0.8 s) | `r2` | 0.5 | 3:33.8 | +0.10 | OK | Line 'The minister pointed to AI-generated citations' on 'generated by AI' |
| 3:37.1 | 15 | and included without proper verification, | without | `r3` | 0.5 | 3:37.3 | -0.28 | OK | Line 'included without proper verification.' on 'without' |
| 3:40.4 | 16 | and he promised consequences for the people responsible | consequences | `r4` | 0.5 | 3:40.5 | -0.08 | OK | Line 'Those responsible face consequences.' on 'consequences' |
| 3:46.6 | 18 | Those are the confirmed facts. | confirmed | `conf` | 0.6 | 3:46.2 | +0.40 | OK | Both cards take a blue outline on 'confirmed' |
| 3:48.5 | 19 | Our conclusion is narrower: a statement we cannot trace | conclusion | `concl` | 0.5 | 3:48.5 | +0.02 | OK | Pill 'Our conclusion' on 'conclusion' |
| 3:54.0 | 20 | to something verified cannot be relied on, whoever wrote it. | verified | `tile` | 0.6 | 3:53.7 | +0.25 | OK | Conclusion tile on 'verified' |

## Scene 6: Splitting an answer into facts

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:01.0 | 1 | Tracing the summary starts with splitting it into atomic facts, | summary | `card` | 0.6 | 4:00.8 | +0.20 | OK | The summary card returns at the top on 'summary' |
| 4:06.8 | 2 | since a sentence can be half right. | half right | `hi` | 0.5 | 4:06.5 | +0.35 | OK | Sentence 2 is highlighted on 'half right' |
| 4:09.6 | 3 | The first sentence holds one fact: | one fact (nudge -0.6 s) | `slot` | 0.5 | 4:09.6 | -0.01 | OK | Fact tag 1 slot appears under sentence 1 on 'one fact' |
| 4:11.9 | 4 | claims are logged when a loss is first reported. | logged | `t1` | 0.5 | 4:11.8 | +0.10 | OK | Tag 1 'Claims are logged when a loss is first reported.' on 'logged' |
| 4:17.0 | 5 | The second holds two, that a handler checks the policy cover | handler | `t2` | 0.5 | 4:17.1 | -0.08 | OK | Tag 2 'A handler checks the policy cover.' on 'handler' |
| 4:19.8 | 6 | and that the claims manager approves every payment, | claims manager (nudge -0.5 s) | `t3` | 0.5 | 4:19.8 | -0.06 | OK | Tag 3 'The claims manager approves every payment.' on 'claims manager' |
| 4:23.3 | 7 | and either can be right while the other is wrong. | either | `cut` | 0.7 | 4:23.5 | -0.23 | OK | A dashed cut line between tags 2 and 3 on 'either' |
| 4:28.7 | 8 | The third holds one more, about a fraud panel. | fraud panel | `t4` | 0.5 | 4:28.5 | +0.21 | OK | Tag 4 'Every claim is reviewed by a fraud panel.' on 'fraud panel' |
| 4:31.5 | 9 | Splitting this way comes from FActScore, a measure that researchers | factscore (nudge -0.5 s) | `p2` | 0.6 | 4:31.7 | -0.18 | OK | Phase fades; head 'FActScore, EMNLP 2023' on 'FActScore' |
| 4:34.8 | 10 | at the University of Washington, Meta and the Allen Institute for AI | university | `aff` | 0.5 | 4:34.7 | +0.18 | OK | Affiliation line under the head on 'University' |
| 4:42.1 | 12 | the share of an answer’s atomic facts | share | `frac` | 0.6 | 4:42.1 | -0.05 | OK | Fraction 'Supported facts' over 'All atomic facts' on 'share' |
| 4:46.0 | 13 | that a reliable knowledge source supports. | supports | `sup` | 0.5 | 4:45.7 | +0.38 | OK | Label 'Support comes from a reliable knowledge source.' on 'supports' |
| 4:47.3 | 14 | Judged whole, a long answer mixes supported and unsupported pieces, | judged whole | `whole` | 0.6 | 4:47.4 | -0.06 | OK | Block 'Judged whole' with mixed lines on 'judged whole' |
| 4:52.7 | 15 | and one verdict can’t describe it. | one verdict | `one` | 0.5 | 4:52.8 | -0.10 | OK | One verdict circle with a question mark on 'one verdict' |
| 4:56.0 | 16 | Judged fact by fact, every piece gets its own. | fact by fact | `chips` | 0.6 | 4:55.9 | +0.11 | OK | Four fact chips on 'fact by fact'; a verdict circle under each on 'its own' |
| 4:58.4 | 16 | Judged fact by fact, every piece gets its own. | its own | `own` | 0.5 | 4:58.4 | +0.07 | OK | Four fact chips on 'fact by fact'; a verdict circle under each on 'its own' |
| 5:00.8 | 17 | Splitting is a judgment, | judgment | `p3` | 0.6 | 5:00.6 | +0.20 | OK | Phase fades; sentence 2 returns on 'judgment' |
| 5:02.0 | 18 | and two reviewers may split a sentence differently, | two reviewers | `rv` | 0.6 | 5:02.0 | -0.05 | OK | Two reviewer splits: 'Reviewer A, two facts' and 'Reviewer B, one fact' on 'two reviewers' |
| 5:05.8 | 19 | so we write down our rule for splitting | write down | `rule` | 0.6 | 5:05.9 | -0.10 | OK | Tile 'Our splitting rule, written down.' on 'write down' |
| 5:09.1 | 20 | and apply it the same way every time. | same way | `tick` | 0.5 | 5:08.7 | +0.39 | OK | Green tick on the tile on 'same way' |

## Scene 7: Checking in both directions

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:15.3 | 1 | Each statement then goes against the gold set, | gold set | `heads` | 0.6 | 5:15.0 | +0.24 | OK | Heads 'The answer's statements' and 'Gold set' on 'gold set' |
| 5:17.3 | 2 | which here holds four facts the insurer’s claims staff have verified. | four facts | `pill` | 0.5 | 5:17.1 | +0.23 | OK | Pill 'Four verified facts. Illustrative.' on 'four facts' |
| 5:23.5 | 3 | The first direction runs from the answer to the reference, | answer to the reference | `arA` | 0.6 | 5:23.3 | +0.20 | OK | Arrow from the statements to the gold set, 'Answer to reference', on 'answer to the reference' |
| 5:27.6 | 4 | and every statement gets one of three labels. | three labels | `legA` | 0.5 | 5:27.2 | +0.35 | OK | Legend 'Correct, wrong or unsupported.' on 'three labels' |
| 5:31.5 | 5 | A statement is correct when it matches a verified fact, | matches | `r1` | 0.6 | 5:31.4 | +0.10 | OK | Row 1: statement 1 and gold fact 1 on 'matches' |
| 5:34.2 | 6 | and the first two match. | first | `k1` | 0.5 | 5:34.0 | +0.26 | OK | Correct pill on row 1 on 'first'; row 2 with its Correct pill on 'two match' |
| 5:34.7 | 6 | and the first two match. | two match | `r2` | 0.6 | 5:34.4 | +0.32 | OK | Correct pill on row 1 on 'first'; row 2 with its Correct pill on 'two match' |
| 5:37.3 | 7 | It’s wrong when it contradicts one. | contradicts | `r3` | 0.6 | 5:37.1 | +0.16 | OK | Row 3: statement 3 on 'contradicts' |
| 5:39.8 | 8 | The insurer’s handlers approve payments up to their own limit, | handlers | `g3` | 0.6 | 5:39.8 | -0.04 | OK | Gold fact 3 on 'handlers' |
| 5:46.0 | 9 | so a claims manager approving every payment is wrong. | wrong | `k3` | 0.5 | 5:45.7 | +0.27 | OK | Red Wrong pill on row 3 on 'wrong' |
| 5:47.1 | 10 | Unsupported means nothing verified backs the statement, | unsupported | `r4` | 0.6 | 5:47.1 | -0.06 | OK | Row 4: statement 4 and the empty gold slot 'Nothing verified backs it.' on 'unsupported' |
| 5:53.0 | 11 | and no file mentions a fraud panel. | fraud panel | `k4` | 0.5 | 5:52.9 | +0.12 | OK | Yellow Unsupported pill on row 4 on 'fraud panel' |
| 5:55.9 | 12 | Then we run the check the other way, from the reference back | other way | `pB` | 0.6 | 5:55.8 | +0.03 | OK | Rows fade; the arrow turns: 'Reference to answer' on 'other way' |
| 6:00.2 | 13 | to the answer, and give every verified fact one of three labels. | verified fact | `rowsB` | 0.6 | 6:00.0 | +0.18 | OK | Gold facts 1 to 4 and the matching statements return; legend 'Found, contradicted or not found.' on 'three labels' |
| 6:01.9 | 13 | to the answer, and give every verified fact one of three labels. | three labels | `legB` | 0.5 | 6:01.6 | +0.27 | OK | Gold facts 1 to 4 and the matching statements return; legend 'Found, contradicted or not found.' on 'three labels' |
| 6:04.1 | 14 | Two are found, because the answer states them correctly. | found | `f12` | 0.5 | 6:04.1 | +0.00 | OK | Found pills on rows 1 and 2 on 'found' |
| 6:08.5 | 15 | One is contradicted, by the claims manager statement. | contradicted | `kc` | 0.5 | 6:08.7 | -0.28 | OK | Red Contradicted pill on row 3 on 'contradicted' |
| 6:13.6 | 16 | And one is not found: | not found | `r5` | 0.5 | 6:13.3 | +0.31 | OK | Empty statement slot 'Never mentioned.' on row 4 on 'not found' |
| 6:17.5 | 17 | the answer never says the handler requests missing documents. | missing documents | `k5` | 0.5 | 6:17.2 | +0.30 | OK | Not found pill on row 4 on 'missing documents' |
| 6:23.4 | 18 | Wrong and unsupported statements are where this answer hallucinated, | hallucinated | `pC` | 0.6 | 6:23.3 | +0.07 | OK | Rows fade; 'Hallucinated' with chips Wrong and Unsupported on 'hallucinated' |
| 6:27.2 | 19 | and the fact not found is where it fell short, | fell short | `inc` | 0.5 | 6:26.9 | +0.37 | OK | 'Incomplete' with chip Not found on 'fell short' |
| 6:30.0 | 20 | which matters as much when the chief operating officer | chief operating | `coo` | 0.6 | 6:29.9 | +0.08 | OK | A small figure, 'Chief operating officer', on 'chief operating officer' |
| 6:32.1 | 21 | needs the whole picture. | whole picture | `tally` | 0.6 | 6:32.0 | +0.12 | OK | Tile: 'Two statements are correct, one wrong and one unsupported.' and 'Two facts are found, one contradicted and one not found.' on 'whole picture' |

## Scene 8: What makes a gold set useful

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:38.1 | 1 | That sorting is only as good as the gold set behind it, | gold set | `nums` | 0.8 | 6:38.2 | -0.06 | OK | Four number chips appear down the side on 'gold set' |
| 6:40.6 | 2 | so how we build the set matters. | build | `stack` | 0.6 | 6:40.5 | +0.09 | OK | A small stack of four fact cards, 'Gold set', on 'build' |
| 6:44.6 | 3 | The facts come from the client’s own files, | files (nudge -0.5 s) | `i1` | 0.5 | 6:44.6 | -0.01 | OK | Item 1 head 'From the client's files' on 'files'; file icons feed the stack |
| 6:45.8 | 4 | checked by someone who can judge them, | checked | `b1` | 0.5 | 6:45.8 | -0.06 | OK | Item 1 body on 'checked' |
| 6:49.2 | 5 | ideally a person who works in the claims process. | person | `person` | 0.5 | 6:49.2 | -0.06 | OK | Figure 'Someone who knows the work' beside the stack on 'person' |
| 6:53.4 | 6 | Each fact is small enough to check alone. | small enough | `i2` | 0.5 | 6:53.6 | -0.23 | OK | Item 2 head 'Small, with no fixed count' on 'small enough'; one fact card with a tick |
| 6:56.4 | 7 | No universal number says how many facts are enough: | no universal | `b2` | 0.5 | 6:56.5 | -0.06 | OK | Item 2 body on 'no universal' |
| 7:02.6 | 8 | a small set exposes obvious failures, | obvious | `small` | 0.6 | 7:02.7 | -0.09 | OK | Short bar 'Small set finds obvious failures.' on 'obvious' |
| 7:05.6 | 9 | and telling whether a change to the prompt helped needs more. | change | `large` | 0.8 | 7:05.3 | +0.27 | OK | Longer bar 'A larger set shows whether a change helped.' on 'change' |
| 7:10.1 | 10 | Gold sets also have limits. | limits | `i3` | 0.5 | 7:09.8 | +0.24 | OK | Item 3 head 'Limits' with a caution badge on 'limits' |
| 7:12.6 | 11 | Two reviewers can disagree about a fact. | disagree | `l1` | 0.5 | 7:12.4 | +0.17 | OK | Limit chip 'Reviewers disagree.' on 'disagree' |
| 7:15.4 | 12 | Facts go stale: if the insurer changes its payment authority limits, | stale | `l2` | 0.5 | 7:15.5 | -0.15 | OK | Chip 'Facts go stale.' on 'stale'; gold fact 3 card with caution on 'payment authority' |
| 7:17.8 | 12 | Facts go stale: if the insurer changes its payment authority limits, | payment authority | `g3` | 0.5 | 7:18.0 | -0.20 | OK | Chip 'Facts go stale.' on 'stale'; gold fact 3 card with caution on 'payment authority' |
| 7:21.6 | 13 | the third fact in our set changes with it. | changes | `strike` | 0.6 | 7:21.6 | +0.03 | OK | Gold fact 3 is struck through on 'changes' |
| 7:25.4 | 14 | A set reflects only what its builders thought to ask. | builders | `l3` | 0.5 | 7:25.3 | +0.16 | OK | Chip 'Only what was asked.' on 'builders' |
| 7:28.6 | 15 | And a prompt tuned until it scores well on one set | tuned | `i4` | 0.5 | 7:28.4 | +0.18 | OK | Item 4 head 'Some facts held aside' on 'tuned' |
| 7:31.8 | 16 | may have learned that set, | learned | `l4` | 0.5 | 7:31.9 | -0.11 | OK | Chip 'Tuning can overfit.' on 'learned' |
| 7:34.8 | 17 | so we keep some facts aside and never tune against them. | aside | `split` | 0.8 | 7:34.6 | +0.14 | OK | The stack splits: 'Tuning set' and a locked 'Held aside' on 'aside' |

## Scene 9: Testing and evaluating

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:42.4 | 1 | Checking answers this way sits beside software testing, | software testing | `hL` | 0.5 | 7:42.2 | +0.19 | OK | Card 1 head 'Software testing' on 'software testing' |
| 7:45.2 | 2 | and the two answer different questions. | different questions | `hR` | 0.5 | 7:45.1 | +0.13 | OK | Card 2 head 'Evaluating output' on 'different questions' |
| 7:50.7 | 3 | Software testing checks that code does what its specification says, | specification | `bL` | 0.5 | 7:50.4 | +0.23 | OK | Card 1 body on 'specification' |
| 7:52.9 | 4 | and we fix the expected result in advance. | fix | `eq` | 0.6 | 7:52.8 | +0.05 | OK | Expected and actual boxes with an equals check on 'fix' |
| 7:59.2 | 5 | Evaluating a model’s output asks whether answers are good enough | good enough | `bR` | 0.5 | 7:59.4 | -0.17 | OK | Card 2 body on 'good enough' |
| 8:01.1 | 6 | when the output varies from run to run | varies | `bars` | 0.8 | 8:01.0 | +0.15 | OK | Three answer bars of different lengths on 'varies' |
| 8:03.3 | 7 | and no single wording is the only correct one. | single wording | `sev` | 0.5 | 8:03.4 | -0.08 | OK | Label 'Several acceptable answers.' on 'single wording' |
| 8:06.7 | 8 | Each catches failures the other can’t see, | each catches | `brk` | 0.8 | 8:06.8 | -0.06 | OK | A bracket joins the cards on 'each catches'; 'Different failures caught.' on 'failures' |
| 8:07.5 | 8 | Each catches failures the other can’t see, | failures | `fail` | 0.5 | 8:07.6 | -0.07 | OK | A bracket joins the cards on 'each catches'; 'Different failures caught.' on 'failures' |
| 8:10.8 | 9 | so a project needs both. | needs both | `both` | 0.6 | 8:10.7 | +0.08 | OK | Pill 'Both are needed' on 'needs both' |
| 8:12.7 | 10 | On the insurer’s project that means two sets of checks | insurer's project | `p2` | 0.6 | 8:12.6 | +0.13 | OK | Cards fade; pill 'Illustrative project' and a box 'Claims summary feature' on 'insurer's project' |
| 8:16.6 | 11 | on the same feature. | same feature | `lanes` | 0.8 | 8:16.4 | +0.19 | OK | Two check lanes branch from the feature on 'same feature' |
| 8:18.3 | 12 | Unit tests confirm that the code fetches the correct claim files | unit tests | `ut` | 0.5 | 8:18.4 | -0.06 | OK | Lane 1 'Unit tests' and 'Fetches the correct files.' on 'unit tests' |
| 8:24.7 | 13 | and returns the summary in the agreed format. | agreed format | `fmt` | 0.5 | 8:24.4 | +0.31 | OK | 'Returns the agreed format.' with a tick on 'agreed format' |
| 8:26.5 | 14 | The gold set scores what the summary says. | gold set | `gs` | 0.5 | 8:26.5 | +0.01 | OK | Lane 2 'Gold set' and 'Scores what it says.' with a tick on 'scores' |
| 8:30.7 | 15 | A summary that passes both is one we can put | passes both | `join` | 0.8 | 8:30.6 | +0.11 | OK | Both lanes join into an arrow on 'passes both' |
| 8:33.6 | 16 | in front of the chief operating officer. | chief operating (nudge -0.6 s) | `coo` | 0.6 | 8:33.8 | -0.11 | OK | The arrow reaches 'Chief operating officer' on 'chief operating officer' |
