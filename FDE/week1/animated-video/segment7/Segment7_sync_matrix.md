# Narration-to-animation synchronization matrix: Segment 7

Generated from the built page by `module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. Tolerance: 0.6 s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.

Page: `Segment7_video.html`. Total runtime 8:43.7. Anchors checked: 186. FAIL: 0. CHECK: 0. Page script errors: 0.

## Media checks by scene

Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing silence over 2.5 s is flagged.

| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |
|---|---|---|---|---|---|---|
| 1 | s01 | 17.1 | 13.608 | 4 | OK |  |
| 2 | s02 | 16.0 | 12.6 | 4 | OK |  |
| 3 | s03 | 65.1 | 56.544 | 18 | OK |  |
| 4 | s04 | 59.9 | 52.104 | 14 | OK |  |
| 5 | s05 | 50.0 | 42.552 | 12 | OK |  |
| 6 | s06 | 43.1 | 37.848 | 11 | OK |  |
| 7 | s07 | 61.5 | 53.76 | 13 | OK |  |
| 8 | s08 | 64.1 | 56.928 | 16 | OK |  |
| 9 | s09 | 55.5 | 47.976 | 14 | OK |  |
| 10 | s10 | 91.4 | 81.12 | 21 | OK |  |

## Largest drifts (listen to these first)

| Lands at | Scene | Element | Anchor | Drift (s) |
|---|---|---|---|---|
| 0:20.3 | 2 | `f1` | pass mark | +0.33 |
| 6:27.5 | 9 | `rev` | person checks | -0.32 |
| 3:42.3 | 6 | `b2` | contradicted | +0.32 |
| 1:48.4 | 4 | `fhead` | claims process | +0.32 |
| 8:24.9 | 10 | `nf2` | complete | +0.32 |
| 0:27.1 | 2 | `f3` | risk | +0.31 |
| 3:22.5 | 5 | `den` | all ten | +0.31 |
| 7:44.3 | 10 | `tot` | thirty | +0.31 |
| 7:03.7 | 9 | `td` | date | +0.30 |
| 5:41.4 | 8 | `grey` | percentages | +0.30 |

## Scene 1: Scoring Answers Against Verified Facts

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:01.0 | 1 | Our answer is one reply about the insurer’s claims process. | answer | `ans` | 0.6 | 0:01.1 | -0.15 | OK | The model's answer appears as a document on 'answer' |
| 0:06.9 | 2 | We hold it against a gold set of ten facts | gold set | `gold` | 0.6 | 0:06.6 | +0.28 | OK | A second document, 'Gold set', appears on 'gold set'; 'Ten verified facts' under it on 'ten facts' |
| 0:07.7 | 2 | We hold it against a gold set of ten facts | ten facts | `ten` | 0.5 | 0:07.5 | +0.21 | OK | A second document, 'Gold set', appears on 'gold set'; 'Ten verified facts' under it on 'ten facts' |
| 0:08.7 | 3 | that someone who knows that process has verified. | someone | `who` | 0.6 | 0:08.7 | +0.04 | OK | A person appears beside the gold set on 'someone'; a green tick lands on it on 'verified' |
| 0:10.7 | 3 | that someone who knows that process has verified. | verified (nudge -0.4 s) | `tick` | 0.5 | 0:10.7 | +0.04 | OK | A person appears beside the gold set on 'someone'; a green tick lands on it on 'verified' |
| 0:12.4 | 4 | Is what it says right, and is what we needed there? | is what | `slots` | 0.6 | 0:12.4 | -0.06 | OK | Two question slots on 'is what'; slot 1 fills on 'right'; slot 2 fills on 'what we needed' |
| 0:13.3 | 4 | Is what it says right, and is what we needed there? | right | `q1` | 0.6 | 0:13.1 | +0.21 | OK | Two question slots on 'is what'; slot 1 fills on 'right'; slot 2 fills on 'what we needed' |
| 0:14.2 | 4 | Is what it says right, and is what we needed there? | what we needed | `q2` | 0.6 | 0:14.2 | -0.01 | OK | Two question slots on 'is what'; slot 1 fills on 'right'; slot 2 fills on 'what we needed' |

## Scene 2: What we will cover

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:17.9 | 1 | First come the two measures and the pass mark, | first | `intro` | 0.5 | 0:18.1 | -0.15 | OK | Intro line; item 1 with its chip on 'measures'; chip 1 fills navy on 'pass mark' |
| 0:19.1 | 1 | First come the two measures and the pass mark, | measures | `i1` | 0.6 | 0:18.9 | +0.21 | OK | Intro line; item 1 with its chip on 'measures'; chip 1 fills navy on 'pass mark' |
| 0:20.3 | 1 | First come the two measures and the pass mark, | pass mark | `f1` | 0.5 | 0:20.0 | +0.33 | OK | Intro line; item 1 with its chip on 'measures'; chip 1 fills navy on 'pass mark' |
| 0:21.8 | 2 | then a hand score of one answer. | hand score | `i2` | 0.6 | 0:21.6 | +0.18 | OK | Item 2 on 'hand score'; chip 2 fills navy on 'one answer' |
| 0:22.9 | 2 | then a hand score of one answer. | one answer | `f2` | 0.5 | 0:22.6 | +0.23 | OK | Item 2 on 'hand score'; chip 2 fills navy on 'one answer' |
| 0:25.2 | 3 | After that, a second run and a bar set by risk, | second run | `i3` | 0.6 | 0:25.0 | +0.16 | OK | Item 3 on 'second run'; chip 3 fills navy on 'risk' |
| 0:27.1 | 3 | After that, a second run and a bar set by risk, | risk | `f3` | 0.5 | 0:26.8 | +0.31 | OK | Item 3 on 'second run'; chip 3 fills navy on 'risk' |
| 0:28.9 | 4 | and last, the review, the cost and the fix. | review | `i4` | 0.6 | 0:29.0 | -0.06 | OK | Item 4 on 'review'; chip 4 fills navy on 'fix'; a connector runs down through the four chips |
| 0:30.5 | 4 | and last, the review, the cost and the fix. | fix (nudge -0.6 s) | `f4` | 0.5 | 0:30.5 | +0.02 | OK | Item 4 on 'review'; chip 4 fills navy on 'fix'; a connector runs down through the four chips |
| 0:30.5 | 4 | and last, the review, the cost and the fix. | fix (nudge -0.6 s) | `spine` | 1 | 0:30.5 | +0.02 | OK | Item 4 on 'review'; chip 4 fills navy on 'fix'; a connector runs down through the four chips |

## Scene 3: Two fractions and a pass mark

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 0:35.2 | 1 | Each question becomes a fraction | fraction | `frames` | 0.6 | 0:34.9 | +0.27 | OK | Three empty column frames fade in on 'fraction' |
| 0:38.4 | 2 | once we decide what we count and what we divide by. | divide by (nudge -0.4 s) | `bars` | 0.5 | 0:38.3 | +0.01 | OK | An empty fraction bar appears in columns 1 and 2 on 'divide by' |
| 0:40.2 | 3 | Precision checks what the answer said. | precision | `h1` | 0.5 | 0:40.2 | -0.06 | OK | Column 1 head pill 'Precision' on 'precision' |
| 0:43.4 | 4 | It takes the correct statements | correct statements | `n1` | 0.5 | 0:43.4 | +0.04 | OK | Numerator 'Correct statements' above the bar on 'correct statements' |
| 0:45.3 | 5 | over every statement the answer made. | every statement (nudge +0.4 s) | `d1` | 0.5 | 0:45.3 | -0.01 | OK | Denominator 'All statements made' below the bar on 'every statement' |
| 0:48.0 | 6 | Recall checks what we needed. | recall | `h2` | 0.5 | 0:48.1 | -0.06 | OK | Column 2 head pill 'Recall' on 'recall' |
| 0:51.2 | 7 | It takes the verified facts the answer found | verified facts | `n2` | 0.5 | 0:51.0 | +0.20 | OK | Numerator 'Verified facts found' on 'verified facts' |
| 0:53.8 | 8 | over every verified fact in the gold set. | every verified fact | `d2` | 0.5 | 0:54.0 | -0.24 | OK | Denominator 'All verified facts' on 'every verified fact' |
| 0:57.5 | 9 | Statements come from the answer, and facts come from the gold set. | statements come | `gs1` | 0.6 | 0:57.6 | -0.06 | OK | 'Counted in the answer.' under column 1 on 'statements come'; 'Counted in the gold set.' under column 2 on 'facts come' |
| 0:59.9 | 9 | Statements come from the answer, and facts come from the gold set. | facts come | `gs2` | 0.6 | 0:59.9 | +0.04 | OK | 'Counted in the answer.' under column 1 on 'statements come'; 'Counted in the gold set.' under column 2 on 'facts come' |
| 1:02.6 | 10 | A pass mark is the level of each that the people responsible | pass mark | `h3` | 0.5 | 1:02.7 | -0.13 | OK | Column 3 head pill 'Pass mark' on 'pass mark'; a level bar with a marker on 'level' |
| 1:03.5 | 10 | A pass mark is the level of each that the people responsible | level | `lvl` | 0.7 | 1:03.7 | -0.20 | OK | Column 3 head pill 'Pass mark' on 'pass mark'; a level bar with a marker on 'level' |
| 1:07.2 | 11 | agree, in advance, is good enough for a stated use. | in advance (nudge +0.5 s) | `adv` | 0.5 | 1:07.2 | -0.02 | OK | 'Agreed in advance.' on 'in advance'; 'For one stated use.' on 'stated use' |
| 1:09.9 | 11 | agree, in advance, is good enough for a stated use. | stated use | `use` | 0.5 | 1:09.7 | +0.13 | OK | 'Agreed in advance.' on 'in advance'; 'For one stated use.' on 'stated use' |
| 1:12.7 | 12 | The two measures pull apart. | pull apart | `p2` | 0.6 | 1:12.5 | +0.19 | OK | Columns fade out fully; two empty example cards appear on 'pull apart' |
| 1:15.2 | 13 | An answer that states one thing, correctly, | one thing (nudge -0.5 s) | `e1` | 0.6 | 1:15.3 | -0.03 | OK | Card 1: one statement chip with a green tick on 'one thing' |
| 1:17.9 | 14 | has perfect precision and finds one fact in ten. | perfect precision | `pr1` | 0.5 | 1:17.9 | +0.02 | OK | 'Precision: 1 correct of 1 = 100%' on 'perfect precision'; 'Recall: 1 found of 10 = 10%' on 'one fact in ten' |
| 1:19.7 | 14 | has perfect precision and finds one fact in ten. | one fact in ten (nudge -0.4 s) | `rc1` | 0.5 | 1:19.7 | +0.02 | OK | 'Precision: 1 correct of 1 = 100%' on 'perfect precision'; 'Recall: 1 found of 10 = 10%' on 'one fact in ten' |
| 1:23.2 | 15 | An answer that states everything it can think of | everything | `e2` | 0.7 | 1:23.4 | -0.18 | OK | Card 2: a dense block of statement chips, some outlined as unsupported, on 'everything' |
| 1:25.2 | 16 | may find most facts and add unsupported ones. | find most | `rc2` | 0.5 | 1:25.3 | -0.12 | OK | 'Recall can be high.' on 'find most'; 'Precision falls with each unsupported one.' on 'unsupported' |
| 1:27.6 | 16 | may find most facts and add unsupported ones. | unsupported | `pr2` | 0.5 | 1:27.9 | -0.27 | OK | 'Recall can be high.' on 'find most'; 'Precision falls with each unsupported one.' on 'unsupported' |
| 1:30.7 | 17 | The sponsor needs both, since a claims decision can go wrong | needs both | `both` | 0.6 | 1:30.6 | +0.06 | OK | Tile 'The sponsor needs both measures.' on 'needs both' |
| 1:33.8 | 18 | on a wrong statement or on a missing fact. | wrong statement (nudge -0.5 s) | `fal` | 0.5 | 1:33.6 | +0.26 | OK | Chip 'Wrong statement' with stop badge on 'wrong statement'; chip 'Missing fact' with warning badge on 'missing' |
| 1:35.7 | 18 | on a wrong statement or on a missing fact. | missing | `mis` | 0.5 | 1:35.4 | +0.30 | OK | Chip 'Wrong statement' with stop badge on 'wrong statement'; chip 'Missing fact' with warning badge on 'missing' |

## Scene 4: Labelling every statement

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 1:42.6 | 1 | Let’s score one answer, and every count in it is illustrative. | illustrative | `illus` | 0.5 | 1:42.5 | +0.13 | OK | Grey pill 'Illustrative counts' appears top right on 'illustrative' |
| 1:45.5 | 2 | The gold set holds ten verified facts | ten verified | `facts` | 0.7 | 1:45.4 | +0.10 | OK | Column of ten fact pills, 'Fact 1' to 'Fact 10', fades in on 'ten verified' |
| 1:48.4 | 3 | about the insurer’s claims process, | claims process | `fhead` | 0.5 | 1:48.1 | +0.32 | OK | Column head 'Gold set, claims process' on 'claims process' |
| 1:51.3 | 4 | and the answer makes eight statements. | eight statements | `stmts` | 0.7 | 1:51.4 | -0.10 | OK | Column of eight statement pills on 'eight statements' |
| 1:53.7 | 5 | We take each statement and look for the fact it matches. | each statement | `ring` | 0.5 | 1:53.7 | -0.04 | OK | A blue ring on Statement 1 on 'each statement'; a dashed probe reaches Fact 1 on 'fact it matches' |
| 1:55.3 | 5 | We take each statement and look for the fact it matches. | fact it matches (nudge -0.5 s) | `probe` | 0.7 | 1:55.3 | +0.01 | OK | A blue ring on Statement 1 on 'each statement'; a dashed probe reaches Fact 1 on 'fact it matches' |
| 1:57.5 | 6 | Six match a fact and say what it says, so they’re correct. | six match | `links` | 0.9 | 1:57.6 | -0.06 | OK | Six green links draw on 'six match'; green ticks and count row 'Correct 6' on 'correct' |
| 2:01.2 | 6 | Six match a fact and say what it says, so they’re correct. | correct | `ok` | 0.5 | 2:01.0 | +0.23 | OK | Six green links draw on 'six match'; green ticks and count row 'Correct 6' on 'correct' |
| 2:05.7 | 7 | One matches a fact but says the opposite, so it’s wrong. | it's wrong | `wrong` | 0.5 | 2:05.7 | -0.04 | OK | A red link from Statement 4 to Fact 4 on 'opposite'; stop badge and 'Wrong 1' on 'wrong' |
| 2:04.7 | 7 | One matches a fact but says the opposite, so it’s wrong. | opposite | `wrongL` | 0.6 | 2:04.6 | +0.13 | OK | A red link from Statement 4 to Fact 4 on 'opposite'; stop badge and 'Wrong 1' on 'wrong' |
| 2:07.9 | 8 | One matches nothing in the gold set or the insurer’s files, | nothing | `probe8` | 0.6 | 2:08.0 | -0.14 | OK | A dashed probe from Statement 8 ends in empty space, 'No match', on 'nothing' |
| 2:11.7 | 9 | so it’s unsupported, what people often call a hallucination. | unsupported | `made` | 0.5 | 2:11.6 | +0.09 | OK | Warning badge on Statement 8 and count row 'Unsupported 1' on 'unsupported'; 'Often called a hallucination.' on 'hallucination' |
| 2:14.3 | 9 | so it’s unsupported, what people often call a hallucination. | hallucination | `hall` | 0.5 | 2:14.1 | +0.18 | OK | Warning badge on Statement 8 and count row 'Unsupported 1' on 'unsupported'; 'Often called a hallucination.' on 'hallucination' |
| 2:18.2 | 10 | Six plus one plus one gives eight, one label for each statement. | eight | `total` | 0.5 | 2:18.3 | -0.11 | OK | Total row '6 + 1 + 1 = 8 statements' on 'eight'; the eight badges pulse once on 'one label' |
| 2:19.2 | 10 | Six plus one plus one gives eight, one label for each statement. | one label (nudge +0.4 s) | `pulse` | 0.8 | 2:19.3 | -0.04 | OK | Total row '6 + 1 + 1 = 8 statements' on 'eight'; the eight badges pulse once on 'one label' |
| 2:23.2 | 11 | Precision puts the six correct statements over all eight made, | six correct | `num` | 0.5 | 2:23.0 | +0.20 | OK | Fraction: '6 correct' on 'six correct'; bar and '8 statements' on 'all eight' |
| 2:24.8 | 11 | Precision puts the six correct statements over all eight made, | all eight (nudge -0.4 s) | `den` | 0.5 | 2:24.8 | +0.00 | OK | Fraction: '6 correct' on 'six correct'; bar and '8 statements' on 'all eight' |
| 2:27.2 | 12 | which is seventy-five percent. | seventy-five | `pct` | 0.6 | 2:27.0 | +0.15 | OK | '= 75%' and the label 'Precision' on 'seventy-five' |
| 2:32.9 | 13 | The wrong and unsupported statements stay in the denominator, | denominator | `rings` | 0.5 | 2:32.8 | +0.17 | OK | Rings on Statements 4 and 8, and on '8 statements', on 'denominator' |
| 2:35.7 | 14 | since the sponsor would have read them too. | read them | `capD` | 0.5 | 2:35.4 | +0.26 | OK | Caption 'Every statement made counts in the denominator.' on 'read them' |

## Scene 5: Labelling every verified fact

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 2:38.9 | 1 | Recall counts from the other side, | recall | `back` | 0.6 | 2:39.0 | -0.10 | OK | Statements, facts and the links from the last count fade back in, statement badges dimmed, on 'recall' |
| 2:42.4 | 2 | so each of the ten verified facts gets a label of its own. | ten verified | `ring` | 0.6 | 2:42.2 | +0.16 | OK | A blue outline runs round the ten facts on 'ten verified' |
| 2:46.6 | 3 | Six were found, the same six the correct statements matched. | found | `fok` | 0.6 | 2:46.5 | +0.09 | OK | Green ticks on Facts 1-3 and 5-7 and count row 'Found 6' on 'found'; the six links pulse on 'same six' |
| 2:47.4 | 3 | Six were found, the same six the correct statements matched. | same six | `pulse` | 0.8 | 2:47.6 | -0.20 | OK | Green ticks on Facts 1-3 and 5-7 and count row 'Found 6' on 'found'; the six links pulse on 'same six' |
| 2:51.7 | 4 | One fact was contradicted by the wrong statement. | contradicted | `fc` | 0.5 | 2:51.7 | -0.02 | OK | Stop badge on Fact 4; count row 'Contradicted 1' on 'contradicted' |
| 2:55.1 | 5 | The convention we use here is simple. | convention | `cv1` | 0.5 | 2:55.0 | +0.06 | OK | Convention tile frame and head 'The convention used here:' on 'convention' |
| 2:59.5 | 6 | A fact the answer gets wrong counts once, as contradicted. | gets wrong | `cv2` | 0.5 | 2:59.3 | +0.27 | OK | Rule 'A fact the answer gets wrong counts once, as Contradicted.' on 'gets wrong'; tick on 'counts once' |
| 2:60.0 | 6 | A fact the answer gets wrong counts once, as contradicted. | counts once (nudge -0.4 s) | `cvk` | 0.5 | 2:60.0 | +0.00 | OK | Rule 'A fact the answer gets wrong counts once, as Contradicted.' on 'gets wrong'; tick on 'counts once' |
| 3:03.2 | 7 | Three facts never appear in the answer, so they’re not found. | three facts | `dash` | 0.6 | 3:03.3 | -0.06 | OK | Facts 8-10 take dashed outlines on 'three facts'; warning badges and 'Not found 3' on 'not found' |
| 3:06.2 | 7 | Three facts never appear in the answer, so they’re not found. | not found (nudge -0.3 s) | `nf` | 0.5 | 3:06.2 | +0.00 | OK | Facts 8-10 take dashed outlines on 'three facts'; warning badges and 'Not found 3' on 'not found' |
| 3:10.6 | 8 | Six plus one plus three gives ten. | ten | `total` | 0.5 | 3:10.3 | +0.28 | OK | Total row '6 + 1 + 3 = 10 facts' on 'ten' |
| 3:11.9 | 9 | The unsupported statement matches no fact, | unsupported statement | `s8` | 0.5 | 3:11.8 | +0.03 | OK | Ring on Statement 8 on 'unsupported statement' |
| 3:17.4 | 10 | so it lowers precision and leaves recall alone. | leaves recall | `only` | 0.5 | 3:17.3 | +0.02 | OK | Label 'Lowers precision only.' beside Statement 8 on 'leaves recall' |
| 3:20.5 | 11 | Recall puts the six facts found over all ten verified facts, | six facts found (nudge -0.3 s) | `num` | 0.5 | 3:20.4 | +0.04 | OK | Fraction: '6 found' on 'six facts found'; bar and '10 verified facts' on 'all ten' |
| 3:22.5 | 11 | Recall puts the six facts found over all ten verified facts, | all ten | `den` | 0.5 | 3:22.2 | +0.31 | OK | Fraction: '6 found' on 'six facts found'; bar and '10 verified facts' on 'all ten' |
| 3:25.4 | 12 | which is sixty percent. | sixty | `pct` | 0.6 | 3:25.2 | +0.19 | OK | '= 60%' and the label 'Recall' on 'sixty' |

## Scene 6: What the two numbers say

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 3:28.9 | 1 | Seventy-five and sixty percent describe two different failures | seventy-five | `c1` | 0.6 | 3:29.0 | -0.11 | OK | Card 'Precision 75%' on 'seventy-five'; card 'Recall 60%' on 'sixty' |
| 3:30.6 | 1 | Seventy-five and sixty percent describe two different failures | sixty (nudge +0.4 s) | `c2` | 0.6 | 3:30.6 | -0.00 | OK | Card 'Precision 75%' on 'seventy-five'; card 'Recall 60%' on 'sixty' |
| 3:34.4 | 2 | in the same answer. | same answer | `same` | 0.5 | 3:34.2 | +0.20 | OK | A small 'Same answer' pill joins the two cards on 'same answer' |
| 3:36.0 | 3 | One statement in four can’t be trusted as it stands, | one statement in four | `d1` | 0.7 | 3:36.0 | -0.06 | OK | Eight statement dots in card 1 on 'one statement in four'; sentence on 'trusted' |
| 3:37.9 | 3 | One statement in four can’t be trusted as it stands, | trusted | `b1` | 0.5 | 3:37.8 | +0.16 | OK | Eight statement dots in card 1 on 'one statement in four'; sentence on 'trusted' |
| 3:39.9 | 4 | and four in ten verified facts are contradicted or not found, | four in ten | `d2` | 0.7 | 3:39.9 | -0.01 | OK | Ten fact dots in card 2 on 'four in ten'; sentence 'Four in ten verified facts are contradicted or not found.' on 'contradicted' |
| 3:42.3 | 4 | and four in ten verified facts are contradicted or not found, | contradicted | `b2` | 0.5 | 3:42.0 | +0.32 | OK | Ten fact dots in card 2 on 'four in ten'; sentence 'Four in ten verified facts are contradicted or not found.' on 'contradicted' |
| 3:45.8 | 5 | so the answer is incomplete however confident it sounds. | incomplete | `inc` | 0.5 | 3:45.5 | +0.21 | OK | Warning badge 'Incomplete' on card 2 on 'incomplete' |
| 3:49.1 | 6 | A preprint on long-form answers from April twenty twenty-six | preprint | `pre` | 0.6 | 3:49.2 | -0.12 | OK | Chip 'Preprint, April 2026' under the cards on 'preprint' |
| 3:55.2 | 7 | reported that existing methods mainly check precision, | mainly check | `f1` | 0.5 | 3:55.2 | +0.07 | OK | Sentence 'Existing methods mainly check precision.' on 'mainly check' |
| 3:57.7 | 8 | and that the models it tested did better on precision than recall. | models it tested (nudge -0.4 s) | `f2` | 0.5 | 3:57.7 | +0.00 | OK | Sentence 'Tested models did better on precision than on recall.' on 'models it tested'; underline on 'precision than' |
| 4:00.1 | 8 | and that the models it tested did better on precision than recall. | precision than | `ul` | 0.5 | 3:59.9 | +0.21 | OK | Sentence 'Tested models did better on precision than on recall.' on 'models it tested'; underline on 'precision than' |
| 4:02.2 | 9 | Mostly right describes precision, | mostly (nudge -0.3 s) | `out` | 0.5 | 4:02.2 | -0.06 | OK | Preprint chip and its sentences fade out on 'mostly'; pill 'Mostly right' drops onto card 1 on 'describes' |
| 4:03.1 | 9 | Mostly right describes precision, | describes | `mr` | 0.5 | 4:03.2 | -0.09 | OK | Preprint chip and its sentences fade out on 'mostly'; pill 'Mostly right' drops onto card 1 on 'describes' |
| 4:06.2 | 10 | and the facts an answer leaves out can be the ones | leaves out | `lo` | 0.5 | 4:06.3 | -0.07 | OK | Ring round the contradicted and not found dots of card 2 on 'leaves out' |
| 4:07.6 | 11 | a claims decision turns on. | claims decision | `tile` | 0.6 | 4:07.7 | -0.08 | OK | Tile 'A missing fact can decide a claims question.' on 'claims decision' |

## Scene 7: A revised prompt, a second run

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 4:12.0 | 1 | Suppose we revise the prompt and run it again on the same gold set. | suppose | `runA` | 0.6 | 4:12.1 | -0.11 | OK | Run A bars and count column on 'suppose'; empty Run B slots on 'run it again' |
| 4:14.2 | 1 | Suppose we revise the prompt and run it again on the same gold set. | run it again | `slotB` | 0.5 | 4:14.0 | +0.20 | OK | Run A bars and count column on 'suppose'; empty Run B slots on 'run it again' |
| 4:18.4 | 2 | The new answer makes nine statements: | nine statements | `hB` | 0.5 | 4:18.1 | +0.29 | OK | Run B column head '9 statements' on 'nine statements' |
| 4:19.8 | 3 | seven correct, one wrong and one unsupported. | seven correct | `cB1` | 0.4 | 4:19.9 | -0.06 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'unsupported' |
| 4:21.2 | 3 | seven correct, one wrong and one unsupported. | one wrong | `cB2` | 0.4 | 4:21.3 | -0.06 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'unsupported' |
| 4:23.1 | 3 | seven correct, one wrong and one unsupported. | unsupported | `cB3` | 0.4 | 4:23.3 | -0.21 | OK | Run B cells fill: 7 on 'seven correct', 1 on 'one wrong', 1 on 'unsupported' |
| 4:25.0 | 4 | Seven verified facts are found, one contradicted and two not found. | seven verified | `rowC` | 0.5 | 4:25.1 | -0.06 | OK | The 'Correct' row takes a blue outline on 'seven verified'; 'Facts not found' cell fills with 2 on 'two not found' |
| 4:29.0 | 4 | Seven verified facts are found, one contradicted and two not found. | two not found | `cB4` | 0.5 | 4:28.8 | +0.20 | OK | The 'Correct' row takes a blue outline on 'seven verified'; 'Facts not found' cell fills with 2 on 'two not found' |
| 4:31.5 | 5 | Precision is seven out of nine, about seventy-eight percent, | seven out of nine | `barP` | 0.9 | 4:31.5 | +0.01 | OK | Run B precision bar grows on 'seven out of nine'; '78%' and line 'Precision: 7 correct out of 9 statements' on 'seventy-eight' |
| 4:33.2 | 5 | Precision is seven out of nine, about seventy-eight percent, | seventy-eight | `vP` | 0.5 | 4:33.2 | +0.00 | OK | Run B precision bar grows on 'seven out of nine'; '78%' and line 'Precision: 7 correct out of 9 statements' on 'seventy-eight' |
| 4:36.1 | 6 | and recall is seven out of ten, which is seventy percent. | seven out of ten | `barR` | 0.9 | 4:36.3 | -0.25 | OK | Run B recall bar grows on 'seven out of ten'; '70%' and line 'Recall: 7 found out of 10 verified facts' on 'seventy percent' |
| 4:38.1 | 6 | and recall is seven out of ten, which is seventy percent. | seventy percent | `vR` | 0.5 | 4:38.1 | +0.03 | OK | Run B recall bar grows on 'seven out of ten'; '70%' and line 'Recall: 7 found out of 10 verified facts' on 'seventy percent' |
| 4:40.0 | 7 | Both rose, while the wrong and unsupported statements are still there. | both rose | `rose` | 0.5 | 4:40.0 | -0.06 | OK | Green ticks on both Run B bars on 'both rose'; rings on the 'Wrong' and 'Unsupported' rows on 'still there' |
| 4:43.9 | 7 | Both rose, while the wrong and unsupported statements are still there. | still there | `still` | 0.5 | 4:43.7 | +0.24 | OK | Green ticks on both Run B bars on 'both rose'; rings on the 'Wrong' and 'Unsupported' rows on 'still there' |
| 4:46.2 | 8 | The gain is one more fact found, on a single run. | one more fact | `gain` | 0.5 | 4:46.2 | +0.01 | OK | Ring on the 'Correct' row on 'one more fact'; warning chip 'One fact, one run.' on 'single run' |
| 4:48.2 | 8 | The gain is one more fact found, on a single run. | single run | `one` | 0.5 | 4:48.0 | +0.22 | OK | Ring on the 'Correct' row on 'one more fact'; warning chip 'One fact, one run.' on 'single run' |
| 4:50.2 | 9 | Answers vary from run to run, which can hide a real gain or fake one. | vary | `p2` | 0.6 | 4:50.3 | -0.01 | OK | Phase fades; caution 1 head 'Variation between runs' on 'vary'; its sentence on 'hide' |
| 4:52.7 | 9 | Answers vary from run to run, which can hide a real gain or fake one. | hide | `c1b` | 0.5 | 4:52.4 | +0.28 | OK | Phase fades; caution 1 head 'Variation between runs' on 'vary'; its sentence on 'hide' |
| 4:56.1 | 10 | A prompt tuned to these ten facts can fail on the next ten, | tuned | `c2` | 0.5 | 4:56.2 | -0.09 | OK | Caution 2 head 'Tuned to one gold set' on 'tuned'; its sentence on 'fail' |
| 4:58.1 | 10 | A prompt tuned to these ten facts can fail on the next ten, | fail | `c2b` | 0.5 | 4:58.0 | +0.05 | OK | Caution 2 head 'Tuned to one gold set' on 'tuned'; its sentence on 'fail' |
| 5:00.2 | 11 | and a fix for one error can create another. | fix | `c3` | 0.5 | 5:00.1 | +0.08 | OK | Caution 3 head and sentence on 'fix' |
| 5:03.5 | 12 | We repeat each run, hold back facts the prompt was never tuned on, | repeat | `a1` | 0.5 | 5:03.6 | -0.10 | OK | Action tile 'Repeat each run.' on 'repeat'; 'Hold back unseen facts.' on 'hold back' |
| 5:05.4 | 12 | We repeat each run, hold back facts the prompt was never tuned on, | hold back (nudge +0.6 s) | `a2` | 0.5 | 5:05.5 | -0.03 | OK | Action tile 'Repeat each run.' on 'repeat'; 'Hold back unseen facts.' on 'hold back' |
| 5:09.0 | 13 | and compare which errors changed. | compare | `a3` | 0.5 | 5:09.0 | +0.02 | OK | Action tile 'Compare which errors changed.' on 'compare' |

## Scene 8: How good is good enough

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 5:17.4 | 1 | Even a real gain leaves the question of how good is good enough. | good enough | `bar` | 0.6 | 5:17.3 | +0.13 | OK | A level bar with a question mark where the pass mark would sit, on 'good enough' |
| 5:20.3 | 2 | The answer depends on the risk of the use, | risk of the use | `axis` | 0.8 | 5:20.0 | +0.30 | OK | A risk axis 'Lower risk' to 'Higher risk' draws under it on 'risk of the use' |
| 5:22.0 | 3 | and the people who carry that risk set it. | people | `ppl` | 0.6 | 5:21.9 | +0.11 | OK | Person figure with 'Set by those who carry the risk.' on 'people' |
| 5:26.9 | 4 | A claims description sent to a regulator | regulator | `p2` | 0.6 | 5:26.8 | +0.07 | OK | Phase changes: card 1 'Sent to a regulator' on 'regulator' |
| 5:29.2 | 5 | justifies a far stricter bar | stricter bar | `hi` | 0.7 | 5:29.4 | -0.19 | OK | Card 1 level marker rises high on 'stricter bar' |
| 5:31.1 | 6 | than an internal summary used to prepare interview questions. | internal summary | `c2` | 0.6 | 5:30.9 | +0.16 | OK | Card 2 'Internal preparation' on 'internal summary'; lower marker on 'prepare' |
| 5:32.8 | 6 | than an internal summary used to prepare interview questions. | prepare | `lo` | 0.6 | 5:32.8 | -0.02 | OK | Card 2 'Internal preparation' on 'internal summary'; lower marker on 'prepare' |
| 5:36.7 | 7 | For the regulator, one unsupported statement can rule the answer out | one unsupported | `stop` | 0.5 | 5:36.9 | -0.23 | OK | Stop badge and 'One unsupported statement can rule it out.' on card 1 on 'one unsupported' |
| 5:41.4 | 8 | whatever the percentages say. | percentages | `grey` | 0.5 | 5:41.1 | +0.30 | OK | Card 1 marker greys; 'Percentages alone do not decide it.' on 'percentages' |
| 5:43.2 | 9 | Supervisors leave the number to the insurer as well. | supervisors | `p3` | 0.6 | 5:43.3 | -0.06 | OK | Cards fade; panel 'EIOPA, European insurance supervisor' on 'supervisors' |
| 5:48.3 | 10 | In its August twenty twenty-five opinion on AI governance, | august | `date1` | 0.5 | 5:48.3 | +0.03 | OK | Date line 'Opinion on AI governance, August 2025' on 'august' |
| 5:52.6 | 11 | the European insurance supervisor, EIOPA, expects insurers | european | `eh` | 0.5 | 5:52.5 | +0.14 | OK | Panel head pill takes a blue outline on 'european' |
| 5:59.1 | 12 | to set their own accuracy levels, in proportion to the risk, | own accuracy | `own` | 0.5 | 5:59.0 | +0.07 | OK | 'Insurers set their own accuracy levels.' on 'own accuracy'; 'In proportion to the risk of each use.' on 'proportion' |
| 6:00.9 | 12 | to set their own accuracy levels, in proportion to the risk, | proportion | `prop` | 0.5 | 6:01.1 | -0.19 | OK | 'Insurers set their own accuracy levels.' on 'own accuracy'; 'In proportion to the risk of each use.' on 'proportion' |
| 6:03.4 | 13 | and it names recall among the metrics. | names recall | `rec` | 0.5 | 6:03.3 | +0.12 | OK | 'Recall is among the metrics named.' on 'names recall' |
| 6:07.9 | 14 | Which rules apply depends on where the client operates, | where the client | `where` | 0.5 | 6:08.0 | -0.16 | OK | Chip 'Rules depend on where the client operates.' on 'where the client' |
| 6:10.0 | 15 | so we agree the pass mark with the client before the run, | agree the pass mark | `tile` | 0.6 | 6:10.2 | -0.18 | OK | Tile 'We agree the pass mark with the client before the run.' on 'agree the pass mark' |
| 6:13.7 | 16 | tied to the use. | tied | `tick` | 0.5 | 6:13.7 | -0.06 | OK | Green tick on the tile on 'tied' |

## Scene 9: Review before an answer leaves our hands

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 6:20.1 | 1 | A pass mark judges how a prompt does on a gold set, | gold set (nudge -0.4 s) | `score` | 0.6 | 6:20.1 | +0.01 | OK | Score card 'Run B scores 78% and 70%' appears on 'gold set' |
| 6:23.3 | 2 | and it says nothing certain about the answer we’re about to send. | the answer | `ans` | 0.6 | 6:23.2 | +0.10 | OK | The answer document with a question mark on 'the answer'; a dotted path toward 'Sponsor' on 'send' |
| 6:24.3 | 2 | and it says nothing certain about the answer we’re about to send. | send (nudge -0.5 s) | `path` | 0.8 | 6:24.2 | +0.07 | OK | The answer document with a question mark on 'the answer'; a dotted path toward 'Sponsor' on 'send' |
| 6:27.5 | 3 | Before it leaves our hands, a person checks it | person checks | `rev` | 0.6 | 6:27.8 | -0.32 | OK | A reviewer figure appears on the path on 'person checks' |
| 6:29.8 | 4 | against the insurer’s files, tracing each statement to its page. | files (nudge -0.5 s) | `files` | 0.6 | 6:29.8 | +0.04 | OK | File pages beside the reviewer on 'files'; phase changes to step 1 and the nine Run B chips on 'tracing' |
| 6:30.8 | 4 | against the insurer’s files, tracing each statement to its page. | tracing | `p2` | 0.6 | 6:30.8 | +0.07 | OK | File pages beside the reviewer on 'files'; phase changes to step 1 and the nine Run B chips on 'tracing' |
| 6:35.7 | 5 | In the second run, seven statements trace cleanly. | seven statements | `seven` | 0.8 | 6:35.5 | +0.14 | OK | Seven chips take green ticks on 'seven statements' |
| 6:39.1 | 6 | The wrong one traces to a page that says otherwise, | wrong one | `wrong` | 0.5 | 6:39.0 | +0.04 | OK | Chip 4 takes a stop badge on 'wrong one' |
| 6:43.4 | 7 | so we correct it from that page or remove it. | correct it | `n2` | 0.6 | 6:43.4 | +0.01 | OK | Step 2 with its arrow; chip 4 turns 'Corrected' on 'correct it' |
| 6:46.8 | 8 | The unsupported one traces to nothing, | unsupported | `made` | 0.5 | 6:46.8 | +0.02 | OK | Chip 9 takes a warning badge on 'unsupported' |
| 6:50.2 | 9 | so we remove it or mark it unknown. | remove it | `unk` | 0.5 | 6:50.3 | -0.07 | OK | Chip 9 turns dashed with 'Unknown' on 'remove it' |
| 6:54.6 | 10 | Whoever checked it then signs by name. | by name (nudge -0.3 s) | `n3` | 0.6 | 6:54.6 | +0.00 | OK | Step 3 with its arrow; signature line 'Checked by a named person.' on 'by name' |
| 6:58.0 | 11 | For a regulated client we keep the trail: the prompt, the files, | keep the trail | `trail` | 0.6 | 6:57.8 | +0.21 | OK | Trail panel 'Kept with the answer' on 'keep the trail'; chips 'Prompt' on 'prompt' and 'Files' on 'files' |
| 6:59.5 | 11 | For a regulated client we keep the trail: the prompt, the files, | prompt | `tp` | 0.4 | 6:59.4 | +0.11 | OK | Trail panel 'Kept with the answer' on 'keep the trail'; chips 'Prompt' on 'prompt' and 'Files' on 'files' |
| 7:00.4 | 11 | For a regulated client we keep the trail: the prompt, the files, | files | `tf` | 0.4 | 7:00.3 | +0.09 | OK | Trail panel 'Kept with the answer' on 'keep the trail'; chips 'Prompt' on 'prompt' and 'Files' on 'files' |
| 7:01.4 | 12 | the model and its version, and the date, | model | `tm` | 0.4 | 7:01.4 | +0.02 | OK | Chips 'Model and version' on 'model' and 'Date' on 'date' |
| 7:03.7 | 12 | the model and its version, and the date, | date | `td` | 0.4 | 7:03.4 | +0.30 | OK | Chips 'Model and version' on 'model' and 'Date' on 'date' |
| 7:05.5 | 13 | so the answer can be explained later. | explained | `expl` | 0.5 | 7:05.4 | +0.16 | OK | Green tick on the trail panel on 'explained' |
| 7:09.1 | 14 | That extra step is what lets us stand behind the answer. | stand behind | `ready` | 0.6 | 7:09.0 | +0.08 | OK | Pill 'Ready to share.' with a green badge on 'stand behind' |

## Scene 10: What checking costs and what to change

| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |
|---|---|---|---|---|---|---|---|---|---|
| 7:14.2 | 1 | Every round of checking costs tokens, so we price it first. | costs tokens (nudge -0.5 s) | `head` | 0.6 | 7:14.2 | +0.04 | OK | Heading 'Cost of checking' on 'costs tokens'; an empty sum card on 'price' |
| 7:16.2 | 1 | Every round of checking costs tokens, so we price it first. | price | `card` | 0.6 | 7:15.9 | +0.25 | OK | Heading 'Cost of checking' on 'costs tokens'; an empty sum card on 'price' |
| 7:19.7 | 2 | This costing example is a separate illustration, | separate | `illus` | 0.5 | 7:19.7 | +0.00 | OK | Grey pill 'Separate illustration' on 'separate' |
| 7:21.9 | 3 | ten test questions with no link to the ten verified facts. | test questions | `sep` | 0.5 | 7:22.1 | -0.15 | OK | Line 'Ten test questions, apart from the scoring example.' on 'test questions' |
| 7:28.8 | 4 | Say each question costs about zero point two zero four units. | zero point (nudge -0.5 s) | `r1` | 0.5 | 7:28.8 | +0.02 | OK | Row '0.204 units a question' on 'zero point' |
| 7:32.7 | 5 | With all ten in a pass, that’s two point zero four units a pass. | all ten | `r2` | 0.5 | 7:32.6 | +0.05 | OK | Row 'x 10 questions in a pass' on 'all ten'; '= 2.04 units a pass' on 'two point' |
| 7:34.6 | 5 | With all ten in a pass, that’s two point zero four units a pass. | two point | `r3` | 0.5 | 7:34.5 | +0.10 | OK | Row 'x 10 questions in a pass' on 'all ten'; '= 2.04 units a pass' on 'two point' |
| 7:37.7 | 6 | Five prompt versions run three times each make fifteen passes, | five prompt | `cols` | 0.8 | 7:37.8 | -0.06 | OK | Grid: five columns on 'five prompt', three rows on 'three times'; '15 passes x 2.04' on 'fifteen' |
| 7:39.8 | 6 | Five prompt versions run three times each make fifteen passes, | three times | `rows` | 0.8 | 7:39.6 | +0.18 | OK | Grid: five columns on 'five prompt', three rows on 'three times'; '15 passes x 2.04' on 'fifteen' |
| 7:41.8 | 6 | Five prompt versions run three times each make fifteen passes, | fifteen | `n15` | 0.5 | 7:41.6 | +0.19 | OK | Grid: five columns on 'five prompt', three rows on 'three times'; '15 passes x 2.04' on 'fifteen' |
| 7:44.3 | 7 | which comes to thirty point six units. | thirty | `tot` | 0.5 | 7:44.0 | +0.31 | OK | '= 30.6 units' on 'thirty' |
| 7:47.9 | 8 | Small here, and it grows with every extra question, | grows | `grows` | 0.5 | 7:47.9 | -0.09 | OK | Sentence 'It grows with questions, versions and prompt length.' on 'grows' |
| 7:50.7 | 9 | version or page of prompt. | version | `extra` | 0.5 | 7:50.8 | -0.06 | OK | The grid gains a faint extra column on 'version' |
| 7:53.7 | 10 | Microsoft Foundry reports token counts with every response, | microsoft foundry | `p2` | 0.6 | 7:53.7 | -0.06 | OK | Panel 'Microsoft Foundry' and 'Reports token counts with every response.' on 'microsoft foundry' |
| 7:59.8 | 11 | and as of December twenty twenty-six, its evaluations | december | `date` | 0.5 | 8:00.1 | -0.29 | OK | Date 'Status, December 2026' on 'december' |
| 8:03.4 | 12 | are generally available, with some evaluators still in preview. | generally available | `ga` | 0.5 | 8:03.6 | -0.22 | OK | 'Evaluations are generally available.' on 'generally available'; 'Some evaluators are still in preview.' on 'some evaluators' |
| 8:05.4 | 12 | are generally available, with some evaluators still in preview. | some evaluators | `prev` | 0.5 | 8:05.5 | -0.07 | OK | 'Evaluations are generally available.' on 'generally available'; 'Some evaluators are still in preview.' on 'some evaluators' |
| 8:07.3 | 12 | are generally available, with some evaluators still in preview. | preview | `ol` | 0.5 | 8:07.1 | +0.23 | OK | 'Evaluations are generally available.' on 'generally available'; 'Some evaluators are still in preview.' on 'some evaluators' |
| 8:08.8 | 13 | The labels tell us what to change. | labels | `p3` | 0.6 | 8:08.7 | +0.01 | OK | Phase changes: three label rows with empty change slots on 'labels' |
| 8:11.4 | 14 | Unsupported statements call for tighter sources | unsupported | `mh` | 0.5 | 8:11.5 | -0.06 | OK | Row 1 'Unsupported' on 'unsupported'; 'Tighter sources,' on 'tighter sources' |
| 8:13.4 | 14 | Unsupported statements call for tighter sources | tighter sources | `m1` | 0.5 | 8:13.1 | +0.23 | OK | Row 1 'Unsupported' on 'unsupported'; 'Tighter sources,' on 'tighter sources' |
| 8:14.8 | 15 | and permission to say a fact is unknown. | permission | `m1b` | 0.5 | 8:14.7 | +0.01 | OK | Row 1 adds 'and permission to say a fact is unknown.' on 'permission' |
| 8:18.5 | 16 | Wrong ones call for better context, | wrong | `wh` | 0.5 | 8:18.6 | -0.06 | OK | Row 2 'Wrong' on 'wrong'; 'Better context.' on 'better context' |
| 8:19.9 | 16 | Wrong ones call for better context, | better context | `w1` | 0.5 | 8:19.6 | +0.28 | OK | Row 2 'Wrong' on 'wrong'; 'Better context.' on 'better context' |
| 8:21.9 | 17 | and facts not found call for a clear statement of what complete means. | not found | `nf` | 0.5 | 8:21.9 | +0.03 | OK | Row 3 'Not found' on 'not found'; 'A clear statement of what complete means.' on 'complete' |
| 8:24.9 | 17 | and facts not found call for a clear statement of what complete means. | complete | `nf2` | 0.5 | 8:24.5 | +0.32 | OK | Row 3 'Not found' on 'not found'; 'A clear statement of what complete means.' on 'complete' |
| 8:29.4 | 18 | For the insurer’s second run, that points to one decision. | one decision | `dec` | 0.6 | 8:29.1 | +0.28 | OK | Decision panel 'Decision for Run B' on 'one decision' |
| 8:31.4 | 19 | The answer doesn’t go to a regulator as it stands, | doesn't go | `d1` | 0.5 | 8:31.4 | +0.04 | OK | Stop badge and 'Not sent to a regulator as it stands.' on 'doesn't go' |
| 8:34.3 | 20 | the next prompt tightens its sources and lists what complete covers, | next prompt | `d2` | 0.5 | 8:34.3 | -0.01 | OK | 'Next prompt tightens its sources' on 'next prompt'; 'and lists what complete covers.' on 'lists' |
| 8:36.9 | 20 | the next prompt tightens its sources and lists what complete covers, | lists | `d2b` | 0.5 | 8:37.0 | -0.13 | OK | 'Next prompt tightens its sources' on 'next prompt'; 'and lists what complete covers.' on 'lists' |
| 8:39.9 | 21 | and we run it three times before we call it better. | three times | `d3` | 0.5 | 8:39.8 | +0.10 | OK | 'Run it three times before calling it better.' with a green badge on 'three times' |
