# Video script: Segment 7

Week 1, Video 7 (first draft, not approved): precision and recall on answers, the counting rule, critical omissions, pass marks as risk decisions, what a score does not show, and token cost per run.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken.

Pronunciation map (applied to the spoken text only):
- FActScore -> Fact Score
- ChatGPT -> Chat G P T
- AI -> A I
- Foundry -> Foundry

---

## Segment 7: Scoring Answers Against Verified Facts
*Source: `Segment7_video.html`*

### Scene 1

When a model writes an answer, one score can hide a failure that another score would show. Two measures cover this, and they differ in what they divide by. Precision asks, of everything the answer says, how much is supported by the material we supplied. Its denominator is the number of distinct claims made, so it looks at what was said. Recall asks, of everything the answer was required to contain, how much is present. Its denominator is the number of required facts, a list fixed before the run that we call the gold set. The same answer is counted against both totals, and the two can differ. An answer may say little and say it correctly, or cover everything and add inventions. Each denominator answers a different question, so neither number can stand in for the other. What exactly is a claim, the unit that precision counts?

### Scene 2

Precision starts from a plain unit, the claim. A claim is one checkable statement in the answer, and a statement repeated in other words counts once. Precision is the supported claims divided by the distinct claims the answer makes. A claim is supported when the supplied material backs it. Google's Machine Learning Crash Course, in its January twenty twenty six version, defines it for classified items as true positives over true positives plus false positives. The FActScore method, published in May twenty twenty three by Min and colleagues, reports the percentage of atomic facts supported by a reliable knowledge source. It considers precision but not recall. ChatGPT scored fifty eight percent on biographies, with models of that year. A low precision shows invented or unsupported content. A high precision is silent on what was left out. What does the other side of the count look like?

### Scene 3

Recall starts from a list written before the run, the required facts. Each is a single fact the answer must contain, and the verified list is the gold set. Recall is the required facts covered divided by the required facts. Its denominator comes from the gold set and not from the answer, so a short answer cannot shrink it. Google's course gives the matching definition, true positives over true positives plus false negatives. A low recall shows omissions. An April twenty twenty six preprint titled Beyond Precision, version one, argues that factuality evaluation checking only precision overlooks recall, meaning whether the response covers the relevant facts that should be included. It measures against facts from retrieved documents, a different reference from a client's gold set. So one answer can look strong on precision and weak on recall. Why does that make a single number unsafe to rely on?

### Scene 4

Each measure is blind to the other's failure. Take two answers to one question, where the gold set holds ten required facts. The counts are illustrative. The first answer is careful and short. It makes two claims, both supported, so precision is two over two. It covers two of the ten required facts, so recall is two over ten. The second is complete and padded. It makes twenty claims, ten of them supported, and those ten cover every required fact. Precision is ten over twenty, and recall is ten over ten. Which failure matters depends on what the answer is for. If the reader acts on every sentence, invented content hurts most. If the reader relies on completeness, a missing fact hurts most. Neither number alone tells us which answer to trust. What does the counting look like on one worked answer?

### Scene 5

Now we score one worked answer, an illustrative and fictional extract from an insurer's claim file. An answer is free text, so we count supported claims for precision and matched required facts for recall. This counting rule is our own proposal. It is not a published standard, and it is not the preprint's rule. Google's formulas cover classified items, and we adapt the idea. The gold set has four required facts. The first is the loss date, the second is the policy section that applies, the third is the required approval step, marked critical, and the fourth is the appeal window. Answer A makes three distinct claims. Two state the loss date and the policy section correctly, and one is an invented assertion. So precision is two over three. It matched two of four required facts, so recall is two over four. The approval step and the appeal window were omitted, and that is where the rest of recall went. What happens when the prompt changes?

### Scene 6

We change the prompt and run again, scoring on the same four required facts. A comparison is evidence only when both runs face the same facts and the same counting rule. Answer B makes three distinct claims, all supported. They state the loss date, the policy section and the appeal window, and add no further assertion. So precision is three over three, and recall is three over four. Side by side, precision rose from two thirds to one, and recall rose from one half to three quarters. Both numbers improved, and the invented assertion has gone. Still, answer B omits the required approval step, the critical fact. Answer A omitted the same step, so the release decision has not moved. Both answers need revising before release. A better score informs the next change to the prompt and does not settle release. How good must the percentages be before we say yes?

### Scene 7

A pass mark means little unless the counting rule stays fixed from run to run. We propose one, as our own convention, and it is neither a published standard nor the preprint's recall. Repeated claims count once, and each required fact matches at most one claim. A partial answer earns no half credit. An extra supported claim counts in precision and does not count in recall. A contradicted claim counts as unsupported and is flagged. A fact whose right answer is that evidence is unavailable is matched only by saying so. An answer with no claims is reported as that, never scored as perfect. One rule sits above the percentages. If any critical required fact is missing, the answer cannot be released, whatever its scores. A percentage averages facts of unequal consequence. The pass mark is a separate decision. A search for published guidance found no universal threshold, which is a limit of that search and does not show none exists. As a Forward Deployed Engineer, we agree the pass mark with the client as a risk decision. The cost of a wrong or missing fact depends on who acts on it. What do the numbers still leave out?

### Scene 8

A score is a count, and a count answers only the question it was built for. Three things sit outside the numbers. One thing a score does not show is whether claims were split sensibly. One large claim hides several facts, and many tiny claims can flatter the percentage. Another is whether the required facts were the right ones. The last is what the numbers mean to a regulator. The European insurance supervisor's August twenty twenty five opinion on AI governance and risk management takes a proportionate approach in insurance. We treat it as context and draw no pass mark from it. A high score can therefore hide one serious error. A person still reads the answer against what the client will do with it. Producing and scoring an answer uses model capacity, and that has a price. What does one run cost?

### Scene 9

Evaluation consumes tokens too, so each run has a cost beside its score. We record both, so a prompt change is judged on quality and cost together. Microsoft's Foundry documentation on reasoning models, updated in December twenty twenty six, describes a usage object that returns input, cached, output and reasoning token counts, and a total. That is the basis for tracking tokens per run. Product status changes quickly. Microsoft's general availability page, dated the thirtieth of November twenty twenty six, lists Cost as preview and Evaluations as generally available, with some evaluators in preview. We check it again before relying on it. Now the decision for the worked example. Neither answer can go out as it stands, because both omit the critical approval step. This answer does not yet go to a regulator. Before the next run, we change the prompt to require the approval step, to restrict claims to the supplied extract, and to say when evidence is unavailable. Then we score the same four facts again and record the tokens.

---
