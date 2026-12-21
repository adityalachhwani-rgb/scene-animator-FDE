# Video script: Segment 4

Sorting discovery notes, separating a symptom from its possible causes, writing one testable hypothesis with its baseline, keeping open questions, and turning the answers into a prompt.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer thinking aloud with a colleague. Plain sentences, no rush.
- "BMJ Quality and Safety" is read B M J Quality and Safety. "Five Whys" is plain English. "Ministry of Housing, Communities and Local Government" and "Local AI Incubation team" are read in full; A I as letters.
- Numbers and dates in words: "twenty seventeen", "December twenty twenty-six", "June and July twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma
- BMJ -> B M J

---

## Segment 4: From Symptoms to a Testable Hypothesis
*Source: `Segment4_video.html`*

### Scene 1

Nothing in those notes says which step of a claim is slow, or what makes it slow. So before anything gets fixed, we sort what we saw from what we only heard, and write the guess in a form the evidence can test.

### Scene 2

We take things in the order the work itself runs. The notes get sorted first, because everything rests on them. Then we pull the symptom apart from its possible causes, and one cause becomes a hypothesis with evidence and a baseline. What stays unknown becomes an open question, and with a model's help the answers feed a prompt.

### Scene 3

Discovery is the early work of finding out what a client needs, and its notes hold three kinds of statement, each deserving a different amount of trust. An observation is something we saw or measured ourselves, such as the dates we read in a claim file. Something we were told comes from a person who knows the work, such as the chief operating officer saying claims are slow, and we take it seriously without having checked it yet. An assumption is something we treat as true that nobody has checked, such as every claim following the same path. We keep the three apart, because a statement repeated in a meeting can start to feel like an observation by the end of it. On the insurer's project, slow is something we were told. It is where the work starts, and nothing in our notes yet says where it comes from.

### Scene 4

Slow is a symptom, a visible sign that something is wrong, and a cause is whatever produces it. The Five Whys is a questioning habit from manufacturing problem-solving. We ask why, take the answer, and ask why again, to get past the first explanation we hear. Five is a common starting point, never a required count. A paper in BMJ Quality and Safety in twenty seventeen, writing about root cause analysis in healthcare, argues that the method follows a single chain of reasons, oversimplifies the problem, and should not be used for those healthcare reviews at all. A slow claims process can have several causes at once, so we keep the habit of asking why and let the answers branch. For illustration only, claims might wait for a second review, wait for documents from the claimant, or queue while a file passes between teams. Each answer to a why is a hypothesis, and we test it against evidence before we ask the next why.

### Scene 5

So we take one branch and turn it into a hypothesis, a proposed explanation that we can test. Suppose, for illustration only, that the chief operating officer mentioned a review stage when we asked about delays. So we propose that claims wait for a second review before payment. It earns its place by saying what evidence would confirm it and what evidence would refute it. It is confirmed if claims wait longest at that review, once we can see how long each stage takes. It is refuted if the long wait sits at another stage, or if the review turns out to be quick. We also write down our confidence, and here it is low, since one conversation produced it. A hypothesis that no evidence could refute tells us nothing, and one that sounds certain is a conclusion we have not earned. So until the evidence arrives, we never report it as the cause.

### Scene 6

Evidence needs a starting point, and in delivery work that starting point is called a baseline, how the process performs today, measured before anything changes. For the review hypothesis, we would ask the insurer for the time each claim spends at every stage, from the first report to payment. We would ask for it split by claim type, since a simple claim and a disputed one rarely move at the same speed. We want recent months, taken from the insurer's own records. We do not guess these numbers, and no figure reaches the client until their records supply it. If the records do not exist, collecting them is the first job. Without a baseline, a later report that claims got faster is a story, since nobody can say what they got faster than.

### Scene 7

A government team in the United Kingdom faced the same question about a different process, and published what it found. In December twenty twenty-six, the Local AI Incubation team in the Ministry of Housing, Communities and Local Government reported interviews and a survey with nine local housing authorities, run in June and July twenty twenty-six. The team had assumed that matching a household to a property was the slow, error-prone step in temporary accommodation. That turned out to be only partly true. Matching was mainly a problem at scale, and for many authorities it was not the main pain point. Fragmented systems, patchy property data and heavy paperwork were all confirmed as obstacles. The assumption was reasonable, and the interviews separated the part that held from the part that did not. For the insurer, our second review sits in exactly that position, a reasonable guess that is still waiting for its evidence.

### Scene 8

Whatever we have not established goes on a list of open questions, each with the reason it matters and the person who could answer it. For the insurer, one open question is whether handling times are recorded at every stage, and someone who runs the claims system could answer it. We keep assumptions on the same list, marked as assumptions, so nobody mistakes them for findings. A stakeholder is anyone at the client whose work or decisions the project affects, and a discovery summary they can rely on carries three things: the hypothesis with its confidence and evidence, the facts about the client that we have verified, and the questions that are still open. Anything we cannot trace to a person, a file or a measurement stays out of it, so its readers can see what is solid, what is still a guess, and what we will do next to firm it up.

### Scene 9

A language model can help us prepare for discovery and process what we collect. It can draft interview questions for us to edit, point out gaps in our notes, summarise a transcript, and propose hypotheses worth testing. It cannot replace the conversations, since it knows nothing about this insurer beyond what we give it. If we ask it why insurance claims are slow, it returns a fluent list of causes that are common across the industry, and a general cause is no evidence about this claims process. So every suggestion becomes a candidate to test, we check what a transcript summary left out, and we ask what the client allows us to send to a model, since interview notes can be confidential.

### Scene 10

So everything we gathered ends up as the raw material of a prompt, the instructions we give a model when it does part of the work. The goal comes from what the client wants to happen, and for the insurer that means claims that move faster. The context comes from what we have checked, the facts about the claims process, the hypothesis and its confidence, the open questions, and the files that bear on them. The definition of success comes from the measures we agreed, starting from the baseline we asked for. A model cannot supply what the client never told us, so a thin interview produces a thin prompt, however well that prompt is written. With a hypothesis, its evidence and a baseline in hand, most of the prompt is written before anyone types a word.

---
