# Video script: Segment 6

Week 1, Video 6 (first draft, not approved): how fluency, factual accuracy and source support differ, the two kinds of hallucination, four kinds of finding, a gold set, claim splitting, checking in both directions, and who signs.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken.

Pronunciation map (applied to the spoken text only):
- Huang -> Hwahng
- FActScore -> Fact Score
- Min -> Min
- ChatGPT -> Chat G P T
- Azure -> Azzure
- Microsoft -> Microsoft
- AI -> A I

---

## Segment 6: Why a Fluent Answer Can Still Be Wrong
*Source: `Segment6_video.html`*

### Scene 1

An answer that reads well gets passed on more easily than one that reads badly. That is a risk, because how an answer reads says little about whether it can be relied on. A model produces the text most likely to come next. Nothing in that process checks the text against the world or a document. Fluency belongs to the writing alone. Take one answer and give it three marks. It reads well, which is fluency. It agrees with the real world, which is factual accuracy. It agrees with the material the model was given, which is source support. Any one mark can be present while the others are missing. A fluent answer can be false, and a true answer can go beyond the document we supplied. So a check names the property it tests. Each property needs its own reference to compare against. What are those references, when a model gets one of them wrong?

### Scene 2

When a model fails against one of those references, the failure is usually called a hallucination. That single word covers two different failures. A survey of hallucination in language models by Huang and colleagues, published in November twenty twenty three and updated in November twenty twenty four, separates the two. Factuality hallucination is a discrepancy between generated content and verifiable real world facts. The same survey describes faithfulness hallucination as a divergence of the generated content from the user's input, or a lack of self consistency. That reference is what we supplied, or what the model said earlier. Picture one answer with two arrows leaving it, one to facts in the world and one to the document we supplied. A statement can fail the first test, the second, or both. The survey sorts failures into kinds, a taxonomy, and it is not an experiment. If a statement is missing from our document, does that make it false?

### Scene 3

That last question matters, because the answer changes what we do next. Source support asks one thing only, which is whether the supplied material backs a statement. Here is a short generic document, and three statements checked against it. The first matches the document. The second says the opposite. The third mentions a detail the document never raises. The second statement is a contradiction, and the document shows it is wrong. The third is unsupported by the document. It may even be true in the world, because a document holds only part of what is true. So unsupported does not mean false. It means we cannot confirm the statement from what we were given. It still needs a decision, because a reader cannot tell it apart from the supported ones. Source support measures agreement with the material, and says nothing about truth beyond it. How many different results can such a check produce?

### Scene 4

A check that returns only right or wrong hides what to do next. Each failure has a different fix, so we name it before we fix it. A contradiction is an answer that conflicts with the material. In plain words, we call it incorrect. An unsupported addition is a statement the material does not contain, and we call that one unsupported. An omitted required fact is something the answer needed and lacks, and we call it missing. Last, some questions have no answer in the material, and then the correct answer is that the evidence is unavailable. Look at the four together, each tag attached to a short statement about one generic document. Each tag points toward a different repair. Naming the finding is the first step of fixing it. To run this check on a real document we need a reference that is fixed in advance. What does that reference look like?

### Scene 5

To run the check on a real document we need a fixed reference. We build one with an example of the work a Forward Deployed Engineer does for a mid size general insurer. A gold set is verified reference material against which responses are judged. We define it before the run, so the answer cannot shape it, and we sample it across ordinary, conflicting and unanswerable cases. Here is a short fictional extract from a process note. It says handlers review low value cases within five working days. Higher value cases go to a senior assessor, and payment waits for the assessor's sign off. From it we write four required facts. Low value cases go to a handler. Higher value cases go to a senior assessor. Payment waits for sign off. The fourth asks how long an assessor takes, and the extract never says. So the correct answer to the fourth is that the evidence is unavailable. How do we split an answer so each part can be checked?

### Scene 6

We have four required facts, so the next input is the answer to be judged. We cut it into pieces small enough to check. Here is an illustrative answer, since no model was run. It says handlers review low value cases within three working days, and a senior assessor takes about two days. A claim is the smallest statement that can be checked alone. The first sentence holds two claims, that handlers review low value cases, and that they do it within three working days. The second sentence holds one. Splitting matters because a sentence mixing a true part with a false part cannot be scored honestly. FActScore, a twenty twenty three method by Min and colleagues, reports the percentage of atomic facts that a reliable knowledge source supports. It measures precision and leaves recall out. It reported fifty eight percent for ChatGPT on biographies in twenty twenty three, which says nothing about today's models. Our splitting rule is written down first. Three claims now sit beside four facts. How do we check them against each other?

### Scene 7

We have three claims and four facts, and a check in one direction alone would miss a whole kind of failure. So we run it twice. Direction one runs from the answer to the material. We label each claim supported, contradicted or unsupported. This finds what is false or invented, and it is the direction FActScore covers. Applied here, the claim that handlers review low value cases is supported. Within three working days is contradicted, since the extract says five. The assessor's two days is unsupported. Direction two runs from the facts to the answer. We mark each required fact present or omitted, and the unanswerable item correctly unavailable or wrongly filled. This finds what is missing. The handler fact is present. The senior assessor and sign off facts never appear, so both are omitted. The unanswerable fact was filled with two days, the same slip seen from the other side. Wrong claims and missing facts come from different directions. Who is responsible for what the check finds?

### Scene 8

Findings do nothing until somebody owns them. A check that nobody owns does not stop a bad answer from going out. Microsoft's Well Architected guidance for testing and evaluating AI workloads on Azure, published in August twenty twenty five, says evaluation and testing are coupled in actual implementation. They complement each other, and evaluation never replaces software testing. A gold set covers only what it contains. Ours never asks about the five working days, so it cannot catch an error there, although direction one can. We extend a set as new cases appear. A named person signs the version that goes out. As a Forward Deployed Engineer, we run the check and present the findings, and we agree with the client who signs before anything is shared. The sign off sits after the check and before anything is shared. With findings and a named owner in place, what do we do with each finding?

### Scene 9

The owner needs a rule for each finding. Each action follows from the kind of finding, so we take them one at a time on the same answer. A contradiction is corrected from the material, so five working days replaces three. An unsupported addition is removed, or backed by a source. An omitted fact is added, or the instructions change so the answer includes it. An unanswerable question is left as evidence unavailable and never filled. The assessor's two days is replaced by a statement that the extract does not say how long an assessor takes. The corrected answer now has every claim supported, and every required fact present or correctly marked unavailable. A named person signs that version, and only then is it shared. That is how an answer that reads well earns the right to be sent. We act on each kind of finding, and the signer is named before the answer leaves.

---
