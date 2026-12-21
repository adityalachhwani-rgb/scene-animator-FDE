# Video script: Segment 4

Sorting discovery notes, separating a symptom from its possible causes, writing one testable hypothesis with its baseline, keeping open questions, and turning the answers into a prompt.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer thinking aloud with a colleague. Plain sentences, no rush.
- "Five Whys" is plain English. "Ministry of Housing, Communities and Local Government" and "Local AI Incubation team" are read in full; A I as letters.
- Numbers and dates in words: "December twenty twenty-six", "June and July twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma

---

## Segment 4: From Symptoms to a Testable Hypothesis
*Source: `Segment4_video.html`*

### Scene 1

Our notes don't say which step of a claim is slow, or what makes it slow. Before anything gets fixed, we sort what we saw from what we only heard, and write the guess so evidence can support it or challenge it.

### Scene 2

First we sort the notes. Then we pull the symptom apart from its causes. One cause becomes a hypothesis, with the evidence it needs, and what stays unknown becomes an open question that feeds a prompt.

### Scene 3

Discovery is the early work of finding out what a client needs, and its notes hold three kinds of statement, each deserving a different amount of trust. An observation is something we saw or measured ourselves, such as the dates we read in a claim file. Something we were told comes from a person who knows the work, such as the chief operating officer saying claims are slow, and we take it seriously without having checked it yet. An assumption is something we treat as true that nobody has checked, such as every claim following the same path. We keep the three apart, because a statement repeated in a meeting can start to feel like an observation by the end of it. On the insurer's project, slow is something we were told. It's where the work starts, and we don't yet know what produces it.

### Scene 4

Slow is a symptom, a visible sign that something is wrong, and a cause is whatever produces it. The Five Whys is a questioning habit from manufacturing problem-solving. We ask why, take the answer, and ask why again, to get past the first explanation we hear. Five is a common starting point, never a required count. A single chain of whys can oversimplify, though, since a slow claims process can have several causes at once. The habit of asking why stays; it just runs down several branches. For illustration only, claims might wait for a second review, wait for documents from the claimant, or queue while a file passes between teams. Every answer to a why is a hypothesis, and it needs evidence of its own before we ask the next why.

### Scene 5

One branch is worth writing out in full as a hypothesis, a proposed explanation that evidence can check. Suppose, for illustration only, that the chief operating officer mentioned a review stage when we asked about delays. Our proposal is that claims wait for a second review before payment. Writing it well means saying what would support it and what would challenge it. Claims waiting longest at that review would support it, once we can see how long each stage takes. A long wait at another stage would challenge it, and so would a review that turns out to be quick. We also write down how confident we are, and here it's low, since one conversation produced it. A hypothesis no evidence could challenge tells us nothing, and one that sounds certain is a conclusion we haven't earned. Until that evidence is in, it isn't a finding, and we never report it as the cause.

### Scene 6

Evidence needs a starting point, and in delivery work that starting point is called a baseline, how the process performs today, measured before anything changes. For the review hypothesis, we'd ask the insurer for the time each claim spends at every stage, from the first report to payment. It should come split by claim type, since a simple claim and a disputed one rarely move at the same speed, and it should cover recent months, from the insurer's own records. We don't guess these numbers, and no figure reaches the client until their records supply it. If the records don't exist, collecting them is the first job. Without a baseline, a later report that claims got faster is a story, since nobody can say what they got faster than.

### Scene 7

A government team in the United Kingdom made the same kind of guess about a different process, and published what happened to it. In December twenty twenty-six, the Local AI Incubation team in the Ministry of Housing, Communities and Local Government reported interviews and a survey with nine local housing authorities, run in June and July twenty twenty-six. The team had assumed that matching a household to a property was the slow, error-prone step in temporary accommodation. That turned out to be only partly true. Matching was mainly a problem at scale, and for many authorities it wasn't the main pain point. Fragmented systems, patchy property data and heavy paperwork were all confirmed as obstacles. The interviews separated the part of the guess that held from the part that didn't. Our second review for the insurer is in that position now, a reasonable guess still waiting for its evidence.

### Scene 8

Whatever we haven't established goes on a list of open questions, each with the reason it matters and the person who could answer it. For the insurer, one open question is whether handling times are recorded at every stage, and someone who runs the claims system could answer it. We keep assumptions on the same list, marked as assumptions, so nobody mistakes them for findings. A stakeholder is anyone at the client whose work or decisions the project affects, and a discovery summary they can rely on carries three things: the hypothesis and the evidence it still needs, the facts about the client that we have verified, and the questions that are still open. Anything we cannot trace to a person, a file or a measurement stays out of it, so its readers can see what is solid, what is still a guess, and what we will do next to firm it up.

### Scene 9

A language model can help us prepare for discovery and process what we collect. It can draft interview questions for us to edit, point out gaps in our notes, summarise a transcript, and propose hypotheses worth testing. It cannot replace the conversations, since it knows nothing about this insurer beyond what we give it. If we ask it why insurance claims are slow, it returns a fluent list of causes that are common across the industry, and a general cause is no evidence about this claims process. So every suggestion becomes a candidate to test, we check what a transcript summary left out, and we ask what the client allows us to send to a model, since interview notes can be confidential.

### Scene 10

Once that's settled, what we gathered feeds a prompt, the instructions we give a model when it does part of the work. The goal comes from what the client wants to happen, and for the insurer that means claims that move faster. The context comes from what we have checked, the facts about the claims process, the hypothesis and its confidence, the open questions, and the files that bear on them. The definition of success comes from the measures we agreed, starting from the baseline we asked for. A model cannot supply what the client never told us, so a thin interview produces a thin prompt, however well that prompt is written. A hypothesis, the evidence it needs and a baseline to ask for write most of the prompt before anyone types a word.

---
