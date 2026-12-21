# Narration-to-animation synchronization matrix: Segment 7

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment7_video.html`. Total runtime 9:50.2. Anchors checked: 186. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 23.1 | 19.104 | 6 | OK |  |
| 2 | s02 | 28.3 | 23.616 | 8 | OK |  |
| 3 | s03 | 64.8 | 56.928 | 18 | OK |  |
| 4 | s04 | 64.4 | 56.112 | 18 | OK |  |
| 5 | s05 | 55.6 | 47.688 | 15 | OK |  |
| 6 | s06 | 53.5 | 47.232 | 15 | OK |  |
| 7 | s07 | 70.6 | 61.944 | 18 | OK |  |
| 8 | s08 | 74.7 | 67.512 | 20 | OK |  |
| 9 | s09 | 60.7 | 52.656 | 17 | OK |  |
| 10 | s10 | 94.4 | 84.024 | 26 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 3:12.2 | 5 | `pulse` | same six | +0.40 |
| 5:38.1 | 7 | `c1b` | hide | +0.38 |
| 3:33.9 | 5 | `nf` | not found | +0.38 |
| 1:14.7 | 3 | `d2` | every fact | -0.38 |
| 1:42.0 | 3 | `e2` | everything | -0.37 |
| 5:25.2 | 7 | `still` | still there | +0.36 |
| 1:39.6 | 3 | `rc1` | no recall | +0.36 |
| 4:30.5 | 6 | `f2` | models it tested | +0.35 |
| 3:58.2 | 6 | `c2` | sixty | -0.33 |
| 6:07.8 | 8 | `axis` | risk of the use | +0.33 |

## Scene 1: Scoring Answers Against Verified Facts

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.5 | 1 | We have one answer the model gave about the insurer’s claims process, | answer | `ans` | 0.6 | 0:01.7 | -0.22 | OK | The model's answer appears as a document on 'answer' |
| 0:05.8 | 2 | and a gold set of ten facts | gold set | `gold` | 0.6 | 0:05.8 | +0.02 | OK | A second document, 'Gold set', appears on 'gold set'; 'Ten verified facts' under it on 'ten facts' |
| 0:06.5 | 2 | and a gold set of ten facts | ten facts | `ten` | 0.5 | 0:06.4 | +0.10 | OK | A second document, 'Gold set', appears on 'gold set'; 'Ten verified facts' under it on 'ten facts' |
| 0:07.4 | 3 | that someone who knows that process has checked. | someone | `who` | 0.6 | 0:07.4 | -0.00 | OK | A person appears beside the gold set on 'someone'; a green tick lands on it on 'checked' |
| 0:09.5 | 3 | that someone who knows that process has checked. | checked | `tick` | 0.5 | 0:09.2 | +0.31 | OK | A person appears beside the gold set on 'someone'; a green tick lands on it on 'checked' |
| 0:10.7 | 4 | Two questions decide whether the answer is any use. | two questions | `slots` | 0.6 | 0:10.7 | -0.06 | OK | Two empty question slots fade in under the documents on 'two questions' |
| 0:15.5 | 5 | How much of what it says is right, | how much | `q1` | 0.6 | 0:15.5 | -0.06 | OK | Slot 1 fills: 'How much of it is right?' on 'how much' |
| 0:18.9 | 6 | and how much of what we needed does it actually say? | what we needed | `q2` | 0.6 | 0:18.6 | +0.27 | OK | Slot 2 fills: 'How much of what we needed is there?' on 'what we needed' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:23.9 | 1 | Those two questions have names, so we define them first, | those | `intro` | 0.5 | 0:24.0 | -0.11 | OK | Intro line appears; item 1 'Define precision, recall and pass mark.' with its chip on 'define' |
| 0:26.7 | 1 | Those two questions have names, so we define them first, | define | `i1` | 0.6 | 0:26.6 | +0.16 | OK | Intro line appears; item 1 'Define precision, recall and pass mark.' with its chip on 'define' |
| 0:29.3 | 2 | along with the pass mark that says how much is enough. | pass mark | `f1` | 0.5 | 0:29.0 | +0.26 | OK | Chip 1 fills navy on 'pass mark' |
| 0:32.8 | 3 | Then we score the answer by hand, | score | `i2` | 0.6 | 0:32.7 | +0.11 | OK | Item 2 'Score one answer statement by statement and fact by fact.' on 'score' |
| 0:36.1 | 4 | one statement and one fact at a time. | one fact | `f2` | 0.5 | 0:35.9 | +0.18 | OK | Chip 2 fills navy on 'one fact' |
| 0:39.6 | 5 | With numbers in hand we set the bar by the risk of the use | set the bar | `i3` | 0.6 | 0:39.4 | +0.20 | OK | Item 3 'Set a pass mark by risk and review an answer before it is shared.' on 'set the bar' |
| 0:42.0 | 6 | and check the answer before it leaves us. | check | `f3` | 0.5 | 0:42.1 | -0.11 | OK | Chip 3 fills navy on 'check' |
| 0:46.3 | 7 | Last comes what the checking costs | costs (nudge -0.5 s) | `i4` | 0.6 | 0:46.3 | +0.02 | OK | Item 4 'Count the cost of repeated runs and decide what to change in the prompt.' on 'costs' |
| 0:48.1 | 8 | and what the scores tell us to change. | scores | `spine` | 1 | 0:47.8 | +0.25 | OK | Chip 4 fills navy on 'change'; a connector runs down through the four chips |
| 0:48.8 | 8 | and what the scores tell us to change. | change (nudge -0.5 s) | `f4` | 0.5 | 0:48.8 | +0.00 | OK | Chip 4 fills navy on 'change'; a connector runs down through the four chips |

## Scene 3: Three words for scoring facts

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:53.5 | 1 | Each question becomes a fraction | fraction | `frames` | 0.6 | 0:53.3 | +0.25 | OK | Three empty column frames fade in on 'fraction' |
| 0:56.7 | 2 | once we decide what we count and what we divide by. | divide by (nudge -0.4 s) | `bars` | 0.5 | 0:56.7 | +0.02 | OK | An empty fraction bar appears in columns 1 and 2 on 'divide by' |
| 0:58.6 | 3 | Precision asks how much of what the answer stated is right, | precision | `h1` | 0.5 | 0:58.6 | -0.06 | OK | Column 1 head pill 'Precision' on 'precision' |
| 1:03.5 | 4 | so it divides the correct statements | correct statements | `n1` | 0.5 | 1:03.6 | -0.08 | OK | Numerator 'Correct statements' fills above the bar on 'correct statements' |
| 1:05.1 | 5 | by every statement the answer made. | every statement (nudge +0.4 s) | `d1` | 0.5 | 1:05.1 | -0.02 | OK | Denominator 'All statements made' fills below the bar on 'every statement' |
| 1:07.9 | 6 | Recall asks how much of what we needed the answer delivered, | recall | `h2` | 0.5 | 1:08.0 | -0.06 | OK | Column 2 head pill 'Recall' on 'recall' |
| 1:13.1 | 7 | so it divides the same correct statements | same correct | `n2` | 0.5 | 1:13.1 | +0.03 | OK | Numerator 'Correct statements' fills on 'same correct' |
| 1:14.7 | 8 | by every fact in the gold set, | every fact | `d2` | 0.5 | 1:15.0 | -0.38 | OK | Denominator 'All facts in the gold set' fills on 'every fact' |
| 1:17.9 | 9 | which is the list of facts a knowledgeable person has verified. | list of facts | `gs` | 0.6 | 1:17.7 | +0.24 | OK | Caption 'Gold set: facts a person has verified' style sentence appears under column 2 on 'list of facts' |
| 1:21.6 | 10 | A pass mark is the level of each that the people responsible agree, | pass mark | `h3` | 0.5 | 1:21.8 | -0.12 | OK | Column 3 head pill 'Pass mark' on 'pass mark'; a level bar with a marker on 'level' |
| 1:22.8 | 10 | A pass mark is the level of each that the people responsible agree, | level | `lvl` | 0.7 | 1:22.8 | -0.02 | OK | Column 3 head pill 'Pass mark' on 'pass mark'; a level bar with a marker on 'level' |
| 1:26.3 | 11 | in advance, is good enough for a stated use. | in advance | `adv` | 0.5 | 1:26.4 | -0.06 | OK | Label 'Agreed in advance.' on 'in advance'; 'For one stated use.' on 'stated use' |
| 1:29.0 | 11 | in advance, is good enough for a stated use. | stated use | `use` | 0.5 | 1:28.7 | +0.26 | OK | Label 'Agreed in advance.' on 'in advance'; 'For one stated use.' on 'stated use' |
| 1:31.8 | 12 | The two measures pull apart. | pull apart | `p2` | 0.6 | 1:31.7 | +0.10 | OK | Columns fade out fully; two empty example cards appear on 'pull apart' |
| 1:34.5 | 13 | An answer that states one thing, correctly, | one thing (nudge -0.5 s) | `e1` | 0.6 | 1:34.4 | +0.03 | OK | Card 1: one statement chip with a green tick on 'one thing' |
| 1:37.2 | 14 | has perfect precision and almost no recall. | perfect precision | `pr1` | 0.5 | 1:37.2 | +0.01 | OK | 'Precision 1 of 1 = 100%' on 'perfect precision'; 'Recall 1 of 10 = 10%' on 'no recall' |
| 1:39.6 | 14 | has perfect precision and almost no recall. | no recall | `rc1` | 0.5 | 1:39.2 | +0.36 | OK | 'Precision 1 of 1 = 100%' on 'perfect precision'; 'Recall 1 of 10 = 10%' on 'no recall' |
| 1:42.0 | 15 | An answer that states everything it can think of | everything | `e2` | 0.7 | 1:42.4 | -0.37 | OK | Card 2: a dense block of statement chips, some marked made up, on 'everything' |
| 1:44.2 | 16 | may score well on recall and badly on precision. | well on recall | `rc2` | 0.5 | 1:44.2 | -0.01 | OK | 'Recall can be high.' on 'well on recall'; 'Precision falls with each invention.' on 'badly' |
| 1:45.8 | 16 | may score well on recall and badly on precision. | badly | `pr2` | 0.5 | 1:45.9 | -0.05 | OK | 'Recall can be high.' on 'well on recall'; 'Precision falls with each invention.' on 'badly' |
| 1:48.7 | 17 | The sponsor needs both, because a claims decision can go wrong | needs both | `both` | 0.6 | 1:48.7 | +0.05 | OK | Tile 'The sponsor needs both measures.' on 'needs both' |
| 1:52.2 | 18 | on a false statement or on a missing one. | false | `fal` | 0.5 | 1:52.2 | +0.04 | OK | Chip 'False statement' with stop badge on 'false'; chip 'Missing fact' with warning badge on 'missing' |
| 1:53.7 | 18 | on a false statement or on a missing one. | missing | `mis` | 0.5 | 1:53.5 | +0.24 | OK | Chip 'False statement' with stop badge on 'false'; chip 'Missing fact' with warning badge on 'missing' |

## Scene 4: Classifying every statement

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:00.7 | 1 | So let’s score one answer, and every count in it is illustrative. | illustrative | `illus` | 0.5 | 2:00.6 | +0.12 | OK | Grey pill 'Illustrative counts' appears top right on 'illustrative' |
| 2:03.6 | 2 | The gold set holds ten verified facts | ten verified | `facts` | 0.7 | 2:03.6 | +0.02 | OK | Column of ten fact pills, 'Fact 1' to 'Fact 10', fades in on 'ten verified facts' |
| 2:06.5 | 3 | about the insurer’s claims process, | claims process | `fhead` | 0.5 | 2:06.2 | +0.27 | OK | Column head 'Gold set: claims process' appears over the facts on 'claims process' |
| 2:09.3 | 4 | and the answer makes eight statements. | eight statements | `stmts` | 0.7 | 2:09.4 | -0.01 | OK | Column of eight statement pills, 'Statement 1' to 'Statement 8', on 'eight statements' |
| 2:11.7 | 5 | We take each statement in turn | each statement | `ring` | 0.5 | 2:11.7 | +0.04 | OK | A blue ring moves onto Statement 1 on 'each statement' |
| 2:15.2 | 6 | and look for the verified fact it matches. | fact it matches | `probe` | 0.7 | 2:14.9 | +0.33 | OK | A dashed probe line from Statement 1 reaches Fact 1 on 'fact it matches' |
| 2:17.0 | 7 | Six statements match a fact and say what the fact says, | six statements | `links` | 0.9 | 2:17.1 | -0.06 | OK | Six green links draw, Statements 1-3 and 5-7 to Facts 1-3 and 5-7, on 'six statements' |
| 2:22.4 | 8 | so they are correct. | correct | `ok` | 0.5 | 2:22.1 | +0.29 | OK | Green ticks on the six statements; count row 'Correct 6' on 'correct' |
| 2:26.6 | 9 | One statement matches a fact but says the opposite, | opposite | `wrongL` | 0.6 | 2:26.4 | +0.17 | OK | A red link draws from Statement 4 to Fact 4 on 'opposite' |
| 2:28.2 | 10 | so it is wrong. | wrong | `wrong` | 0.5 | 2:28.0 | +0.20 | OK | Stop badge on Statement 4; count row 'Wrong 1' on 'wrong' |
| 2:30.7 | 11 | One statement matches nothing in the gold set | nothing | `probe8` | 0.6 | 2:30.8 | -0.09 | OK | A dashed probe from Statement 8 ends in empty space on 'nothing' |
| 2:34.7 | 12 | or in the insurer’s files, so it is made up. | made up | `made` | 0.5 | 2:34.5 | +0.26 | OK | Warning badge on Statement 8; count row 'Made up 1' on 'made up' |
| 2:38.6 | 13 | Six plus one plus one gives eight, | eight | `total` | 0.5 | 2:38.5 | +0.11 | OK | Total row '6 + 1 + 1 = 8 statements' on 'eight' |
| 2:41.4 | 14 | and every statement has exactly one label. | exactly one | `pulse` | 0.8 | 2:41.1 | +0.26 | OK | The eight badges pulse once on 'exactly one label' |
| 2:44.6 | 15 | Precision puts the six correct statements over all eight | six correct | `num` | 0.5 | 2:44.4 | +0.21 | OK | Fraction: '6 correct' on 'six correct'; bar and '8 statements' on 'all eight' |
| 2:46.5 | 15 | Precision puts the six correct statements over all eight | all eight | `den` | 0.5 | 2:46.5 | +0.01 | OK | Fraction: '6 correct' on 'six correct'; bar and '8 statements' on 'all eight' |
| 2:49.4 | 16 | that the answer made, which is seventy-five percent. | seventy-five | `pct` | 0.6 | 2:49.2 | +0.28 | OK | '= 75%' and the label 'Precision' on 'seventy-five' |
| 2:55.4 | 17 | The wrong statement and the made-up one both sit in the denominator, | denominator | `rings` | 0.5 | 2:55.2 | +0.19 | OK | Rings on Statements 4 and 8, and on '8 statements', on 'denominator' |
| 2:58.1 | 18 | since the sponsor would have read them too. | read them | `capD` | 0.5 | 2:57.8 | +0.31 | OK | Caption 'Every statement made counts in the denominator.' on 'read them' |

## Scene 5: Classifying every verified fact

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:01.3 | 1 | Recall counts from the other side, | recall | `back` | 0.6 | 3:01.4 | -0.10 | OK | Statements, facts and the links from the last count fade back in, statement badges dimmed, on 'recall' |
| 3:05.2 | 2 | so now each of the ten verified facts gets a label of its own. | ten verified | `ring` | 0.6 | 3:04.9 | +0.28 | OK | A blue outline runs round the ten facts on 'ten verified facts' |
| 3:09.8 | 3 | Six facts were stated correctly, | stated correctly | `fok` | 0.6 | 3:09.7 | +0.04 | OK | Green ticks on Facts 1-3 and 5-7; count row 'Stated correctly 6' on 'stated correctly' |
| 3:12.2 | 4 | and they are the same six that made the correct statements. | same six | `pulse` | 0.8 | 3:11.8 | +0.40 | OK | The six green links pulse once on 'same six' |
| 3:16.2 | 5 | One fact was contradicted by the wrong statement. | contradicted | `fc` | 0.5 | 3:16.2 | -0.06 | OK | Stop badge on Fact 4; count row 'Contradicted 1' on 'contradicted' |
| 3:19.4 | 6 | We count it once, as contradicted, | count it once | `cv1` | 0.5 | 3:19.5 | -0.05 | OK | Convention tile, first half 'Its fact counts once, as contradicted.' on 'count it once' |
| 3:23.0 | 7 | and we count that statement once, as wrong, | that statement | `cv2` | 0.5 | 3:23.0 | +0.07 | OK | Second half 'The wrong statement counts once, as wrong.' on 'that statement' |
| 3:25.6 | 8 | so a single error never turns into two missing facts. | single error | `cvk` | 0.5 | 3:25.6 | -0.08 | OK | Green tick on the convention tile on 'single error' |
| 3:29.6 | 9 | Three facts never appear in the answer at all, | three facts | `dash` | 0.6 | 3:29.7 | -0.06 | OK | Facts 8-10 take dashed outlines on 'three facts' |
| 3:33.9 | 10 | so they are not found. | not found | `nf` | 0.5 | 3:33.5 | +0.38 | OK | Warning badges on Facts 8-10; count row 'Not found 3' on 'not found' |
| 3:38.1 | 11 | Six plus one plus three gives ten. | ten | `total` | 0.5 | 3:37.9 | +0.25 | OK | Total row '6 + 1 + 3 = 10 facts' on 'ten' |
| 3:39.4 | 12 | The made-up statement has no fact to its name, | made-up statement | `s8` | 0.5 | 3:39.4 | +0.01 | OK | Ring on Statement 8 on 'made-up statement' |
| 3:46.1 | 13 | which is why it lowers precision and leaves recall untouched. | untouched (nudge -0.4 s) | `only` | 0.5 | 3:46.1 | +0.01 | OK | Label 'Lowers precision only.' beside Statement 8 on 'untouched' |
| 3:48.9 | 14 | Recall puts the six correct facts over all ten in the gold set, | six correct | `num` | 0.5 | 3:48.9 | +0.08 | OK | Fraction: '6 correct' on 'six correct'; bar and '10 gold facts' on 'all ten' |
| 3:50.7 | 14 | Recall puts the six correct facts over all ten in the gold set, | all ten | `den` | 0.5 | 3:50.6 | +0.04 | OK | Fraction: '6 correct' on 'six correct'; bar and '10 gold facts' on 'all ten' |
| 3:53.4 | 15 | which is sixty percent. | sixty | `pct` | 0.6 | 3:53.2 | +0.21 | OK | '= 60%' and the label 'Recall' on 'sixty' |

## Scene 6: What the two numbers say

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:56.9 | 1 | Seventy-five and sixty percent describe two different failures | seventy-five | `c1` | 0.6 | 3:57.1 | -0.11 | OK | Card 'Precision 75%' on 'seventy-five'; card 'Recall 60%' on 'sixty' |
| 3:58.2 | 1 | Seventy-five and sixty percent describe two different failures | sixty | `c2` | 0.6 | 3:58.5 | -0.33 | OK | Card 'Precision 75%' on 'seventy-five'; card 'Recall 60%' on 'sixty' |
| 4:02.3 | 2 | in the same answer. | same answer | `same` | 0.5 | 4:02.1 | +0.18 | OK | A small 'Same answer' pill joins the two cards on 'same answer' |
| 4:05.3 | 3 | Precision says that one statement in four | one statement in four | `d1` | 0.7 | 4:05.0 | +0.29 | OK | Eight statement dots in card 1, six green, two marked, on 'one statement in four' |
| 4:07.1 | 4 | cannot be trusted as it stands. | cannot | `b1` | 0.5 | 4:07.2 | -0.06 | OK | Card 1 sentence 'One statement in four cannot be trusted.' on 'cannot' |
| 4:11.0 | 5 | Recall says that four in ten of the facts we needed | four in ten | `d2` | 0.7 | 4:11.1 | -0.12 | OK | Ten fact dots in card 2, six green, four marked, on 'four in ten' |
| 4:13.4 | 6 | are missing or wrong, | missing | `b2` | 0.5 | 4:13.3 | +0.05 | OK | Card 2 sentence 'Four in ten needed facts are missing or wrong.' on 'missing' |
| 4:16.7 | 7 | so the answer is incomplete however confident it sounds. | incomplete | `inc` | 0.5 | 4:16.6 | +0.13 | OK | Warning badge 'Incomplete' on card 2 on 'incomplete' |
| 4:20.1 | 8 | A preprint from April twenty twenty-six on recall in long-form answers | preprint | `pre` | 0.6 | 4:20.2 | -0.12 | OK | Chip 'Preprint, April 2026' appears under the cards on 'preprint' |
| 4:27.7 | 9 | reported that existing evaluation methods mainly check precision, | mainly check | `f1` | 0.5 | 4:27.6 | +0.03 | OK | Sentence 'Existing methods mainly check precision.' on 'mainly check' |
| 4:30.5 | 10 | and that the models it tested did substantially better | models it tested | `f2` | 0.5 | 4:30.1 | +0.35 | OK | Sentence 'Tested models did better on precision than recall.' on 'models it tested' |
| 4:33.4 | 11 | on precision than on recall. | precision than | `ul` | 0.5 | 4:33.5 | -0.06 | OK | The word 'precision' in that sentence takes a blue underline on 'precision than' |
| 4:37.4 | 12 | That matches what a sponsor hears in practice. | sponsor | `out` | 0.5 | 4:37.2 | +0.23 | OK | Preprint chip and its two sentences fade out on 'sponsor' |
| 4:39.8 | 13 | Mostly right is a statement about precision, | mostly right | `mr` | 0.5 | 4:39.8 | -0.06 | OK | Pill 'Mostly right' drops onto card 1 on 'mostly right' |
| 4:44.5 | 14 | and the facts an answer leaves out can be the ones | leaves out | `lo` | 0.5 | 4:44.5 | -0.00 | OK | Ring round the four marked dots of card 2 on 'leaves out' |
| 4:46.2 | 15 | a claims decision turns on. | claims decision | `tile` | 0.6 | 4:46.3 | -0.10 | OK | Tile 'A missing fact can decide a claims question.' on 'claims decision' |

## Scene 7: A revised prompt, a second run

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:50.5 | 1 | Suppose we revise the prompt and run it again on the same gold set. | suppose | `runA` | 0.6 | 4:50.6 | -0.11 | OK | Run A bars (75% and 60%) and its count column appear on 'suppose'; empty Run B slots on 'run it again' |
| 4:52.7 | 1 | Suppose we revise the prompt and run it again on the same gold set. | run it again | `slotB` | 0.5 | 4:52.5 | +0.20 | OK | Run A bars (75% and 60%) and its count column appear on 'suppose'; empty Run B slots on 'run it again' |
| 4:57.1 | 2 | The new answer makes nine statements: | nine statements | `hB` | 0.5 | 4:56.9 | +0.20 | OK | Run B column head '9 statements' on 'nine statements' |
| 4:58.5 | 3 | seven correct, one wrong and one made up. | seven correct | `cB1` | 0.4 | 4:58.5 | -0.06 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'made up' |
| 4:59.6 | 3 | seven correct, one wrong and one made up. | one wrong | `cB2` | 0.4 | 4:59.7 | -0.08 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'made up' |
| 5:01.2 | 3 | seven correct, one wrong and one made up. | made up | `cB3` | 0.4 | 5:01.1 | +0.09 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'made up' |
| 5:04.2 | 4 | On the gold set’s side, seven facts were stated correctly, | seven facts | `rowC` | 0.5 | 5:04.3 | -0.10 | OK | The 'Correct' row takes a blue outline on 'seven facts' |
| 5:09.0 | 5 | one was contradicted and two were not found. | two were not found | `cB4` | 0.5 | 5:08.8 | +0.17 | OK | Run B 'Not found' cell fills with 2 on 'two were not found' |
| 5:11.9 | 6 | Precision is seven out of nine, about seventy-eight percent, | seven out of nine | `barP` | 0.9 | 5:12.0 | -0.01 | OK | Run B precision bar grows to 78% on 'seventy-eight'; label '7 of 9' |
| 5:13.7 | 6 | Precision is seven out of nine, about seventy-eight percent, | seventy-eight | `vP` | 0.5 | 5:13.8 | -0.02 | OK | Run B precision bar grows to 78% on 'seventy-eight'; label '7 of 9' |
| 5:16.7 | 7 | and recall is seven out of ten, which is seventy percent. | seven out of ten | `barR` | 0.9 | 5:16.8 | -0.13 | OK | Run B recall bar grows to 70% on 'seventy percent'; label '7 of 10' |
| 5:18.8 | 7 | and recall is seven out of ten, which is seventy percent. | seventy percent | `vR` | 0.5 | 5:18.7 | +0.06 | OK | Run B recall bar grows to 70% on 'seventy percent'; label '7 of 10' |
| 5:20.7 | 8 | Both rose, | both rose | `rose` | 0.5 | 5:20.7 | -0.06 | OK | Green ticks on both Run B bars on 'both rose' |
| 5:25.2 | 9 | and the wrong statement and the made-up one are both still there. | still there | `still` | 0.5 | 5:24.9 | +0.36 | OK | Rings on the 'Wrong' and 'Made up' rows, 1 and 1 in both runs, on 'still there' |
| 5:27.7 | 10 | So the gain is one more fact stated correctly, | one more fact | `gain` | 0.5 | 5:27.6 | +0.08 | OK | Ring on the 'Correct' row, 6 then 7, on 'one more fact' |
| 5:32.3 | 11 | which is a single fact on a single run. | single run | `one` | 0.5 | 5:32.0 | +0.29 | OK | Warning chip 'One fact, one run.' on 'single run' |
| 5:34.3 | 12 | Answers vary from run to run, | vary | `p2` | 0.6 | 5:34.2 | +0.05 | OK | Phase fades; caution 1 head 'Variation between runs' with a warning badge on 'vary' |
| 5:38.1 | 13 | and that variation can hide a real gain or fake one. | hide | `c1b` | 0.5 | 5:37.7 | +0.38 | OK | Caution 1 sentence 'It can hide a real gain or fake one.' on 'hide' |
| 5:42.2 | 14 | A prompt can also be tuned until it fits these ten facts | tuned | `c2` | 0.5 | 5:42.0 | +0.19 | OK | Caution 2 head 'Tuned to one gold set' on 'tuned' |
| 5:44.8 | 15 | and fails on the next ten, | fails | `c2b` | 0.5 | 5:44.7 | +0.04 | OK | Caution 2 sentence 'It fits these facts and fails on others.' on 'fails' |
| 5:47.8 | 16 | and a change that fixes one error can create another. | fixes | `c3` | 0.5 | 5:47.5 | +0.32 | OK | Caution 3 head and sentence 'A fix can create a new error.' on 'fixes' |
| 5:51.0 | 17 | So we repeat each run, keep some facts aside that the prompt | repeat | `a1` | 0.5 | 5:51.2 | -0.12 | OK | Action tile 'Repeat each run.' on 'repeat'; 'Keep some facts aside.' on 'keep some facts' |
| 5:52.8 | 17 | So we repeat each run, keep some facts aside that the prompt | keep some facts (nudge +0.7 s) | `a2` | 0.5 | 5:52.9 | -0.04 | OK | Action tile 'Repeat each run.' on 'repeat'; 'Keep some facts aside.' on 'keep some facts' |
| 5:56.5 | 18 | was never tuned on, and compare which errors changed. | compare | `a3` | 0.5 | 5:56.7 | -0.14 | OK | Action tile 'Compare which errors changed.' on 'compare' |

## Scene 8: How good is good enough

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:04.3 | 1 | Deciding which number counts as good enough has no universal answer, | no universal | `bar` | 0.6 | 6:04.0 | +0.32 | OK | A level bar with a question mark where the pass mark would sit, on 'no universal answer' |
| 6:07.8 | 2 | since the level depends on the risk of the use, | risk of the use | `axis` | 0.8 | 6:07.4 | +0.33 | OK | A risk axis 'Lower risk' to 'Higher risk' draws under it on 'risk of the use' |
| 6:09.5 | 3 | and the people who carry that risk set it. | people | `ppl` | 0.6 | 6:09.3 | +0.13 | OK | Person figure with 'Set by those who carry the risk.' on 'people' |
| 6:16.1 | 4 | A description of the insurer’s claims process sent to a regulator | regulator | `p2` | 0.6 | 6:16.1 | +0.01 | OK | Phase changes: card 1 'Sent to a regulator' on 'regulator' |
| 6:18.4 | 5 | justifies a far stricter bar | stricter bar | `hi` | 0.7 | 6:18.6 | -0.22 | OK | Card 1 level marker rises high on 'stricter bar' |
| 6:20.1 | 6 | than an internal summary used to prepare interview questions. | internal summary | `c2` | 0.6 | 6:20.0 | +0.18 | OK | Card 2 'Internal preparation' on 'internal summary'; lower marker on 'prepare' |
| 6:21.8 | 6 | than an internal summary used to prepare interview questions. | prepare | `lo` | 0.6 | 6:21.8 | -0.00 | OK | Card 2 'Internal preparation' on 'internal summary'; lower marker on 'prepare' |
| 6:25.4 | 7 | For the first, a single made-up statement may rule the answer out | single made-up | `stop` | 0.5 | 6:25.6 | -0.14 | OK | Stop badge and sentence 'One made-up statement can rule it out.' on card 1 on 'single made-up' |
| 6:29.7 | 8 | whatever the percentages say. | percentages | `grey` | 0.5 | 6:29.4 | +0.27 | OK | Card 1 marker greys on 'percentages' |
| 6:31.9 | 9 | The European insurance supervisor, EIOPA, | european | `p3` | 0.6 | 6:31.6 | +0.25 | OK | Cards fade; panel 1 head 'EIOPA, European insurance supervisor' on 'european' |
| 6:37.6 | 10 | in an opinion of August twenty twenty-five, takes a risk-based | august | `date1` | 0.5 | 6:37.6 | +0.06 | OK | Date line 'Opinion, August 2025' on 'august' |
| 6:40.8 | 11 | and proportionate approach to AI governance | proportionate | `prop` | 0.5 | 6:40.8 | +0.04 | OK | Sentence 'Risk-based and proportionate.' on 'proportionate' |
| 6:44.5 | 12 | and sets no numeric pass mark. | no numeric | `nonum` | 0.5 | 6:44.5 | -0.04 | OK | Sentence 'No numeric pass mark.' on 'no numeric' |
| 6:48.4 | 13 | In the United States, the National Association | national association | `naic` | 0.6 | 6:48.6 | -0.12 | OK | Panel 2 head 'NAIC, United States' on 'national association' |
| 6:52.2 | 14 | of Insurance Commissioners adopted a model bulletin | model bulletin | `bull` | 0.5 | 6:51.8 | +0.31 | OK | Sentence 'Model bulletin on insurers' use of AI.' on 'model bulletin' |
| 6:56.1 | 15 | on insurers’ use of AI systems in December twenty twenty-three, | december (nudge +0.4 s) | `dec` | 0.5 | 6:56.1 | -0.03 | OK | Date line 'Adopted December 2023' on 'december' |
| 6:58.5 | 16 | and its adoption map of the first of April twenty twenty-six | adoption map | `map` | 0.5 | 6:58.5 | +0.06 | OK | Date line 'Adoption map, 1 April 2026' on 'adoption map' |
| 7:02.1 | 17 | listed twenty-five jurisdictions. | twenty-five | `n25` | 0.5 | 7:02.2 | -0.10 | OK | Count '25 jurisdictions' on 'twenty-five' |
| 7:06.3 | 18 | Which rules apply depends on where the client operates, | where the client | `where` | 0.5 | 7:06.5 | -0.22 | OK | Chip 'Rules depend on where the client operates.' on 'where the client' |
| 7:08.4 | 19 | so we write the pass mark down with the client before the run, | write the pass mark | `tile` | 0.6 | 7:08.6 | -0.18 | OK | Tile 'We agree the pass mark with the client before the run.' on 'write the pass mark' |
| 7:12.0 | 20 | tied to the use. | tied | `tick` | 0.5 | 7:12.0 | -0.06 | OK | Green tick on the tile on 'tied' |

## Scene 9: Review before an answer leaves our hands

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:15.8 | 1 | Scores tell us how a prompt performs on a gold set, | scores | `score` | 0.6 | 7:15.9 | -0.11 | OK | Score card 'Run B: 78% and 70%' appears on 'scores' |
| 7:21.4 | 2 | and they say nothing certain about the particular answer | particular answer | `ans` | 0.6 | 7:21.5 | -0.05 | OK | The answer document appears with a question mark on 'particular answer' |
| 7:23.1 | 3 | we are about to send. | send (nudge -0.5 s) | `path` | 0.8 | 7:23.1 | -0.00 | OK | A dotted path from the answer toward 'Sponsor' draws on 'send' |
| 7:27.3 | 4 | So before an output leaves our hands, a person checks it | person checks | `rev` | 0.6 | 7:27.5 | -0.25 | OK | A reviewer figure appears on the path on 'person checks' |
| 7:29.8 | 5 | against the insurer’s files. | files (nudge -0.5 s) | `files` | 0.6 | 7:29.7 | +0.04 | OK | A stack of file pages appears beside the reviewer on 'files' |
| 7:31.4 | 6 | We trace each statement to the page that supports it. | trace each | `p2` | 0.6 | 7:31.5 | -0.10 | OK | Phase changes: step 1 'Trace each statement' and the nine statement chips of run B on 'traced' |
| 7:37.6 | 7 | In the second run’s answer, seven statements trace cleanly. | seven statements | `seven` | 0.8 | 7:37.2 | +0.32 | OK | Seven chips take green ticks and page marks on 'seven statements' |
| 7:40.8 | 8 | The wrong statement traces to a page that says otherwise, | wrong statement | `wrong` | 0.5 | 7:40.8 | -0.00 | OK | Chip 4 takes a stop badge on 'wrong statement' |
| 7:45.1 | 9 | so we correct it from that page or remove it, | correct it | `n2` | 0.6 | 7:45.1 | -0.00 | OK | Step 2 'Correct, remove or mark unknown' with its arrow; chip 4 turns 'Corrected' on 'corrected' |
| 7:48.4 | 10 | and the made-up statement traces to nothing, | made-up | `made` | 0.5 | 7:48.2 | +0.17 | OK | Chip 9 takes a warning badge on 'made-up' |
| 7:51.3 | 11 | so we remove it or mark it unknown. | remove it | `unk` | 0.5 | 7:51.4 | -0.13 | OK | Chip 9 turns dashed with 'Unknown' on 'removed' |
| 7:56.6 | 12 | The person who checked then says so by name. | by name | `n3` | 0.6 | 7:56.3 | +0.27 | OK | Step 3 'Sign and keep the trail' with its arrow; a signature line 'Checked by a named person.' on 'by name' |
| 7:60.0 | 13 | For a regulated client we also keep the trail, | keep the trail | `trail` | 0.6 | 7:60.0 | +0.01 | OK | Trail panel 'Kept with the answer' on 'keep the trail' |
| 8:02.1 | 14 | which is the prompt, the files, | prompt | `tp` | 0.4 | 8:01.8 | +0.31 | OK | Chips 'Prompt' on 'prompt' and 'Files' on 'files' |
| 8:02.9 | 14 | which is the prompt, the files, | files | `tf` | 0.4 | 8:02.8 | +0.11 | OK | Chips 'Prompt' on 'prompt' and 'Files' on 'files' |
| 8:03.8 | 15 | the model and its version, and the date, | model | `tm` | 0.4 | 8:03.8 | -0.02 | OK | Chips 'Model and version' on 'model' and 'Date' on 'date' |
| 8:05.8 | 15 | the model and its version, and the date, | date | `td` | 0.4 | 8:05.7 | +0.17 | OK | Chips 'Model and version' on 'model' and 'Date' on 'date' |
| 8:07.6 | 16 | so the answer can be explained later. | explained | `expl` | 0.5 | 8:07.4 | +0.22 | OK | Green tick on the trail panel on 'explained' |
| 8:12.4 | 17 | It adds a step, and the step is what lets us stand behind the answer. | stand behind | `ready` | 0.6 | 8:12.4 | -0.04 | OK | Pill 'Ready to share.' with a green badge on 'stand behind' |

## Scene 10: What checking costs and what to change

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 8:18.4 | 1 | Every round of checking costs tokens, | costs tokens | `head` | 0.6 | 8:18.0 | +0.33 | OK | Heading 'Cost of checking' appears on 'costs tokens' |
| 8:20.0 | 2 | so we price it before we promise it to the sponsor. | price | `card` | 0.6 | 8:20.1 | -0.05 | OK | An empty sum card draws on 'price' |
| 8:24.1 | 3 | Suppose, for illustration, that each question in a pass | illustration | `illus` | 0.5 | 8:24.3 | -0.26 | OK | Grey pill 'Illustrative rate' on 'illustration' |
| 8:27.9 | 4 | costs about zero point two zero four units, | zero point | `r1` | 0.5 | 8:27.8 | +0.01 | OK | Row '1 question: 0.204 units' as '0.204 units a question' on 'zero point' |
| 8:32.4 | 5 | and a pass asks all ten questions. | ten questions | `r2` | 0.5 | 8:32.4 | +0.02 | OK | Row '× 10 questions' on 'ten questions' |
| 8:34.9 | 6 | That is two point zero four units a pass. | two point | `r3` | 0.5 | 8:34.7 | +0.23 | OK | Row '= 2.04 units a pass' on 'two point' |
| 8:38.4 | 7 | Trying five versions of the prompt and running each three times | five versions | `cols` | 0.8 | 8:38.5 | -0.10 | OK | Grid of pass squares: five columns 'Version 1-5' on 'five versions', three rows on 'three times' |
| 8:41.3 | 7 | Trying five versions of the prompt and running each three times | three times | `rows` | 0.8 | 8:41.2 | +0.12 | OK | Grid of pass squares: five columns 'Version 1-5' on 'five versions', three rows on 'three times' |
| 8:42.6 | 8 | makes fifteen passes, which comes to thirty point six units. | fifteen | `n15` | 0.5 | 8:42.7 | -0.12 | OK | '15 passes × 2.04' on 'fifteen'; '= 30.6 units' on 'thirty' |
| 8:45.0 | 8 | makes fifteen passes, which comes to thirty point six units. | thirty | `tot` | 0.5 | 8:44.9 | +0.06 | OK | '15 passes × 2.04' on 'fifteen'; '= 30.6 units' on 'thirty' |
| 8:48.8 | 9 | Small here, and it grows with every extra question, | grows | `grows` | 0.5 | 8:48.9 | -0.17 | OK | Sentence 'It grows with questions, versions and prompt length.' on 'grows' |
| 8:51.6 | 10 | version or page of prompt. | version | `extra` | 0.5 | 8:51.7 | -0.06 | OK | The grid gains a faint extra column on 'version' |
| 8:54.5 | 11 | Microsoft Foundry reports token counts with every response, | microsoft foundry | `p2` | 0.6 | 8:54.6 | -0.06 | OK | Note chip 'Microsoft Foundry reports token counts per response.' on 'microsoft foundry' |
| 9:00.2 | 12 | and as of December twenty twenty-six | december | `date` | 0.5 | 9:00.3 | -0.15 | OK | Date 'Status, December 2026' on 'december' |
| 9:03.2 | 13 | its evaluations were generally available, | generally available | `ga` | 0.5 | 9:03.2 | +0.03 | OK | 'Evaluations are generally available.' with a green badge on 'generally available' |
| 9:05.2 | 14 | with some evaluators and its cost | some evaluators | `prev` | 0.5 | 9:05.1 | +0.04 | OK | 'Some evaluators, cost and monitoring are in preview.' with a warning badge on 'some evaluators' |
| 9:09.7 | 15 | and monitoring features still in preview. | preview | `ol` | 0.5 | 9:09.4 | +0.28 | OK | The preview line takes a blue outline on 'preview' |
| 9:11.1 | 16 | The labels then tell us what to change. | labels | `p3` | 0.6 | 9:11.0 | +0.04 | OK | Phase changes: three label rows with empty change slots on 'labels' |
| 9:14.4 | 17 | Made-up statements call for tighter sources | made-up | `mh` | 0.5 | 9:14.4 | -0.06 | OK | Row 1 'Made up' to 'Tighter sources' on 'tighter sources' |
| 9:16.0 | 17 | Made-up statements call for tighter sources | tighter sources | `m1` | 0.5 | 9:15.8 | +0.23 | OK | Row 1 'Made up' to 'Tighter sources' on 'tighter sources' |
| 9:18.2 | 18 | and explicit permission to say a fact is unknown. | permission | `m1b` | 0.5 | 9:18.1 | +0.10 | OK | Row 1 adds 'and permission to say unknown.' on 'permission' |
| 9:22.0 | 19 | Wrong ones call for better context, | wrong | `wh` | 0.5 | 9:22.1 | -0.06 | OK | Row 2 'Wrong' to 'Better context.' on 'better context' |
| 9:23.4 | 19 | Wrong ones call for better context, | better context | `w1` | 0.5 | 9:23.2 | +0.26 | OK | Row 2 'Wrong' to 'Better context.' on 'better context' |
| 9:25.4 | 20 | and facts not found call for a clearer statement | not found | `nf` | 0.5 | 9:25.5 | -0.10 | OK | Row 3 'Not found' to 'A clear list of what complete means.' on 'not found' |
| 9:28.4 | 21 | of what a complete answer holds. | complete answer | `nf2` | 0.5 | 9:28.2 | +0.23 | OK | Row 3 slot fills on 'complete answer' |
| 9:33.4 | 22 | For the insurer’s second run, that points to one decision. | one decision | `dec` | 0.6 | 9:33.1 | +0.29 | OK | Decision panel 'Run B decision' appears on 'one decision' |
| 9:35.6 | 23 | The answer does not go to a regulator as it stands, | does not go | `d1` | 0.5 | 9:35.5 | +0.03 | OK | Stop badge and 'Not sent to a regulator as it stands.' on 'does not go' |
| 9:38.8 | 24 | the next version of the prompt tightens its sources | next version | `d2` | 0.5 | 9:38.8 | -0.03 | OK | 'Next prompt tightens its sources.' on 'next version' |
| 9:41.7 | 25 | and lists what a complete answer covers, | lists | `d2b` | 0.5 | 9:41.8 | -0.11 | OK | 'and lists what a complete answer covers.' on 'lists' |
| 9:46.1 | 26 | and we run that version three times before we call it better. | three times | `d3` | 0.5 | 9:46.1 | -0.01 | OK | 'Run it three times before calling it better.' with a green badge on 'three times' |
