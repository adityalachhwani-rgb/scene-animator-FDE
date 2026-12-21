# Narration-to-animation synchronization matrix: Segment 6

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment6_video.html`. Total runtime 8:27.9. Anchors checked: 143. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 22.6 | 18.552 | 6 | OK |  |
| 2 | s02 | 23.3 | 19.608 | 6 | OK |  |
| 3 | s03 | 61.8 | 55.104 | 15 | OK |  |
| 4 | s04 | 51.4 | 44.976 | 14 | OK |  |
| 5 | s05 | 82.3 | 74.256 | 20 | OK |  |
| 6 | s06 | 68.7 | 60.312 | 19 | OK |  |
| 7 | s07 | 65.0 | 57.312 | 16 | OK |  |
| 8 | s08 | 63.8 | 55.248 | 17 | OK |  |
| 9 | s09 | 69.0 | 61.248 | 19 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 5:06.9 | 6 | `tick` | same way | +0.40 |
| 0:05.9 | 1 | `sents` | every sentence | -0.39 |
| 4:41.2 | 6 | `sup` | supports | +0.39 |
| 0:37.3 | 2 | `p3` | verified | +0.39 |
| 5:43.9 | 7 | `gap` | support | +0.39 |
| 3:44.4 | 5 | `r4` | disclosed | +0.38 |
| 3:49.0 | 5 | `conf` | confirmed | +0.38 |
| 2:31.8 | 4 | `acc` | accuracy | +0.36 |
| 1:53.3 | 4 | `files` | files | +0.36 |
| 7:30.5 | 9 | `bL` | specification | +0.35 |

## Scene 1: Why a Fluent Answer Can Still Be Wrong

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.5 | 1 | The model’s summary of how the insurer handles a claim | summary | `card` | 0.7 | 0:01.4 | +0.06 | OK | The summary card fades in with its tag 'Model answer, hypothetical' on 'summary' |
| 0:04.5 | 2 | is illustrative, and every sentence in it sounds settled. | illustrative | `ill` | 0.5 | 0:04.7 | -0.22 | OK | Grey 'Illustrative' pill on 'illustrative'; the three sentences settle in on 'every sentence' |
| 0:05.9 | 2 | is illustrative, and every sentence in it sounds settled. | every sentence | `sents` | 0.8 | 0:06.3 | -0.39 | OK | Grey 'Illustrative' pill on 'illustrative'; the three sentences settle in on 'every sentence' |
| 0:09.9 | 3 | It makes four statements in three sentences. | four statements | `under` | 0.9 | 0:09.7 | +0.22 | OK | Four thin underlines draw under the four statements on 'four statements' |
| 0:14.7 | 4 | Before the claims team acts on any of them, | acts | `q` | 0.6 | 0:14.6 | +0.12 | OK | The pill 'Which parts are true?' rises under the card on 'acts' |
| 0:17.1 | 5 | we want to know which are correct, which are wrong, | correct (nudge -0.5 s) | `c1` | 0.5 | 0:17.1 | -0.01 | OK | Chips 'Correct?' on 'correct' and 'Wrong?' on 'wrong' |
| 0:18.1 | 5 | we want to know which are correct, which are wrong, | wrong (nudge -0.5 s) | `c2` | 0.5 | 0:18.1 | +0.00 | OK | Chips 'Correct?' on 'correct' and 'Wrong?' on 'wrong' |
| 0:20.4 | 6 | and which the model made up. | made up | `c3` | 0.5 | 0:20.1 | +0.34 | OK | Chip 'Made up?' on 'made up' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:23.4 | 1 | Answering that takes three words of vocabulary | answering | `intro` | 0.6 | 0:23.5 | -0.10 | OK | Intro line; chip 1 and item 1 on 'three words' |
| 0:24.7 | 1 | Answering that takes three words of vocabulary | three words | `i1` | 0.6 | 0:24.5 | +0.13 | OK | Intro line; chip 1 and item 1 on 'three words' |
| 0:27.7 | 2 | and a look at what unchecked answers have already cost. | unchecked | `i2` | 0.6 | 0:27.5 | +0.16 | OK | Chip 2 and item 2 on 'unchecked' |
| 0:31.2 | 3 | Then we split this summary into small facts, | split | `i3` | 0.6 | 0:31.0 | +0.21 | OK | Chip 3 and item 3 on 'split' |
| 0:37.3 | 4 | sort each one against facts the insurer has verified, | verified | `p3` | 0.5 | 0:36.9 | +0.39 | OK | Pill 'Against verified facts' under item 3 on 'verified' |
| 0:38.8 | 5 | weigh the limits of that standard, | limits | `i4` | 0.6 | 0:38.8 | +0.03 | OK | Chip 4 and item 4 on 'limits' |
| 0:42.4 | 6 | and set the checking beside the software testing we already do. | software testing | `spine` | 1.2 | 0:42.1 | +0.33 | OK | A spine draws down through the four chips on 'software testing' |

## Scene 3: Three words for checking output

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:46.7 | 1 | A hallucination is a statement a model produces that reads fluently | hallucination | `h1` | 0.5 | 0:46.8 | -0.12 | OK | Column 1 head 'Hallucination' on 'hallucination' |
| 0:52.0 | 2 | and is wrong, or reads fluently and has nothing behind it. | wrong | `b1` | 0.6 | 0:51.9 | +0.06 | OK | Body 'A fluent statement that is wrong or unsupported.' on 'wrong' |
| 0:56.9 | 3 | A survey published in twenty twenty-three by researchers | survey | `src` | 0.5 | 0:57.1 | -0.13 | OK | Source chip 'Survey, November 2023' on 'survey' |
| 1:03.9 | 4 | at the Harbin Institute of Technology and Huawei separates two kinds: | two kinds (nudge -0.6 s) | `slots` | 0.6 | 1:03.9 | +0.00 | OK | Two empty kind slots on 'two kinds' |
| 1:06.3 | 5 | answers that conflict with facts about the world, | conflict | `k1` | 0.6 | 1:06.2 | +0.11 | OK | Kind 1 'Conflicts with world facts' on 'conflict' |
| 1:09.9 | 6 | and answers that drift from the instructions | drift | `k2` | 0.6 | 1:09.9 | -0.04 | OK | Kind 2 'Drifts from what we supplied' on 'drift' |
| 1:12.0 | 7 | or the material we supplied. | material | `pg` | 0.5 | 1:12.0 | +0.09 | OK | A small page icon joins kind 2 on 'material' |
| 1:14.3 | 8 | The second kind matters most on client work, because we hand the model | second kind | `ring` | 0.5 | 1:14.3 | -0.01 | OK | Kind 2 takes a navy outline on 'second kind' |
| 1:20.8 | 9 | the client’s files and expect it to stay inside them. | stay inside | `risk` | 0.5 | 1:20.7 | +0.11 | OK | Caption under kind 2, 'Our usual risk.', on 'stay inside' |
| 1:22.6 | 10 | A gold set is a collection of facts about the client, | gold set | `h2` | 0.5 | 1:22.7 | -0.11 | OK | Column 2 head 'Gold set' on 'gold set'; four fact lines on 'facts' |
| 1:24.5 | 10 | A gold set is a collection of facts about the client, | facts | `facts` | 0.6 | 1:24.3 | +0.18 | OK | Column 2 head 'Gold set' on 'gold set'; four fact lines on 'facts' |
| 1:26.6 | 11 | each checked by someone who knows the client’s files, | checked | `ticks` | 0.6 | 1:26.7 | -0.06 | OK | Ticks land on the four fact lines on 'checked' |
| 1:31.0 | 12 | and kept as the standard we measure answers against. | standard | `b2` | 0.6 | 1:30.9 | +0.10 | OK | Body 'Verified facts, kept as the standard.' on 'standard' |
| 1:34.1 | 13 | An atomic fact is one small statement that we can check on its own, | atomic fact | `h3` | 0.5 | 1:34.1 | -0.03 | OK | Column 3 head 'Atomic fact' on 'atomic fact'; body on 'one small' |
| 1:35.7 | 13 | An atomic fact is one small statement that we can check on its own, | one small (nudge +0.5 s) | `b3` | 0.6 | 1:35.8 | -0.00 | OK | Column 3 head 'Atomic fact' on 'atomic fact'; body on 'one small' |
| 1:39.9 | 14 | such as who approves a payment. | who approves | `ex` | 0.6 | 1:39.9 | -0.03 | OK | Example tag 'Who approves a payment' on 'who approves' |
| 1:42.2 | 15 | Those three words let us say exactly how an answer went wrong. | three words | `all` | 0.6 | 1:42.2 | -0.02 | OK | The three heads take a blue outline on 'three words' |

## Scene 4: Likely words and true statements

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:50.0 | 1 | Why would a model write a fraud panel into the summary | fraud panel | `sent` | 0.6 | 1:49.9 | +0.13 | OK | Card 1: the sentence 'Every claim is also reviewed by a fraud panel.' on 'fraud panel' |
| 1:53.3 | 2 | when the insurer’s files never mention one? | files | `files` | 0.6 | 1:53.0 | +0.36 | OK | Card 2 shell with the insurer's files on 'files'; 'No fraud panel in the files.' on 'never mention' |
| 1:53.8 | 2 | when the insurer’s files never mention one? | never mention | `none` | 0.5 | 1:53.7 | +0.04 | OK | Card 2 shell with the insurer's files on 'files'; 'No fraud panel in the files.' on 'never mention' |
| 1:57.2 | 3 | A model writes the likeliest next words, | likeliest | `hL` | 0.5 | 1:56.9 | +0.27 | OK | Card 1 head 'Likely words' on 'likeliest' |
| 2:01.7 | 4 | and likelihood measures how well words fit | fit | `meter` | 0.9 | 2:01.6 | +0.15 | OK | A fit meter fills on 'fit' |
| 2:02.3 | 5 | what usually comes next in text like this. | usually | `fitL` | 0.5 | 2:02.4 | -0.02 | OK | Label 'Fits the usual pattern.' on 'usually' |
| 2:08.5 | 6 | The sentence sounds like claims handling in general, so it fits. | fits (nudge -0.7 s) | `tick` | 0.5 | 2:08.6 | -0.03 | OK | Green tick on the meter on 'fits' |
| 2:10.2 | 7 | Truth for this insurer is a separate matter, | truth | `hR` | 0.5 | 2:10.3 | -0.06 | OK | Card 2 head 'True for this insurer' on 'truth' |
| 2:15.9 | 8 | and only the insurer’s files and its people can settle it. | people | `person` | 0.5 | 2:15.9 | +0.00 | OK | A person joins the files on 'people' |
| 2:19.8 | 9 | The gap widens when the files are silent, | silent (nudge -0.5 s) | `silent` | 0.5 | 2:19.8 | +0.01 | OK | The files fade to grey; 'The files are silent.' on 'silent' |
| 2:23.7 | 10 | and the model fills the silence with something plausible | plausible | `plaus` | 0.5 | 2:23.5 | +0.19 | OK | Chip 'Plausible filler.' drops into the gap on 'plausible' |
| 2:27.0 | 11 | unless our prompt allowed it to say the answer was not found. | not found (nudge -0.5 s) | `nf` | 0.5 | 2:27.0 | -0.02 | OK | Chip 'Not found is allowed.' replaces it on 'not found' |
| 2:29.0 | 12 | So a confident tone tells us nothing about accuracy, | confident tone | `p2` | 0.6 | 2:29.1 | -0.09 | OK | Cards fade; two bars, 'Confidence' full and 'Accuracy' unknown, on 'confident tone' and 'accuracy' |
| 2:31.8 | 12 | So a confident tone tells us nothing about accuracy, | accuracy | `acc` | 0.6 | 2:31.4 | +0.36 | OK | Cards fade; two bars, 'Confidence' full and 'Accuracy' unknown, on 'confident tone' and 'accuracy' |
| 2:34.2 | 13 | and a fluent answer stays a guess until someone checks it | guess | `take` | 0.6 | 2:34.2 | -0.01 | OK | Takeaway tile on 'guess' |
| 2:37.0 | 14 | against something known. | known | `known` | 0.5 | 2:36.7 | +0.28 | OK | A tick joins the tile on 'known' |

## Scene 5: What unchecked output cost

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:41.2 | 1 | That gap has already cost people money and standing. | cost | `lab` | 0.5 | 2:40.8 | +0.31 | OK | Grey label 'What the sources confirm' on 'cost' |
| 2:44.1 | 2 | In February twenty twenty-six the United States Court of Appeals | february | `hL` | 0.5 | 2:44.2 | -0.14 | OK | Card 1 head 'Tenth Circuit, 9 February 2026' on 'February' |
| 2:51.4 | 3 | for the Tenth Circuit ruled in Amarsingh against Frontier Airlines. | frontier | `l0` | 0.5 | 2:51.1 | +0.33 | OK | Line 'Amarsingh v. Frontier Airlines.' on 'Amarsingh' |
| 2:54.3 | 4 | The appellant, an attorney representing herself, submitted arguments | attorney | `l1` | 0.5 | 2:54.7 | -0.32 | OK | Line 'The appellant represented herself.' on 'attorney' |
| 2:58.4 | 5 | that cited seven cases the court could not find | seven | `l2` | 0.5 | 2:58.4 | +0.05 | OK | Line 'Seven cited cases could not be found.' on 'seven' |
| 3:02.6 | 6 | and attributed to two real cases quotations they do not contain. | two real | `l3` | 0.5 | 3:02.4 | +0.14 | OK | Line 'Two real cases were misquoted.' on 'two real' |
| 3:07.5 | 7 | She told the court she had used ChatGPT | had used (nudge -0.7 s) | `l4` | 0.5 | 3:07.5 | -0.04 | OK | Line 'ChatGPT was used,' on 'had used' |
| 3:10.1 | 8 | and had not checked the results. | not checked | `l4b` | 0.5 | 3:10.1 | +0.01 | OK | The line extends: 'ChatGPT was used, and the output went unchecked.' on 'not checked' |
| 3:14.2 | 9 | The court ordered her to pay one thousand dollars to Frontier | one thousand | `l5` | 0.5 | 3:13.9 | +0.30 | OK | Line 'She must pay Frontier 1,000 dollars.' on 'one thousand' |
| 3:17.1 | 10 | toward its legal costs and sent its decision | legal costs | `cost` | 0.5 | 3:16.9 | +0.21 | OK | Line 'The sum offsets Frontier's legal costs.' on 'legal costs' |
| 3:22.6 | 11 | to the attorney disciplinary authority in Maryland. | maryland | `l6` | 0.5 | 3:22.5 | +0.15 | OK | Line 'Maryland's disciplinary authority was told.' on 'Maryland' |
| 3:26.2 | 12 | In October twenty twenty-five, Deloitte Australia agreed to repay | deloitte | `hR` | 0.5 | 3:26.0 | +0.24 | OK | Card 2 head 'Deloitte Australia, October 2025' on 'Deloitte' |
| 3:29.2 | 13 | the final instalment of a government contract. | final instalment | `r0` | 0.5 | 3:29.2 | -0.01 | OK | Line 'The final instalment was repaid.' on 'final instalment' |
| 3:33.8 | 14 | Its report for the federal employment department carried references | federal | `r1` | 0.5 | 3:33.7 | +0.14 | OK | Line 'The report was for a federal department.' on 'federal' |
| 3:37.9 | 15 | to works that do not exist | do not exist | `r2` | 0.5 | 3:37.7 | +0.17 | OK | Line 'It cited works that do not exist.' on 'do not exist' |
| 3:39.6 | 16 | and a made-up quotation from a court judgment. | made-up | `r3` | 0.5 | 3:39.6 | +0.04 | OK | Line 'It carried a made-up quotation from a court judgment.' on 'made-up' |
| 3:44.4 | 17 | The corrected version disclosed the use of a generative AI tool. | disclosed | `r4` | 0.5 | 3:44.0 | +0.38 | OK | Line 'The revision disclosed the use of generative AI.' on 'disclosed' |
| 3:49.0 | 18 | Those are the confirmed facts. | confirmed | `conf` | 0.6 | 3:48.6 | +0.38 | OK | Both cards take a blue outline on 'confirmed' |
| 3:50.9 | 19 | Our conclusion is narrower: a statement we cannot trace | conclusion | `concl` | 0.5 | 3:51.0 | -0.03 | OK | Pill 'Our conclusion' on 'conclusion' |
| 3:56.0 | 20 | to something verified cannot be relied on, whoever wrote it. | verified | `tile` | 0.6 | 3:55.8 | +0.24 | OK | Conclusion tile on 'verified' |

## Scene 6: Splitting an answer into facts

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:02.9 | 1 | To check the summary we first split it into atomic facts, | summary | `card` | 0.6 | 4:02.6 | +0.29 | OK | The summary card returns at the top on 'summary' |
| 4:07.8 | 2 | since a sentence can be half right. | half right | `hi` | 0.5 | 4:07.5 | +0.30 | OK | Sentence 2 is highlighted on 'half right' |
| 4:10.5 | 3 | The first sentence holds one fact: | one fact (nudge -0.6 s) | `slot` | 0.5 | 4:10.5 | -0.00 | OK | Fact tag 1 slot appears under sentence 1 on 'one fact' |
| 4:12.8 | 4 | claims are logged when a loss is first reported. | logged | `t1` | 0.5 | 4:12.7 | +0.12 | OK | Tag 1 'Claims are logged when a loss is first reported.' on 'logged' |
| 4:17.9 | 5 | The second holds two, that a handler checks the policy cover | handler | `t2` | 0.5 | 4:18.1 | -0.15 | OK | Tag 2 'A handler checks the policy cover.' on 'handler' |
| 4:20.6 | 6 | and that the claims manager approves every payment, | claims manager (nudge -0.5 s) | `t3` | 0.5 | 4:20.7 | -0.02 | OK | Tag 3 'The claims manager approves every payment.' on 'claims manager' |
| 4:26.0 | 7 | and each can be right or wrong without the other. | without | `cut` | 0.7 | 4:26.1 | -0.09 | OK | A dashed cut line between tags 2 and 3 on 'without' |
| 4:30.3 | 8 | The third holds one more, about a fraud panel. | fraud panel | `t4` | 0.5 | 4:30.1 | +0.16 | OK | Tag 4 'Every claim is reviewed by a fraud panel.' on 'fraud panel' |
| 4:34.1 | 9 | A twenty twenty-three paper introduced a measure called FActScore, | measure called (nudge -0.5 s) | `p2` | 0.6 | 4:34.1 | -0.03 | OK | Phase fades; head 'FActScore, EMNLP 2023' on 'FActScore' |
| 4:37.3 | 10 | which gives the share of an answer’s atomic facts | share | `frac` | 0.6 | 4:37.2 | +0.13 | OK | Fraction 'Supported facts' over 'All atomic facts' on 'share' |
| 4:41.2 | 11 | that a reliable knowledge source supports. | supports | `sup` | 0.5 | 4:40.8 | +0.39 | OK | Label 'Support from a reliable knowledge source.' on 'supports' |
| 4:42.5 | 12 | On biographies written by models of that time, | biographies | `axis` | 0.8 | 4:42.6 | -0.06 | OK | Bar axis 0 to 100 percent, 'Biographies, 2023 models', on 'biographies' |
| 4:47.3 | 13 | ChatGPT reached fifty-eight percent. | fifty-eight | `bar` | 1 | 4:47.6 | -0.31 | OK | Bar grows to 58 percent on 'fifty-eight' |
| 4:50.4 | 14 | That figure describes biographies and twenty twenty-three models, | describes | `note` | 0.5 | 4:50.3 | +0.17 | OK | Note 'Biographies and 2023 models only.' on 'describes' |
| 4:56.2 | 15 | and tells us nothing about our own model. | our own | `ours` | 0.5 | 4:56.0 | +0.24 | OK | Grey chip 'Our model: not measured here.' on 'our own' |
| 4:58.8 | 16 | Splitting is a judgment, | judgment | `p3` | 0.6 | 4:58.6 | +0.20 | OK | Phase fades; sentence 2 returns on 'judgment' |
| 5:00.0 | 17 | and two reviewers may split a sentence differently, | two reviewers | `rv` | 0.6 | 5:00.1 | -0.08 | OK | Two reviewer splits: 'Reviewer A, two facts' and 'Reviewer B, one fact' on 'two reviewers' |
| 5:03.7 | 18 | so we write down our rule for splitting | write down | `rule` | 0.6 | 5:03.8 | -0.09 | OK | Tile 'Our splitting rule, written down.' on 'write down' |
| 5:06.9 | 19 | and apply it the same way every time. | same way | `tick` | 0.5 | 5:06.5 | +0.40 | OK | Green tick on the tile on 'same way' |

## Scene 7: Sorting facts against a gold set

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:12.6 | 1 | Each fact then goes against the gold set, which for this illustration | gold set | `heads` | 0.6 | 5:12.6 | +0.02 | OK | Heads 'The summary's facts' and 'Gold set' on 'gold set' |
| 5:15.2 | 2 | holds four facts the insurer’s claims staff have verified. | four facts | `pill` | 0.5 | 5:15.3 | -0.07 | OK | Pill 'Four verified facts. Illustrative.' on 'four facts' |
| 5:21.6 | 3 | A statement is correct when it matches a verified fact, | matches | `r1` | 0.6 | 5:21.5 | +0.18 | OK | Row 1: answer fact 1 and gold fact 1 on 'matches' |
| 5:24.2 | 4 | and the first two match. | first | `k1` | 0.5 | 5:24.0 | +0.23 | OK | Correct pill on row 1 on 'first'; row 2 with its Correct pill on 'two match' |
| 5:24.7 | 4 | and the first two match. | two match | `r2` | 0.6 | 5:24.4 | +0.26 | OK | Correct pill on row 1 on 'first'; row 2 with its Correct pill on 'two match' |
| 5:27.2 | 5 | A statement is wrong when it contradicts a verified fact. | wrong | `r3` | 0.6 | 5:27.1 | +0.08 | OK | Row 3: answer fact 3 on 'wrong' |
| 5:31.9 | 6 | The insurer’s handlers approve payments up to their own limit, | handlers | `g3` | 0.6 | 5:31.9 | -0.05 | OK | Gold fact 3 on 'handlers' |
| 5:38.1 | 7 | so a claims manager approving every payment is wrong. | wrong | `k3` | 0.5 | 5:37.8 | +0.26 | OK | Red Wrong pill on row 3 on 'wrong' |
| 5:39.9 | 8 | A statement is made up when neither the verified facts | made up | `pB` | 0.6 | 5:39.9 | +0.02 | OK | Rows 1 to 3 fade; row 4: answer fact 4 on 'made up' |
| 5:43.9 | 9 | nor the client’s files support it, and no file mentions a fraud panel. | support | `gap` | 0.5 | 5:43.5 | +0.39 | OK | Empty gold slot 'No matching fact.' on 'support'; yellow Made up pill on 'fraud panel' |
| 5:46.4 | 9 | nor the client’s files support it, and no file mentions a fraud panel. | fraud panel | `k4` | 0.5 | 5:46.1 | +0.29 | OK | Empty gold slot 'No matching fact.' on 'support'; yellow Made up pill on 'fraud panel' |
| 5:49.5 | 10 | The fourth label runs the other way. | other way | `arrow` | 0.8 | 5:49.4 | +0.15 | OK | An arrow points from the gold set toward the answer on 'other way' |
| 5:52.2 | 11 | A verified fact is not found when the answer never mentions it, | not found | `r5` | 0.6 | 5:52.5 | -0.29 | OK | Row 5: gold fact 4 and an empty answer slot on 'not found' |
| 5:59.0 | 12 | and the summary never says the handler requests missing documents. | missing documents | `k5` | 0.5 | 5:58.8 | +0.27 | OK | Not found pill on row 5 on 'missing documents' |
| 6:04.4 | 13 | Wrong and made up are the two ways this answer hallucinated, | hallucinated | `pC` | 0.6 | 6:04.3 | +0.12 | OK | Rows fade; tally: 'Hallucinated' with chips Wrong and Made up on 'hallucinated' |
| 6:07.6 | 14 | and not found is the way it fell short, | fell short | `inc` | 0.5 | 6:07.4 | +0.20 | OK | Tally: 'Incomplete' with chip Not found on 'fell short' |
| 6:10.3 | 15 | which matters as much when the chief operating officer | chief operating | `coo` | 0.6 | 6:10.3 | +0.05 | OK | A small figure, 'Chief operating officer', on 'chief operating officer' |
| 6:12.4 | 16 | needs the whole picture. | whole picture | `tally` | 0.6 | 6:12.3 | +0.11 | OK | Sentence 'Two correct, one wrong, one made up, one not found.' on 'whole picture' |

## Scene 8: What makes a gold set useful

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:18.4 | 1 | That sorting is only as good as the gold set behind it, | gold set | `nums` | 0.8 | 6:18.5 | -0.06 | OK | Four number chips appear down the side on 'gold set' |
| 6:20.8 | 2 | so how we build the set matters. | build | `stack` | 0.6 | 6:20.8 | +0.09 | OK | A small stack of four fact cards, 'Gold set', on 'build' |
| 6:24.9 | 3 | The facts come from the client’s own files, | files (nudge -0.5 s) | `i1` | 0.5 | 6:24.9 | -0.01 | OK | Item 1 head 'From the client's files' on 'files'; file icons feed the stack |
| 6:26.0 | 4 | checked by someone who can judge them, | checked | `b1` | 0.5 | 6:26.1 | -0.06 | OK | Item 1 body on 'checked' |
| 6:29.4 | 5 | ideally a person who works in the claims process. | person | `person` | 0.5 | 6:29.5 | -0.06 | OK | Figure 'Someone who knows the work' beside the stack on 'person' |
| 6:33.6 | 6 | Each fact is small enough to check alone. | small enough | `i2` | 0.5 | 6:33.9 | -0.23 | OK | Item 2 head 'Small, with no fixed count' on 'small enough'; one fact card with a tick |
| 6:36.7 | 7 | No universal number says how many facts are enough: | no universal | `b2` | 0.5 | 6:36.8 | -0.06 | OK | Item 2 body on 'no universal' |
| 6:42.8 | 8 | a small set exposes obvious failures, | obvious | `small` | 0.6 | 6:42.9 | -0.09 | OK | Short bar 'Small set finds obvious failures.' on 'obvious' |
| 6:45.8 | 9 | and telling whether a change to the prompt helped needs more. | change | `large` | 0.8 | 6:45.6 | +0.27 | OK | Longer bar 'A larger set shows whether a change helped.' on 'change' |
| 6:50.3 | 10 | Gold sets also have limits. | limits | `i3` | 0.5 | 6:50.1 | +0.24 | OK | Item 3 head 'Limits' with a caution badge on 'limits' |
| 6:52.8 | 11 | Two reviewers can disagree about a fact. | disagree | `l1` | 0.5 | 6:52.7 | +0.17 | OK | Limit chip 'Reviewers disagree.' on 'disagree' |
| 6:55.6 | 12 | Facts go stale: if the insurer changes its payment authority limits, | stale | `l2` | 0.5 | 6:55.8 | -0.15 | OK | Chip 'Facts go stale.' on 'stale'; gold fact 3 card with caution on 'payment authority' |
| 6:58.0 | 12 | Facts go stale: if the insurer changes its payment authority limits, | payment authority | `g3` | 0.5 | 6:58.2 | -0.20 | OK | Chip 'Facts go stale.' on 'stale'; gold fact 3 card with caution on 'payment authority' |
| 7:01.9 | 13 | the third fact in our set changes with it. | changes | `strike` | 0.6 | 7:01.9 | +0.03 | OK | Gold fact 3 is struck through on 'changes' |
| 7:05.7 | 14 | A set reflects only what its builders thought to ask. | builders | `l3` | 0.5 | 7:05.5 | +0.16 | OK | Chip 'Only what was asked.' on 'builders' |
| 7:08.8 | 15 | And a prompt tuned until it scores well on one set | tuned | `i4` | 0.5 | 7:08.7 | +0.18 | OK | Item 4 head 'Some facts held aside' on 'tuned' |
| 7:12.1 | 16 | may have learned that set, | learned | `l4` | 0.5 | 7:12.2 | -0.11 | OK | Chip 'Tuning can overfit.' on 'learned' |
| 7:15.0 | 17 | so we keep some facts aside and never tune against them. | aside | `split` | 0.8 | 7:14.9 | +0.14 | OK | The stack splits: 'Tuning set' and a locked 'Held aside' on 'aside' |

## Scene 9: Testing and evaluating

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:22.6 | 1 | Checking answers this way sits beside software testing, | software testing | `hL` | 0.5 | 7:22.4 | +0.12 | OK | Card 1 head 'Software testing' on 'software testing' |
| 7:25.3 | 2 | and the two answer different questions. | different questions | `hR` | 0.5 | 7:25.2 | +0.12 | OK | Card 2 head 'Evaluating output' on 'different questions' |
| 7:30.5 | 3 | Software testing checks that code does what its specification says, | specification | `bL` | 0.5 | 7:30.2 | +0.35 | OK | Card 1 body on 'specification' |
| 7:32.6 | 4 | and we fix the expected result in advance. | fix | `eq` | 0.6 | 7:32.5 | +0.10 | OK | Expected and actual boxes with an equals check on 'fix' |
| 7:39.0 | 5 | Evaluating a model’s output asks whether answers are good enough | good enough | `bR` | 0.5 | 7:39.2 | -0.18 | OK | Card 2 body on 'good enough' |
| 7:40.9 | 6 | when the output varies from run to run | varies | `bars` | 0.8 | 7:40.7 | +0.18 | OK | Three answer bars of different lengths on 'varies' |
| 7:43.1 | 7 | and no single wording is the only correct one. | single wording | `sev` | 0.5 | 7:43.2 | -0.09 | OK | Label 'Several acceptable answers.' on 'single wording' |
| 7:46.6 | 8 | Microsoft’s Well-Architected guidance | microsoft's | `src` | 0.5 | 7:46.6 | -0.06 | OK | Source chip 'Microsoft Well-Architected, October 2025' on 'Well-Architected' |
| 7:50.3 | 9 | on testing and evaluating AI workloads, | evaluating | `src2` | 0.5 | 7:50.2 | +0.09 | OK | The chip completes 'Test and evaluate AI workloads' on 'evaluating' |
| 7:53.6 | 10 | updated in October twenty twenty-five, | october | `date` | 0.5 | 7:53.6 | +0.02 | OK | Date line 'Updated 30 October 2025' under the chip on 'October' |
| 7:56.5 | 11 | treats them as separate processes | separate | `sep` | 0.6 | 7:56.5 | -0.01 | OK | Link between the cards labelled 'Separate processes' on 'separate' |
| 7:58.3 | 12 | that use distinct datasets, and says they are coupled in practice. | distinct | `dist` | 0.5 | 7:58.3 | -0.02 | OK | 'Distinct datasets' on 'distinct'; 'Coupled in practice' on 'coupled' |
| 8:00.9 | 12 | that use distinct datasets, and says they are coupled in practice. | coupled | `coup` | 0.5 | 8:00.7 | +0.15 | OK | 'Distinct datasets' on 'distinct'; 'Coupled in practice' on 'coupled' |
| 8:03.3 | 13 | On the insurer’s project that means two sets of checks | insurer's project | `p2` | 0.6 | 8:03.1 | +0.12 | OK | Cards fade; pill 'Illustrative project' and a box 'Claims summary feature' on 'insurer's project' |
| 8:07.0 | 14 | on the same feature. | same feature | `lanes` | 0.8 | 8:06.8 | +0.19 | OK | Two check lanes branch from the feature on 'same feature' |
| 8:08.7 | 15 | Unit tests confirm that the code fetches the correct claim files | unit tests | `ut` | 0.5 | 8:08.8 | -0.06 | OK | Lane 1 'Unit tests' and 'Fetches the correct files.' on 'unit tests' |
| 8:15.2 | 16 | and returns the summary in the agreed format. | agreed format | `fmt` | 0.5 | 8:14.8 | +0.33 | OK | 'Returns the agreed format.' with a tick on 'agreed format' |
| 8:17.0 | 17 | The gold set scores what the summary says. | gold set | `gs` | 0.5 | 8:17.0 | +0.02 | OK | Lane 2 'Gold set' and 'Scores what it says.' with a tick on 'scores' |
| 8:21.1 | 18 | A summary that passes both is one we can put | passes both | `join` | 0.8 | 8:21.1 | +0.06 | OK | Both lanes join into an arrow on 'passes both' |
| 8:23.9 | 19 | in front of the chief operating officer. | chief operating (nudge -0.6 s) | `coo` | 0.6 | 8:23.9 | -0.02 | OK | The arrow reaches 'Chief operating officer' on 'chief operating officer' |
