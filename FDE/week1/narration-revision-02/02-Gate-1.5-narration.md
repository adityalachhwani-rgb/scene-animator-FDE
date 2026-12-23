# 02. Gate 1.5 narration: Week 1, Prompting, Discovery and Evaluations

**Revision 02. Status: PROVISIONAL. Gate 1 is pending, so every script here is a proposal and none is approved.** Prepared 22 December 2026, applying `FDE-Week1-Revision-01-QC.md`. Revision 01 is preserved unchanged in `FDE/week1/narration-revision-01/`.

**Scope.** All seven videos, complete and word for word, in viewing order. Each has a presenter intro, the main narration including its spoken agenda, and one closing section titled Key Takeaways. Nothing is abbreviated, outlined or left as a difference against Revision 01.

**How to read it.** Text under **SPOKEN** is said aloud, exactly as written. Text under **SLIDE TEXT** is read, never spoken. Everything else, including scene headings and square brackets, is navigation.

**Conventions in the spoken text.** Numbers are written as they are said, so no digits appear. Dates are spoken in full. The voice is "we" throughout. Every invented figure, page, reply and conversation is announced as illustrative where it is introduced.

**Timing.** Word counts are of spoken words only, and follow each block. Estimates are given at one hundred thirty-four words a minute, the pace the Draft 1.1 pages voiced at, and at one hundred fifty, the profile's convention.

---

# Video 1. Tokens, Windows and Long Documents

Outcome 1. Main narration 1,064 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,234 words, about 9 minutes 13 seconds at one hundred thirty-four words a minute, about 8 minutes 14 seconds at one hundred fifty.

## 1A. Presenter intro

[Speaker full screen, on camera. No client, no scenario, no numbers.]

**SPOKEN** (83 words)

Hello everyone. A language model processes text in small pieces called tokens. A token might be a whole word, part of a word, or a single mark of punctuation. There is a limit to how many tokens a model can handle in one request, and that limit covers the reply as well as the question. So before we send a long document to a model, we need to know how much room the document takes up and how much room the answer needs.

## 1B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (41 words)

How much of a long document should we send to a language model? We'll work out how much space the reply needs, check whether the model can find the detail that matters, and decide which pages are worth sending at all.

### Scene 2 (agenda). What a model receives

**SPOKEN** (104 words)

A language model does not read our words the way we do. It breaks the text into tokens first, and a token can be a whole word, a fragment of one, or a single mark of punctuation. The split follows patterns in the text rather than the spaces between words. Limits are counted in tokens, and so is pay-per-token billing. When the service reports token usage, we can check the input and output counts separately. Two pages with the same word count can hold different numbers of tokens, so when a client asks whether something fits, we answer in tokens and never in pages.

### Scene 3 (three_column). The window and the output cap

**SPOKEN** (103 words)

The space a model works in has a name. The context window is the total number of tokens the model can take in one request, and our instructions, the document and the reply all draw on that same window. A second limit, the maximum output, sets an upper bound on the length of the reply. Microsoft describes that cap as an upper limit which carries no promise of a reply that long, and raising it does not make the window any larger. The two limits work together in one direction only. To leave more room for the answer, we shorten what we send.

### Scene 4 (artifact). A budget for one request

**SPOKEN** (129 words)

We can put numbers to that, and every number here is illustrative. Say the deployment has a window of one hundred twenty-eight thousand tokens. Our instructions take two thousand and the document takes sixty thousand, so the input is sixty-two thousand. We reserve ten thousand for the reply, which leaves fifty-six thousand of the window unallocated. That is the plan. What the call actually spends is a separate number. Suppose the reply comes back at three thousand tokens. Actual use is sixty-two thousand in and three thousand out, sixty-five thousand in this simplified example, and on a pay-per-token deployment the bill follows that figure rather than the reserve. Published limits differ by model and move with each release, so we read them for the deployment in front of us.

### Scene 5 (artifact). Fitting and finding

**SPOKEN** (178 words)

Fitting inside the window and being used well inside it are different things. Picture a bundle of claim files with one illustrative rule on the middle pages: claims above a set amount need a second approval. We ask which approvals a large claim needs. If the model leans on the opening and closing pages, the answer can read as complete and leave that rule out. A preprint from May twenty twenty-six, which has not been peer reviewed, tested nine models on school-level maths and science questions. Moving the question from the end of the prompt to the middle cost one older model eighty-eight points at sixty-four thousand tokens, and for models of that generation the loss grew as the input got longer. Three of four newer models stayed within six points, and then a different filler text brought the losses back for all four. So the effect depends on the model and on what surrounds the question, and the only way to learn ours is to test it with the facts we care about placed in the middle.

### Scene 6 (numbered_list). Four conditions

**SPOKEN** (116 words)

Knowing that, we can say when putting documents straight into a prompt is a sound design. Four conditions have to hold. The text has to fit with room to spare, which is the arithmetic we just did. It has to arrive as readable text, so the model receives words rather than whatever an unclear scan recovered. The files have to agree with one another, so there is a single answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers have to be reliable, and adds that the closer the supplied material sits to the final answer, the less room there is for error.

### Scene 7 (artifact). The test teams skip

**SPOKEN** (120 words)

That last condition is the one teams skip, so it earns a test of its own. A policy can tell us who approves a claim. How long did that approval take? Even a perfect copy of the policy cannot answer that, because a policy describes what should happen rather than what did. To answer it we need the times when each claim entered and left the approval queue. So before we send anything, we ask what question we are trying to answer, and then whether the pages in front of us could possibly contain the answer. If they could not, no wording will rescue it, and the honest next step is to go and ask for the records that would.

### Scene 8 (grid_2x2). Four ways it fails

**SPOKEN** (114 words)

Each of those four conditions has its own way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. An unclear scan or a tangled table arrives as noise, because a text model receives whatever the extraction recovered. Two versions of the same guidance, dated differently, give the model two answers and no way to tell us which it used. And a question the pages cannot answer produces something that reads like an answer anyway. Those four failures line up one for one with the four conditions, which is what makes the conditions worth checking before a single call is made.

### Scene 9 (two_card). Permission, then the decision

**SPOKEN** (159 words)

Permission is a separate check, and it comes before all four. Confidential material raises the question of who can see what we send. Microsoft's data privacy page for the models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. That statement opens the conversation, and the client's own rules decide what may leave their systems. Then comes the decision we are actually asked to make: send the paperwork whole, or choose the pages. Sending everything spends tokens on every run, and it puts the detail we care about wherever it happens to fall. Choosing the pages takes work before the first call, and it keeps the question, the evidence and the answer close together. We make that choice for each question, and we test it on the client's own material before we say what the model can do.

## 1C. Key Takeaways

[One closing section. The only recap in this lesson.]

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Count in tokens | Limits and charges are counted in tokens, never in pages. |
| Reserve the reply | One window holds the instructions, the document and the reply. |
| Fitting is not finding | A document can fit while the detail we need is passed over. |
| Choose the pages | We send the pages that could answer the question, then test. |

**SPOKEN** (87 words)

Everything a model reads and writes is counted in tokens, so limits and charges are counted there too. One window holds the instructions, the document and the reply, so room for the answer comes out of the same space. A long file can fit and still have its most useful rule passed over. And a page that never recorded a waiting time cannot supply one, however it is worded. So we send the pages that could answer the question, and we test on the client's own files.

---

# Video 2. Reasoning, Repeatability and Cost

Outcome 1. Main narration 1,022 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,189 words, about 8 minutes 52 seconds at one hundred thirty-four words a minute, about 7 minutes 56 seconds at one hundred fifty.

## 2A. Presenter intro

**SPOKEN** (85 words)

Hi everyone. Some language models spend extra tokens working through a problem before they produce the answer we read. We call those reasoning tokens. They add to the time a request takes and to what it costs, and whether that work improves the answer depends on the task. Models also vary. Ask the same question twice and the reply can differ. So when we choose a model and a setting, we need a way to say what we gain and what we pay for it.

## 2B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (39 words)

When is the extra reasoning a model does worth paying for? We'll compare answers across repeated runs, check them against the facts, and work out the cost of a request. Then we'll decide when a single call is enough.

### Scene 2 (agenda). Tokens we never see

**SPOKEN** (93 words)

Some language models generate extra tokens before they write the reply we read. These are reasoning tokens, and the visible answer never shows them. Microsoft documents them for its Azure OpenAI reasoning models: they are billed as output tokens, they take space in the context window, and each response reports how many were generated. So two replies can be the same length on screen and have cost very different amounts to produce. That is the first thing to understand about them. They are real work, and we pay for work we never see.

### Scene 3 (three_column). How much choice a model gives us

**SPOKEN** (114 words)

Models differ in how much choice they give us. Some answer directly, with no separate budget for working through a problem. Some always work through it first. And some let us choose whether to use an extra reasoning step. We may hear that flexibility described as hybrid reasoning, a term vendors use for a model that can answer straight away or think for longer. Microsoft exposes the choice through a setting it calls reasoning effort, whose values run from none up to a maximum, and each model accepts only some of them. The settings depend on the model, so we compare the options on the same task and check whether the extra cost helps.

### Scene 4 (stat_hero). Why the same request varies

**SPOKEN** (105 words)

Even with every setting fixed, the same prompt can return a different answer. A model writes one token at a time, and small differences along the way can send a reply down another path. Temperature sets how much randomness goes into each choice, and setting it to zero reduces the variation without removing it. Microsoft's own guidance says determinism is not guaranteed even when we supply a seed, and describes the seed as a best effort. So we plan for variation rather than promising it away. A client who is told the answers will be identical every time has been told something no model offers.

### Scene 5 (stat_hero). Consistency and accuracy

**SPOKEN** (133 words)

Because answers vary, a single run tells us very little. Suppose, and these counts are illustrative, that we ask the same question about one claim letter five times: on what date was the claim received? Four runs give the same date and one gives another. Agreement is four out of five, which is eighty percent, and that figure is something we can compare after each change to the prompt. Agreement measures consistency and nothing else. All five runs could agree on the wrong date, which is why we also check the answers against the letter itself. Consistency tells us whether the model is steady. Accuracy tells us whether it is right. A model can be steady and wrong, and that combination is the one that fools people, because it looks exactly like reliability.

### Scene 6 (artifact). What one call costs

**SPOKEN** (135 words)

Every one of those runs is a paid call, and the charge has two halves. Microsoft's price list quotes input and output separately, per million tokens, and output costs more per token than input on the models an engineer is likely to reach for. Rates change, so we check the list on the day we quote. Here is an illustrative request. It uses sixty-two thousand input tokens, and the visible reply uses three thousand. For this example we pay two units per million input tokens and eight per million output tokens. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. One call costs zero point one four eight units.

### Scene 7 (two_number). The reserve and the charge

**SPOKEN** (135 words)

Now let the model generate seven thousand reasoning tokens on that same request, with the visible reply still three thousand. The reasoning tokens are billed as output, so the output is ten thousand tokens rather than three. At eight units per million, that output costs zero point zero eight units. The input charge has not moved, so the call costs zero point two zero four units, about thirty-eight percent more for a reply the same length on screen. We have also set aside room for twenty-five thousand output tokens, including any reasoning, so the window can hold whatever the model generates. That reserve is a plan for space. The charge follows the ten thousand it actually generated. Testing multiplies the charge: twenty-five runs at zero point two zero four come to five point one units.

### Scene 8 (two_card). When one call is enough

**SPOKEN** (110 words)

That cost is a reason to ask, before building anything larger, whether one well-written prompt already does the job. Microsoft's architecture guidance from December twenty twenty-six advises using the lowest level of complexity that meets the need, and the lowest level is a single model call with a carefully written prompt. A prompt is usually enough when text goes in and text comes out, when one step does the work, and when a person can review the volume we produce. A single call is one exchange. We send everything the model needs, it replies once, and if the reply is incomplete we write a better prompt and send it again.

### Scene 9 (two_card). A branch, or an agent

**SPOKEN** (158 words)

Some of the work we meet does not fit that shape. If the next step is decided by a condition we can state in advance, a programmed branch handles it: when the claim is above this amount, do that. The interesting case is the one where the next step depends on what the last step returned, in a way we cannot write down beforehand. An agent is a system we give a goal, along with a set of actions it is permitted to take. It chooses one, looks at the result, and decides whether to continue, to stop because the goal has been met, or to hand the question back to a person. Summarising one letter is a single call. Working out why a particular claim is still open, where each answer tells us which record to look at next, is the shape an agent suits. How such a system is built and supervised belongs to later work.

## 2C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Reasoning costs output | Reasoning tokens are billed as output and take room in the window. |
| Consistency is not accuracy | Repeated answers can agree with each other and still be wrong. |
| Price both halves | A call costs its input and its output tokens at different rates. |
| Start with one call | A single call is enough when one step does the work. |

**SPOKEN** (82 words)

Reasoning tokens are the working a model does before it answers, billed as output and held in the same window. Repeated runs can agree with each other and still be wrong, so consistency and accuracy go to a client as two separate findings. A call costs its input and its output tokens at different rates, and testing multiplies that cost. One well-written call is where we start, and an agent earns its place only where the route cannot be fixed in advance.

---

# Video 3. Client Discovery and Stakeholder Conversations

Outcome 2. Main narration 920 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,071 words, about 8 minutes 0 seconds at one hundred thirty-four words a minute, about 7 minutes 8 seconds at one hundred fifty.

## 3A. Presenter intro

**SPOKEN** (75 words)

Hello everyone. Client discovery is the work of finding out what problem a client actually has, before anyone proposes a solution. A client usually arrives with a request, and a request describes what someone wants built. It does not tell us what outcome the business is trying to reach, who is affected, or how anybody would know the work had helped. Those are the things we have to uncover, and we uncover them by asking.

## 3B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (54 words)

A client request can tell us what someone wants built while leaving the business outcome unclear. We'll practise asking questions that uncover the outcome, and identify what still needs to be measured. By the end we can take a one-line request and leave the room with a list of questions rather than a plan.

### Scene 2 (agenda). Three words

**SPOKEN** (113 words)

Three words carry most of this work, and a team that means different things by them argues about the wrong thing. Discovery is the period in which we establish the client's real problem, and it closes before anybody designs a solution. A stakeholder is anyone who can influence the work or who will be affected by it, which reaches well beyond the person who called us. And the executive sponsor is the stakeholder who owns the outcome and usually funds the work. The sponsor can explain why the organisation wants to invest in a change. The people who do the work each day can explain what actually happens in it. We need both.

### Scene 3 (three_column). A request and an agreed outcome

**SPOKEN** (112 words)

The difference between a request and an agreed outcome is the difference between a method and a result. A request names something to do. An agreed outcome names something that will be true when the work has helped, in terms the client can check. A request can be entirely reasonable and still name the wrong method, because the person making it is describing the solution they can picture. So we take the request seriously as evidence of what somebody is worried about, and we treat the outcome as still to be agreed. Until it is agreed, nobody can say whether the work succeeded, and everybody carries a private answer to that question.

### Scene 4 (artifact). The request as it arrives

**SPOKEN** (98 words)

Here is the kind of request that arrives. A mid-size general insurer has engaged us. Its chief operating officer, the executive responsible for how the business runs day to day, says claims are too slow. Customer complaints are rising, the regulator has started asking questions, and the board wants an artificial intelligence solution within the quarter. That is all we have been given. There are no measurements, no description of the claims process, and no name against the problem. Every one of those four statements reports something somebody has noticed, and none of them says what to fix.

### Scene 5 (artifact). Gaps become questions

**SPOKEN** (95 words)

Each statement hides a question, and we write the question down rather than answering it. Too slow compared with what, and for which claims? Complaints about what: the delay, or something else? What exactly has the regulator asked, and of whom? And is an artificial intelligence solution the answer, or the first idea that came up in a board meeting? Every gap stays open with its answer blank. Any number or cause we supplied now would be ours, and the client would hear it back from us later as though it had always been theirs.

### Scene 6 (grid_2x2). Four kinds of question

**SPOKEN** (122 words)

Four kinds of question carry most of an interview, and each one fits a different gap. Nobody has described the process, so we need an open question, which invites the client to tell the story in their own words. The request leans on a word like slow, so we need a probing question, which follows what was just said and goes a level deeper. There are no numbers, so we need a quantifying question, which turns a word into a number: how many, how long, how often. And nobody owns the problem, so we close with a confirming question, which says back what we understood and asks whether it is right, catching our misreading while the person is still in the room.

### Scene 7 (artifact). A rehearsal

**SPOKEN** (127 words)

Let's rehearse the kind of conversation this turns into. These replies are illustrative, and none of them is a fact about this insurer. We ask, can you walk me through what happens after a claim arrives? The sponsor says, the team checks the paperwork and sends it for review. We follow what was just said. Where do customers say they are waiting? Usually after they send the documents. That is still a word without a number, so we ask, how long do they wait at that point? I would need to check the records. So we confirm. Can we get the dates when documents arrive and reviews begin, and who can verify those dates? We leave the timing and the owner open until somebody can confirm them.

### Scene 8 (numbered_list). Three lists

**SPOKEN** (100 words)

What we take out of a conversation like that is three lists, kept apart on purpose. The first holds what people actually said, in their own words and under their names. The second holds our assumptions, each labelled as ours and marked to confirm with the person who could settle it. The third holds what we still need to request: the dates documents arrive and reviews begin, the complaint records, whatever the regulator has asked in writing, and the name of whoever owns the claims process. Nothing moves from the second list to the first until somebody tells us directly.

### Scene 9 (two_card). What we decide next

**SPOKEN** (99 words)

The first conversation ends on a decision, and it is not a decision about what to build. It is a decision about what to ask for next, and from whom. On what we have heard, the wait after documents arrive is the first thing worth measuring, and the person who runs the claims system is the one who can produce those dates. We take that to the sponsor as a request rather than as a finding, because we have a direction and no evidence yet. Choosing the next question well is most of what makes the second conversation useful.

## 3C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| A request names a method | The outcome the client will judge us by is still to be agreed. |
| Gaps become questions | Every gap in a request is written down with its answer blank. |
| Four kinds of question | Open, probing, quantifying and confirming each fill a gap. |
| Decide what to ask next | The first conversation ends on a request, never on a finding. |

**SPOKEN** (76 words)

Client discovery turns a request into a problem we understand before anybody builds. A request names a method, and the outcome the client will judge us by is still to be agreed. Every gap we find becomes a written question with its answer left blank. Open, probing, quantifying and confirming questions each fill a different gap. And the first conversation closes on a request for evidence, named and addressed to somebody, rather than on a finding.

---

# Video 4. From Symptom to Testable Hypothesis

Outcome 2. Main narration 1,017 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,171 words, about 8 minutes 44 seconds at one hundred thirty-four words a minute, about 7 minutes 48 seconds at one hundred fifty.

## 4A. Presenter intro

**SPOKEN** (74 words)

Hi everyone. When a client tells us something is too slow, they have described a symptom. A symptom is a visible sign that something is wrong, and it is not the same as the cause. To be useful, we have to turn that symptom into a hypothesis, which is a proposed explanation stated clearly enough that evidence could support it or weaken it. Then we go looking for the evidence that would settle it.

## 4B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (49 words)

How do we test a possible cause of a business problem? We'll turn a symptom into a hypothesis, choose a baseline, and decide what evidence would make us change our minds. By the end we can say what we believe, how confident we are, and what would settle it.

### Scene 2 (agenda). Four words, before the example

**SPOKEN** (97 words)

Four words make this work possible, and they come before any example. An observation is something we saw or measured ourselves. Something we were told comes from a person who knows the work, and we take it seriously without having checked it. An assumption is something we treat as true that nobody has checked. And a hypothesis is a proposed explanation, stated so that evidence can support it or weaken it. Keeping the first three apart matters, because a statement repeated three times in a meeting starts to feel like an observation by the end of it.

### Scene 3 (two_card). The symptom, and a habit for getting past it

**SPOKEN** (153 words)

Here is the request where that sorting starts to matter. A mid-size general insurer has told us its claims are too slow, and that is everything we have: no measurements, no process detail, no named owner. Slow is a symptom, which means a sign we can observe rather than the problem producing it, and a cause is whatever produces it. One way past the first explanation we hear is the Five Whys, a questioning habit from manufacturing problem-solving. We ask why, take the answer, and ask why again. Five is a common starting point and never a required count. A single chain can oversimplify, because a process people call slow often has several causes running at once, so the habit stays and it runs down several branches. For a claims process those branches might include waiting for a review, waiting for documents from the claimant, and queuing while a file passes between teams.

### Scene 4 (artifact). One branch, written as a hypothesis

**SPOKEN** (117 words)

One branch is worth writing out in full, and this is illustrative. For claims that require a second approval, we suspect that time in the approval queue accounts for much of the delay. Writing it well means saying what would support it and what would weaken it. We ask for the time each eligible claim entered the queue and the time the reviewer picked it up. We compare that wait with the full processing time over the same period. If even the slowest claims spend very little time in this queue, our explanation gets weaker. And a second bottleneck somewhere else can coexist with this one, so weakening our hypothesis is not the same as finding nothing.

### Scene 5 (artifact). A rule is not a delay

**SPOKEN** (106 words)

There is something we deliberately did not do there. The claims paperwork contains a rule: claims above a set amount need a second approval. That rule tells us the approval exists and when it applies. It says nothing about how long anybody waits for it, how many claims reach it, or whether a queue forms at all. A rule describes what the organisation intends. A delay is a measurement of what happens, and no amount of reading the rule produces one. This is the step that separates a plausible story from a finding, and it is the step most often skipped when a deadline is close.

### Scene 6 (numbered_list). The baseline

**SPOKEN** (129 words)

The comparison needs a baseline, which in delivery work means how a process performs today, measured before anything changes. We ask for the time each claim spends at every stage, from first report through to payment. We ask for it split by claim type, because a straightforward claim and a disputed one rarely move at the same speed, and an average across both can hide the pattern entirely. We ask for recent months, from the client's own records. We do not estimate these numbers, and no figure reaches the client until their records supply it. If the records do not exist, collecting them becomes the first piece of work. Without a baseline, a later report that claims got faster is a story, because nobody can say faster than what.

### Scene 7 (numbered_list). Confidence, open questions and who verifies

**SPOKEN** (128 words)

Until those dates arrive, the hypothesis carries a confidence, and ours is low, because one conversation produced it. Everything we have not established goes on a list of open questions, each with the reason it matters and the person who could answer it. Is the time of entry to the approval queue recorded at all, and who runs the system that would hold it? Assumptions go on the same list, marked as assumptions. And somebody has to verify a finding before it is reported: the person who owns the claims records confirms the dates are what we think they are, and their name goes beside the figure. A hypothesis no evidence could weaken tells us nothing, and one that sounds certain is a conclusion we have not earned.

### Scene 8 (two_card). Where a model helps

**SPOKEN** (122 words)

A language model can help with the preparation and the processing around those conversations. It can draft interview questions for us to edit, point out gaps in a set of notes, summarise a transcript, and suggest hypotheses worth testing. It cannot hold the conversations, and it knows nothing about this client beyond what we give it. Ask it why insurance claims are slow and it returns a fluent list of causes common across the industry, and a cause that is common in general is no evidence about this claims process. So every suggestion is a candidate to test, we check what a summary left out, and we ask the client what we are permitted to send, because interview notes can be confidential.

### Scene 9 (flow). What goes into the prompt

**SPOKEN** (116 words)

All of that decides what we can responsibly put in front of a model. The verified facts go in, because somebody can point to where each one came from. The hypothesis goes in with its confidence, described as a proposal to test. The open questions go in as questions the model is told it cannot answer. What stays out is a number we invented, a cause we assumed, or a process description nobody has confirmed. A model has no way of knowing which of our inputs we were sure about, so anything we hand it may come back looking like a finding. A thin conversation produces a thin prompt, however carefully the prompt itself is written.

## 4C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Sort the evidence | Observed, told and assumed each earn a different amount of trust. |
| A rule is not a delay | A written rule describes intent, and measurement shows waiting. |
| Say what would weaken it | A hypothesis names its evidence on both sides and its confidence. |
| Ask for the baseline | Time by stage and by claim type shows where the work starts. |

**SPOKEN** (80 words)

Notes from a client conversation hold observations, things we were told and assumptions, and each earns a different amount of trust. A written rule tells us what should happen, and only measurement tells us where claims actually wait. A hypothesis worth keeping names what would support it, what would weaken it, and how confident we are today. And before anybody claims an improvement, we ask for a baseline: time by stage and by claim type, from the client's own records.

---

# Video 5. Goal, Context and Success

Outcome 3. Main narration 1,040 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,210 words, about 9 minutes 2 seconds at one hundred thirty-four words a minute, about 8 minutes 4 seconds at one hundred fifty.

## 5A. Presenter intro

**SPOKEN** (84 words)

Hello everyone. When we write a prompt for a language model, we can describe the steps we want followed, or we can describe the result we want and let the model work out how to get there. The second approach is goal-oriented prompting, and it matters most when the model is deciding its own next step. For that to work, three things have to be on the page: what we want, what the model needs to know, and how we will judge the answer.

## 5B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (48 words)

How do we tell an agent what a good result looks like? We'll turn the answers from a client conversation into a prompt, and check two possible responses against the same evidence. By the end we can write a prompt whose success is stated before we send it.

### Scene 2 (agenda). Three headings

**SPOKEN** (107 words)

Writing a prompt this way has a name. Goal-oriented prompting means describing the outcome we want and the conditions it has to meet, rather than listing the steps we want followed. We organise it under three headings, Goal, Context and Success, which we shorten to GCS. The goal states the result we want, in a sentence the sponsor would recognise as their own. The context gives the model what it cannot know by itself: who the answer is for, the facts we have verified, and the material it may use. And success says what a good answer looks like, in terms we can check when it arrives.

### Scene 3 (two_card). Why an agent needs all three

**SPOKEN** (133 words)

Those three headings matter most when an agent is choosing its own actions. When we fix the steps ourselves, the instructions can be short, because we have already decided what happens and in what order. Converting a file, pulling a date out of a letter, reformatting a table: each has a known output and a fixed route to it. An agent has no fixed route. We give the agent a goal, tell it which evidence it can use, and describe what counts as finished. If a record is missing, the agent can ask for it or stop for review. The words of the prompt guide that behaviour. The application controls which records and tools the agent can actually reach, so the prompt and the software controls do different jobs, and we need both.

### Scene 4 (artifact). Two questions, and two pages

**SPOKEN** (111 words)

Suppose the sponsor wants to know why claims are slow. That is the question behind the engagement, and it is not yet a question we can put to a model. For our illustration we have two pages. Page one says that claims above a set amount need a second approval. Page two says that payment follows the required approvals. Neither page gives a waiting time. So we can describe the steps, and we can check whether the documents report a delay. To explain the cause we would need more evidence. The smaller question is the one we agreed during discovery, and it is the one both of our prompts will ask.

### Scene 5 (grid_2x2). Context that earns its place

**SPOKEN** (124 words)

Each piece of context is there because something goes wrong without it. We name who the answer is for, because a note for a regulator and a note for a claims handler are different pieces of writing. We name the pages the model may use, and we allow nothing else. We set a shape for the answer, so it can be read quickly. And we give the model an out, a sentence telling it what to write when the pages do not say. That last one is doing real work here. The approval rule is on the page, so it is context. The waiting time is on no page we hold, so the prompt has to make room for the model to say so.

### Scene 6 (two_card). Two kinds of criteria

**SPOKEN** (117 words)

Success is the heading most often left out, and it is the one that makes a prompt testable. A success criterion in the prompt tells the model what to aim for: the form, the length, what each statement must rest on, and what to do with the unknown. Discovery supplies all three headings. What slow means to the sponsor sharpens the goal. The pages the client agreed to share become the context. The way the sponsor wants findings presented shapes success. Acceptance criteria are a separate instrument. People set them, usually with the client, and they decide whether a particular answer passes. The prompt's criteria steer the model. Acceptance criteria let a person judge what comes back.

### Scene 7 (two_card). The same question, written two ways

**SPOKEN** (120 words)

Here are the two prompts, asking the same question of the same two pages. The plain one says: describe the approval and payment steps in these pages, and tell us whether the pages report a delay. The goal-oriented one says: describe the approval and payment steps and say whether the documents report a delay. Write for the chief operating officer, using only the two supplied pages. Give one short line per step and cite its page. If the pages give no evidence of a delay, write delay information not found. Same question, same evidence. The difference is that the second one says who the answer is for, what may be used, and what to write when the answer is absent.

### Scene 8 (artifact). Two possible replies

**SPOKEN** (118 words)

Here are two possible replies, and both of them are illustrative. The first says claims wait for a second approval, which slows down payment. Where is the evidence for that wait? Page one tells us when a second approval is required. It gives no waiting time at all, so the reply has gone beyond what we hold. The second says: claims above the set amount need a second approval, page one. Payment follows the required approvals, page two. Delay information not found. We can trace both steps to their pages, and we also know exactly which information to ask for next. The second reply is shorter and duller, and it is the one a sponsor can act on.

### Scene 9 (artifact). Where the prompt goes, and what we decide

**SPOKEN** (162 words)

A prompt like that needs somewhere to go. On Microsoft Foundry it travels inside a model call, which names a deployment, a model made available inside a Foundry project, and carries standing instructions and the user's input as separate parts. The goal, the limits and the success criteria are standing guidance, so they travel as the instructions, in what the vendors call a developer or system message, which takes priority over the user's own words. The question and the two pages travel as the user's input. Then comes the decision. On this evidence we report the steps, we do not report a cause, and we ask for the queue times that would let us. An authorised agent could request that timing log itself, or hand the question back to us. Neither prompt guarantees a good answer. Comparing them properly means running both on the same deployment and keeping the outputs, and that belongs to the practical work rather than to this explanation.

## 5C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Goal, Context, Success | A prompt states the result, the evidence allowed and the test. |
| Agents need all three | A goal, permitted evidence and a way to know it has finished. |
| Controls are not words | The application decides what an agent can actually reach. |
| Discovery fills the headings | What the sponsor means, what they share, how they judge it. |

**SPOKEN** (86 words)

Goal-oriented prompting puts the outcome first and lets the route to it stay open. Goal, Context and Success name the three decisions: what finished looks like, which evidence the model may use, and the test we apply when the answer arrives. An agent needs all three because it chooses its own next step, and the application, rather than the prompt, decides what it can actually reach. Discovery fills every heading, and an answer we can trace to a page is one a sponsor can act on.

---

# Video 6. Hallucination, Gold Sets and Checking an Answer

Outcome 4. Main narration 1,004 words in 9 scenes. Assembled with the presenter intro and the Key Takeaways: 1,162 words, about 8 minutes 40 seconds at one hundred thirty-four words a minute, about 7 minutes 45 seconds at one hundred fifty.

## 6A. Presenter intro

**SPOKEN** (74 words)

Hi everyone. A language model can produce a clear, confident sentence that contains something untrue. Fluency is how naturally an answer reads. Factual support is whether its statements match evidence we can point to. The two come apart more often than people expect, and the better an answer reads the easier it is to miss. So before any answer reaches a client, somebody has to check what it says against what we can verify.

## 6B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (52 words)

How do we check a fluent answer before sending it to a client? We'll test each statement against the records, look for the facts it left out, and decide what a reviewer needs to correct. By the end we can take an answer apart and say exactly what is wrong with it.

### Scene 2 (agenda). Three terms

**SPOKEN** (130 words)

Three terms make the checking possible, and they come before any answer. Factual support means a statement can be traced to evidence somebody has checked. A hallucination is a statement a model produces that conflicts with the evidence, or that has nothing verified behind it. A survey published in twenty twenty-three by researchers at the Harbin Institute of Technology and Huawei separates two kinds: answers that conflict with facts about the world, and answers that drift from the instructions or the material we supplied. The second kind matters most on client work, because we hand the model the client's files and expect it to stay inside them. And a gold set is the set of facts a knowledgeable person has checked and agreed are required for the task in hand.

### Scene 3 (two_card). Why fluent answers go wrong

**SPOKEN** (117 words)

It helps to know why these errors happen. A model generates plausible continuations: it writes what usually comes next in text of this kind. A sentence describing a fraud review panel fits a claims process in general, so it reads naturally whether or not the insurer in front of us has one. Fluency makes an error harder to notice. It is not what makes something an error. A claim counts as contradicted when it conflicts with our evidence, and unsupported when nothing in our evidence backs it, however well or badly it happens to be written. The gap widens wherever the client's own files are silent, unless our prompt gave the model a way to say so.

### Scene 4 (artifact). The gold set

**SPOKEN** (92 words)

For this exercise, suppose a claims specialist has checked four facts. The team logs the claim when the loss is reported. A handler checks the policy cover. The handler can approve payments within their limit, without a manager signing off. And the handler also requests any missing documents. Those four facts are our gold set. They came from the client's own records, and one person who does the work has confirmed each one. Every fact is small enough to settle on its own, which is what makes the checking possible at all.

### Scene 5 (artifact). The answer, split into claims

**SPOKEN** (115 words)

Now here is a possible summary, and it is illustrative. The team logs a claim when the loss is reported. A handler checks the policy cover, and a manager must approve every payment. A fraud panel reviews every claim. Three sentences, and the first move is to split them, because a sentence can be half right. The first sentence holds one claim. The second holds two, one about the cover check and one about the manager, and either can be right while the other is wrong. The third holds one more. So three sentences give us four claims to check, and judging the summary as a whole would give one verdict where we need four.

### Scene 6 (grid_2x2). Checking in both directions

**SPOKEN** (145 words)

We check in two directions, and the first runs from the answer to the evidence. Logging the claim and checking the cover are correct, because each matches a fact in the gold set. The manager rule conflicts with the handler's authority to approve a payment alone, so that claim is contradicted. Our evidence says nothing about a fraud panel, so that claim is unsupported. Two correct, one contradicted, one unsupported, which accounts for all four claims. Now we check the other way, from the gold set back to the answer. Which required fact did the summary leave out? The handler requests missing documents. The summary never mentions it. Two facts found, one contradicted, one omitted, which accounts for all four facts. And we would never have spotted that gap by reading the summary alone, which is the whole reason for checking in the second direction.

**SLIDE TEXT** (not spoken, appears as the scene's table)

| What we check | Correct or found | Contradicted | Unsupported | Omitted |
|---|---|---|---|---|
| Four claims in the answer | 2 | 1 | 1 | — |
| Four required facts in the gold set | 2 | 1 | — | 1 |

### Scene 7 (numbered_list). What makes a gold set useful

**SPOKEN** (149 words)

That sorting is only as good as the gold set behind it. The facts come from the client's own records, checked by somebody who can judge them, and each one is small enough to settle alone. No universal number says how many facts are enough. Four is sufficient to show the method and far too few to judge a system. A small set exposes obvious failures, and telling whether a change helped takes more than that. The set has limits we keep in view. Two reviewers can disagree about a fact. Facts go stale, so if the insurer changes its payment limits, the fact about the handler's authority changes with it. A set reflects only what its builders thought to ask. And a prompt tuned until it scores well on one set may simply have learned that set, so we hold some facts back and never tune against them.

### Scene 8 (two_card). Testing and evaluating

**SPOKEN** (112 words)

Checking answers this way sits beside the software testing we already do, and the two answer different questions. Software testing checks that code does what its specification says, and we fix the expected result in advance. Evaluating a model's output asks whether answers are good enough when the output varies between runs and no single wording is the only correct one. Each catches failures the other cannot see, so a project needs both. On a claims summary that means two sets of checks on one feature. Unit tests confirm that the code fetches the right records and returns the summary in the agreed format. The gold set scores what the summary says.

### Scene 9 (flow). The correction, and the signature

**SPOKEN** (92 words)

The exercise ends on a decision about this answer, and the decision is a short list of corrections. Before sharing the summary, the senior handler corrects the approval rule, removes the unsupported claim about the panel, and adds the request for missing documents. The handler then checks the revised wording against the records and signs off on that version. Their name goes beside the date, the model and its version, and the prompt that produced the original. When the chief operating officer asks who checked this, there is a person to name.

## 6C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Fluency hides errors | Fluent writing makes a wrong claim harder to notice. |
| Check both directions | Claims against the records, then required facts back. |
| An omission is a failure | A fact the answer never mentions is one nothing points at. |
| A person signs it off | Somebody who knows the records corrects and signs the answer. |

**SPOKEN** (84 words)

Fluency tells us how an answer reads, and it is not what makes a claim right or wrong. So we split an answer into checkable claims and run the check in both directions: each claim against the records, then each required fact back to the answer. A claim can be correct, contradicted or unsupported, and a required fact the answer never mentions is an omission. And a person who knows the records corrects the answer and signs the version that goes to the client.

---

# Video 7. Precision, Recall and Deciding What Is Good Enough

Outcome 4. Main narration 1,101 words in 10 scenes. Assembled with the presenter intro and the Key Takeaways: 1,252 words, about 9 minutes 21 seconds at one hundred thirty-four words a minute, about 8 minutes 21 seconds at one hundred fifty.

## 7A. Presenter intro

**SPOKEN** (70 words)

Hello everyone. Once we can check an answer statement by statement, the next question is how to score it. Two measures do most of the work. One asks how much of what the answer said we can trust. The other asks how much of what we needed it actually included. They are different questions, an answer can do well on one and badly on the other, and we need both.

## 7B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (50 words)

How much of an answer can we verify, and how much did it leave out? We'll calculate precision and recall, compare two runs, and decide whether the remaining errors matter for the intended use. By the end we can score an answer and say what the score does not cover.

### Scene 2 (agenda). Two fractions, two denominators

**SPOKEN** (121 words)

Both measures are fractions, and the whole difference between them is what we divide by. A gold set, here, is ten facts about a claims process that somebody who does the work has verified and agreed we need. For precision we start with the claims the answer actually made, count how many are correct, and divide by the number of claims in the answer. So precision asks how much of what the model said we can trust. For recall we start with the required facts, count how many the answer stated correctly, and divide by the number of required facts. So recall asks how completely the answer covered the ground. Claims come from the answer. Facts come from the gold set.

### Scene 3 (two_card). Why neither works alone

**SPOKEN** (116 words)

The two measures pull apart, which is why neither is any use on its own. An answer that makes one claim and gets it right has perfect precision and has told us almost nothing. An answer that says everything it can think of may cover most of the required facts and carry invented ones alongside them. One convention makes the arithmetic work, and it is a proposal still open for review: we assume each correct claim matches one distinct required fact, and a fact the answer gets wrong is counted once, as contradicted. A pass mark is the level of each measure that the people responsible agree, in advance, is good enough for a stated use.

### Scene 4 (artifact). Scoring the first run

**SPOKEN** (102 words)

Let's score one answer, and every count here is illustrative. The gold set holds ten required facts. The answer makes eight claims. Six are correct. One says a manager must approve every payment, while our evidence says the handler can approve within their limit without a manager signing off, so that claim is contradicted. One matches nothing in the gold set or in the records, so it is unsupported. Six and one and one gives eight. Precision is six out of eight, which is seventy-five percent. The contradicted and unsupported claims stay in the denominator, because a sponsor would have read them.

### Scene 5 (artifact). Counting from the other side

**SPOKEN** (85 words)

Recall counts from the other side, so each of the ten required facts gets a label. Six were found, the same six the correct claims matched. One was contradicted, by the claim about the manager. Three never appear in the answer at all, so they are omitted. Six and one and three gives ten, which checks that the counting held. The unsupported claim matches no required fact, so it lowers precision and leaves recall alone. Recall is six out of ten, which is sixty percent.

### Scene 6 (two_card). What the two numbers say

**SPOKEN** (114 words)

Seventy-five percent and sixty percent describe two different failures in the same answer. Precision at seventy-five says one claim in four cannot be trusted as it stands. Recall at sixty says four of the ten facts we needed are contradicted or missing, so the answer is incomplete however confident it reads. A preprint from April twenty twenty-six on long-form factuality evaluation reported that existing methods mainly measure precision, and that the models it tested did better on precision than on recall. The point is practical. A sponsor who hears that an answer is mostly right has heard the precision half, and the facts it leaves out can be the ones a decision turns on.

### Scene 7 (two_number). A second run

**SPOKEN** (113 words)

Suppose we revise the prompt and run it again on the same gold set, with counts as illustrative as the first set. The new answer makes nine claims: seven correct, one contradicted, one unsupported. Of the ten facts, seven are found, one is contradicted and two are omitted. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, seventy percent. Both rose. A single higher score may reflect variation between runs. We repeat the comparison and check fresh examples before deciding whether the change helped. A prompt tuned to these ten facts can fail on the next ten, and a fix for one error can create another.

### Scene 8 (two_card). How good is good enough

**SPOKEN** (141 words)

Even a real gain leaves the question of how good is good enough, and the answer depends on the risk of the use. A claims description sent to a regulator justifies a far stricter bar than an internal summary used to prepare interview questions. And the percentages are not the only gate. A single error about who may approve a payment can block sharing whatever the scores say, because that is the claim somebody would act on. In its opinion on artificial intelligence governance of August twenty twenty-five, the European insurance supervisor, which goes by the short name EIOPA, expects insurers to set accuracy levels in proportion to the risk, and names recall among the measures it has in mind. Which rules apply depends on where the client operates, so we agree the pass mark with the client before the run.

### Scene 9 (flow). The answer that actually goes out

**SPOKEN** (109 words)

A pass mark describes how a prompt performs across a gold set, and it says nothing certain about the one answer we are about to send. So that answer still goes to a person, who traces each claim to its record. In the second run, seven trace cleanly. The contradicted one traces to a payment entry that disagrees with it, so we correct it from that entry or we remove it. The unsupported one traces to nothing, so it goes, or it is marked unknown. Whoever checked signs by name, and for a regulated client we keep the trail: the prompt, the records consulted, which model answered, and when.

### Scene 10 (artifact). What it costs, and what we decide

**SPOKEN** (150 words)

We estimate model charges and reviewer time separately. For the model charges, and these figures are illustrative, suppose each call costs about zero point two zero four units. Five prompt versions, run three times each, with ten questions a run, is one hundred fifty calls, which comes to thirty point six units. Reviewer time is the hours a claims specialist spends checking facts and reading answers. We estimate it from the number of answers and the time each one takes, and we quote it only once somebody has measured it. Then the labels tell us what to change. Unsupported claims call for tighter sources and permission to say a fact is unknown. Contradicted ones call for better context. Omitted facts call for a statement of what a complete answer covers. For the second run, that points to one decision: this answer does not go to a regulator as it stands.

## 7C. Key Takeaways

**SLIDE TEXT** (not spoken)

| Head | Body |
|---|---|
| Precision and recall | Precision checks stated claims and recall checks required facts. |
| One run proves little | Answers vary, so we repeat and check fresh examples. |
| Risk sets the pass mark | The people carrying the risk agree the level before the run. |
| Two costs, estimated apart | Model charges and reviewer time are estimated separately. |

**SPOKEN** (81 words)

Precision divides by the claims the answer made, and recall divides by the facts we required, so the two catch different failures. One run on a small gold set proves little, because answers vary, and we repeat the comparison on fresh examples before deciding a change helped. The pass mark follows the risk of the use and is agreed before the run, and one serious error can stop an answer that scored well. Model charges and reviewer time are estimated separately.
