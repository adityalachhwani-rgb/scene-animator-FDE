# 02. Gate 1.5 narration: Week 1, Prompting, Discovery and Evaluations

**Status: PROVISIONAL. Gate 1 is pending, so every script here is a proposal and none is approved.** Prepared 22 December 2026. This is the proposed source of truth for human edits. Edit this file directly; once the edits come back they are applied here first, and nothing downstream is rebuilt until that revision is approved separately.

**Scope.** All seven videos, complete and word for word, in viewing order. Each has a presenter intro, the main narration including its spoken agenda, and one closing recap titled Key Takeaways. Nothing is abbreviated, summarised or left as "retain existing".

**How to read it.** Everything under a heading marked **SPOKEN** is said aloud, exactly as written. Everything else, including every line in square brackets and every scene heading, is navigation and is never spoken. Scene headings carry the scene number and its layout so a reviewer can find the matching visual later; the learner never hears them. Evidence notes, source decisions and the reviewer checklist are in `03-Review-notes.md` and not here.

**Conventions in the spoken text.** Numbers are written as they are said, because a voice reads them. No digits appear in spoken text. Dates are spoken in full. The voice is "we" throughout.

**Timing.** Word counts follow each block. Estimates use one hundred thirty-four words a minute, the pace the Draft 1.1 pages voiced at, rather than the profile's convention of one hundred fifty, because the slower figure is what the recordings produced.

---

# Video 1. Tokens, Windows and Long Documents

Outcome 1. Main narration 1,164 words in 9 scenes: about 7.8 minutes at one hundred fifty words a minute, about 8.7 at one hundred thirty-four. With the intro and the recap, about 8.9 or 10.0 minutes.

## 1A. Presenter intro

[Speaker full screen, on camera. About thirty seconds. No client, no scenario, no numbers.]

**SPOKEN** (83 words)

Hello everyone. A language model processes text in small pieces called tokens. A token might be a whole word, part of a word, or a single mark of punctuation. There is a limit to how many tokens a model can handle in one request, and that limit covers the reply as well as the question. So before we send a long document to a model, we need to know how much room the document takes up and how much room the answer needs.

## 1B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (78 words)

In this segment, we'll work out how much text fits inside a single request to a language model. We'll see why a model can miss an important detail even when the whole document fits. And we'll end on a decision that comes up in the first week of almost any engagement: send the client's paperwork whole, or choose the pages that matter. By the end we can budget a request in tokens and defend that choice with reasons.

### Scene 2 (agenda). What a model receives

**SPOKEN** (101 words)

Everything we send to a model, and everything it sends back, is counted the same way, in tokens. The model splits our text into those pieces before it reads anything, following patterns in the text rather than the spaces between words. We rarely watch it happen. What we do see is the count, because every reply reports how many tokens the request used, and because pay-per-token billing charges for exactly those tokens. Two pages with the same word count can hold different numbers of tokens, so when a client asks whether something fits, we answer in tokens and never in pages.

### Scene 3 (three_column). The window and the output cap

**SPOKEN** (114 words)

The space a model works in has a name. The context window is the total number of tokens the model can take in one request, and our instructions, the document and the reply all draw on that same window. A second limit, the maximum output, sets an upper bound on the length of the reply. Microsoft describes that cap as an upper limit which carries no promise of a reply that long, and raising it does not make the window any larger. The two limits work together in one direction only. To leave more room for the answer, we shorten what we send. That arithmetic is worth doing before we promise a client anything.

### Scene 4 (artifact). A budget for one request

**SPOKEN** (151 words)

We can put numbers to that, and every number here is illustrative. Say the deployment we are using has a window of one hundred twenty-eight thousand tokens. Our instructions take two thousand, and the document takes sixty thousand, so the input is sixty-two thousand. We reserve ten thousand for the answer, which brings the planned total to seventy-two thousand and leaves fifty-six thousand unallocated. That is the plan. What the call actually spends is a separate number. Suppose the reply comes back at three thousand tokens. Usage is then sixty-two thousand in and three thousand out, sixty-five thousand of the one hundred twenty-eight thousand available, and on a pay-per-token deployment the bill follows that figure rather than the reserve. Published windows and output caps differ by model and move with each release, so we read the limits for the deployment in front of us and redo the arithmetic with its numbers.

### Scene 5 (artifact). Fitting and being used well

**SPOKEN** (149 words)

Fitting inside the window and being used well inside it are different things, and that is where a tidy budget can mislead us. Picture a bundle of claim files with one illustrative rule sitting on the middle pages: claims above a set amount need a second approval. We ask which approvals a large claim needs. If the model leans on the opening and closing pages, the answer can read as complete and leave that rule out. A team led from Stanford University reported this pattern in twenty twenty-four, testing models on questions where the relevant passage sat at different points in a long input. Accuracy was highest with the passage at the start or the end, and it fell when the passage sat in the middle. The work describes the models of that time, so it tells us what to test for rather than what our model will do.

### Scene 6 (numbered_list). Length adds a second effect

**SPOKEN** (146 words)

The length of the input changes the picture again, in a way the budget never shows. A preprint from May twenty twenty-six, which has not been peer reviewed, tested nine models on school-level maths and science questions. Moving the question from the end of the prompt to the middle cost one older model eighty-eight points at sixty-four thousand tokens, and for models of that generation the drop grew as the input got longer. Three of four newer models stayed within six points, and then a different filler text brought the losses back for all four. So the size of the effect depends on the model and on what surrounds the question. Neither study tells us how the model we chose behaves on a client's files, and the only way to learn that is to test it with the facts we care about placed in the middle.

### Scene 7 (numbered_list). When documents in a prompt work

**SPOKEN** (127 words)

Knowing that, we can say when putting documents straight into a prompt is a sound design. The text has to fit with room to spare, which is the arithmetic we just did. It has to arrive as readable text, so the model receives words rather than whatever an unclear scan recovered. The files should agree with one another, so there is a single answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers have to be reliable, and adds that the closer the supplied material sits to the final answer, the less room there is for error. Four conditions, and a prompt that meets all four is one we can defend to a client.

### Scene 8 (grid_2x2). Four ways a long file fails

**SPOKEN** (141 words)

Each of those conditions has its own way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. Two versions of the same guidance, dated differently, can lead the model to quote either one without telling us which it used. Scanned pages reach a text model as whatever the extraction recovered, so a poor scan or a tangled table arrives as noise. And confidential material raises the question of who can see what we send. Microsoft's data privacy page for the models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. That statement opens the conversation, and the client's own rules decide what may leave their systems.

### Scene 9 (two_card). Everything, or the pages that matter

**SPOKEN** (157 words)

All of this comes down to one decision we will be asked to make early. Do we hand the model everything the client has, or do we choose the pages? Sending everything is quick to arrange, and it carries three costs. It spends tokens on every run. It puts the detail we care about wherever it happens to fall in a long input. And it sends material the client may not have intended to send. Choosing the pages takes work before the first call, and it keeps the question, the evidence and the answer close together. For a question about approvals, the pages that describe approvals are the ones to send. We make that choice for each question rather than once for the whole project. And whichever way we choose, we test it on the client's own material, with the facts we care about placed in the middle, before we tell anyone what the model can do.

## 1C. Key Takeaways

[One recap slide, title exactly "Key Takeaways", speaker in picture-in-picture. About thirty seconds.]

**Takeaway statements, for the slide**

1. **Count in tokens.** Limits and charges are counted in tokens, never in pages.
2. **Reserve the answer.** One window holds the instructions, the document and the reply together.
3. **Fitting is not using.** A document can fit while the detail we need is passed over.
4. **Choose the pages.** We send the pages that bear on the question and test the result.

**SPOKEN** (88 words)

Everything a model reads and everything it writes is counted in tokens, so limits and charges are counted there too. A single window has to hold what we send and what comes back, which means room for the answer is taken out of the same space. A long file can fit and still have its most useful rule passed over. So we send the pages that bear on the question, and we test the result on the client's own files before we describe what the model can do.

---

# Video 2. Reasoning, Repeatability and Cost

Outcome 1. Main narration 1,135 words in 9 scenes: about 7.6 minutes at one hundred fifty words a minute, about 8.5 at one hundred thirty-four. With the intro and the recap, about 8.7 or 9.7 minutes.

## 2A. Presenter intro

**SPOKEN** (85 words)

Hi everyone. Some language models spend extra tokens working through a problem before they produce the answer we read. We call those reasoning tokens. They add to the time a request takes and to what it costs, and whether that work improves the answer depends on the task. Models also vary. Ask the same question twice and the reply can differ. So when we choose a model and a setting, we need a way to say what we gain and what we pay for it.

## 2B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (81 words)

In this segment, we'll compare how language models produce answers, check how often repeated answers agree, and work out what it costs to run the same request several times. We'll also separate two things that are easy to confuse: whether a model is steady, and whether it is right. By the end we can say what a reasoning setting buys us on a given task, and we can tell when one well-written prompt is as far as we need to go.

### Scene 2 (agenda). A direct answer and a reasoned one

**SPOKEN** (102 words)

The first difference to get clear is between a direct response and a response that uses reasoning tokens. In a direct response, the model generates the answer with no separate budget for working through the problem. In a reasoning mode, it generates extra tokens first, and we never see them. Microsoft documents those tokens for its Azure OpenAI reasoning models. They are billed as output tokens, they take up space in the context window, and each response reports how many were generated. So two replies can be the same length on screen and have used very different numbers of tokens to produce.

### Scene 3 (three_column). Three modes and the effort setting

**SPOKEN** (140 words)

Between those two there is a third arrangement, and all three are worth naming. A direct model answers and does nothing else. A reasoning model always works through the problem first. And a configurable model lets us choose, through a setting Microsoft calls reasoning effort, whose values run from none up to a maximum, with each model accepting only some of them. A higher setting generally produces more reasoning tokens. Microsoft notes that a single request can use anywhere from a few hundred to tens of thousands of reasoning tokens, depending on how hard the problem is, and suggests reserving at least twenty-five thousand tokens for reasoning and the answer together as a first estimate. That reserve is a plan for the window. It is not a charge, and the difference between the two matters once we start counting money.

### Scene 4 (stat_hero). Why the same prompt gives different answers

**SPOKEN** (137 words)

Fixing every setting still leaves room for the answer to change. A model writes one token at a time, and small differences along the way can send a reply down a different path. Temperature sets how much randomness goes into each choice, and setting it to zero reduces the variation without removing it. In September twenty twenty-five, Horace He at Thinking Machines Lab sent one prompt to an open model a thousand times at temperature zero and received eighty different completions. He traced the variation to the way the server groups requests together as load changes. That was an open model, so it shows what can happen and says nothing certain about any particular deployment. Microsoft's own guidance says determinism is not guaranteed even when we supply a seed, and describes the seed as a best effort.

### Scene 5 (stat_hero). Consistency and accuracy

**SPOKEN** (131 words)

Because answers vary, a single run tells us very little. Suppose we ask the same question about one claim letter five times: on what date was the claim received? Four runs give the same date and one gives another. Agreement is four out of five, which is eighty percent, and that figure is something we can compare after each change to the prompt. Agreement measures consistency and nothing else. All five runs could agree on the wrong date, which is why we also check the answers against the letter itself. Consistency tells us whether the model is steady. Accuracy tells us whether it is right. A model can be steady and wrong at the same time, and that combination is the one that fools people, because it looks exactly like reliability.

### Scene 6 (artifact). What one call costs

**SPOKEN** (156 words)

Every one of those runs is a paid call, and the charge has two halves. Microsoft's price list quotes input and output separately, per million tokens, and output costs more per token than input on the models an engineer is likely to reach for. Rates differ by model and by deployment type, and they change, so we check the current list on the day we quote and never carry a number in our heads. To show the arithmetic with no real price attached, suppose input costs two units per million tokens and output costs eight. Take the request we budgeted earlier, sixty-two thousand input tokens and a visible answer of three thousand. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. One call costs zero point one four eight units.

### Scene 7 (two_number). The reserve and the charge

**SPOKEN** (140 words)

Now let the model spend seven thousand reasoning tokens on that same request, with the visible answer still three thousand. Those reasoning tokens are billed as output, so the output is ten thousand tokens. Ten thousand times eight, divided by a million, is zero point zero eight units. The input charge has not moved, so the call costs zero point two zero four units, about thirty-eight percent more for an answer the same length on screen. Here is where the reserve and the charge separate. We reserved twenty-five thousand tokens so the window would hold whatever the model generated. We are charged for the ten thousand it actually generated. Testing multiplies the charge and leaves the reserve alone, so twenty-five runs at zero point two zero four come to five point one units, and the reserve is still twenty-five thousand.

### Scene 8 (two_card). When one prompt is enough

**SPOKEN** (118 words)

That cost is a reason to ask, before building anything larger, whether one well-written prompt already does the job. Microsoft's architecture guidance from December twenty twenty-six advises using the lowest level of complexity that meets the need, and the lowest level is a single model call with a carefully written prompt. A prompt is usually enough when text goes in and text comes out, when one step does the work, and when a person can review the volume we produce. A single call is one exchange. We send everything the model needs, it replies once, and if the reply is incomplete we write a better prompt and send it again. Everything is decided before the call goes out.

### Scene 9 (two_card). When the next step depends on the last

**SPOKEN** (130 words)

Some work does not fit that shape, because what to do next depends on what the last step returned. An agent is a system we give a goal, along with a set of actions it is permitted to take. It chooses one of those actions, looks at the result, and decides whether to continue, to stop because the goal has been met, or to hand back to a person. Summarising one letter is a single call. Finding out why a particular claim is still open, where each answer tells us which record to look at next, is the shape an agent suits. Which of the two a piece of work needs depends on what the work actually involves, and on most engagements that is the thing nobody has established yet.

## 2C. Key Takeaways

**Takeaway statements, for the slide**

1. **Reasoning costs output.** Reasoning tokens are billed as output and take room in the window.
2. **Consistency is not accuracy.** Repeated answers can agree with each other and still be wrong.
3. **Price both halves.** A call costs its input and its output tokens at different rates.
4. **Start with one prompt.** A single call is enough when one step does the work.

**SPOKEN** (82 words)

Reasoning tokens are the working a model does before it answers, billed as output and held in the same window. Repeated runs can agree with each other and still be wrong, so consistency and accuracy go to a client as two separate findings. A call costs its input tokens and its output tokens at different rates, and testing multiplies that cost. One well-written prompt is where we start, and an agent earns its place when the next step depends on the last.

---

# Video 3. Finding the Real Problem Behind a Vague Request

Outcome 3. Main narration 1,118 words in 9 scenes: about 7.5 minutes at one hundred fifty words a minute, about 8.3 at one hundred thirty-four. With the intro and the recap, about 8.5 or 9.6 minutes.

## 3A. Presenter intro

**SPOKEN** (78 words)

Hello. Client discovery is the work we do to understand what a client actually needs before we decide what to build. It usually begins with a request for a particular solution, and our first job is to understand the outcome the client expects and how they will judge whether the work helped. A request and an agreed outcome are two different things. The questions we ask in that first conversation can change the whole direction of a project.

## 3B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (76 words)

In this segment, we'll prepare for a discovery interview. We'll work out who can explain the problem, turn a vague request into questions we can actually ask, and keep what people tell us apart from what we assume. We'll also see what separates a request from the outcome a client will judge us by. By the end we can take a one-line request and leave the room with a list of questions rather than a plan.

### Scene 2 (agenda). Three words for client work

**SPOKEN** (131 words)

Three words carry most of this work, and a team that means different things by them ends up arguing about the wrong thing. Discovery is finding out what problem a client really has before anyone proposes a solution. A stakeholder is anyone who can influence the work or who will be affected by it, which usually reaches well beyond the person who called us. And the executive sponsor is the stakeholder who owns the outcome and usually funds the work. The sponsor can explain why the organisation wants to invest in a change. The people who do the work each day can explain what actually happens in it. We need both, and these words shift a little between organisations, so early on we ask each person what they mean by them.

### Scene 3 (three_column). A request and an agreed outcome

**SPOKEN** (118 words)

The difference between a request and an agreed outcome is the difference between a method and a result. A request names something to do. An agreed outcome names something that will be true when the work has helped, in terms the client can check. A request can be entirely reasonable and still name the wrong method, because the person making it is describing the solution they happen to be able to picture. So we take the request seriously as evidence of what somebody is worried about, and we treat the outcome as something still to be agreed. Until it is agreed, nobody can say whether the work succeeded, and everybody will carry a private answer to that question.

### Scene 4 (artifact). The request as it arrives

**SPOKEN** (114 words)

Here is the kind of request that arrives. A mid-size general insurer has engaged us. Its chief operating officer, the executive responsible for how the business runs day to day, says claims are too slow. Customer complaints are rising, the regulator has started asking questions, and the board wants an artificial intelligence solution within the quarter. That is the whole of what we have been given. There are no measurements, no description of the claims process, and no name against the problem. It is our first day, and the pull is to open an editor. Every one of those four statements reports something somebody has noticed, and none of them says what to fix.

### Scene 5 (artifact). Gaps written as questions

**SPOKEN** (122 words)

Each of those statements hides a question, and we write the question down rather than answering it. Too slow compared with what, and for which claims? Complaints about what: the delay, or something else entirely? What exactly has the regulator asked, and of whom? And is an artificial intelligence solution the answer, or the first idea that came up in a board meeting? Three things are missing from the request altogether: there are no numbers, no process detail and no named owner. Every one of those gaps stays open with its answer left blank. Any number or cause we supplied now would be ours, and the client would hear it back from us later as though it had been theirs all along.

### Scene 6 (stat_hero). What the gap costs

**SPOKEN** (113 words)

People who build these systems have described what that gap costs. In August twenty twenty-four, the RAND Corporation published interviews with sixty-five experienced data scientists and engineers about why artificial intelligence projects fail. The first root cause they named was a problem misunderstood or miscommunicated by the people who asked for the work, and they described models tuned to the wrong measure and tools that did not fit how the work was actually done. Those are accounts of experience, so they report what practitioners associate with failure rather than how often it happens. For us the lesson is a narrow one. A confident request from a senior person is still a starting point.

### Scene 7 (grid_2x2). Four kinds of question

**SPOKEN** (136 words)

Four kinds of question carry most of an interview, and each one fits a different gap. Nobody has described the process yet, so we need an open question, which invites the client to tell the story in their own words. The request leans on a word like slow, so we need a probing question, which follows what was just said and goes one level deeper. There are no numbers anywhere, so we need a quantifying question, which turns a word into a number: how many, how long, how often. And nobody owns the problem, so we close with a confirming question, which says back what we understood and asks whether it is right, catching our misreading while the person is still in the room. Each kind fills a gap, and none of them assumes an answer.

### Scene 8 (artifact). A rehearsed first conversation

**SPOKEN** (175 words)

A short rehearsal shows the four kinds working together. Every reply in it is invented for teaching, and none of it is a fact about this insurer. We open by asking the chief operating officer to walk us through what happens from the moment a claim arrives to the moment the policyholder hears back. Suppose the answer is that it is slow everywhere. That is a feeling, so we probe: which claims feel slowest, and slow compared with what? Slower than customers expect, we hear, and complaints are up. Still a word with no number behind it, so we quantify: how many claims arrived last month, and how long did a typical one take? Suppose the answer is that they would have to find out. That goes down as an open question and never as a guess. Then we confirm: the deadline comes from the board and the request from the sponsor, so is that right, and who owns the result? Partly, we hear, and the owner needs more thought. The owner gap stays open.

### Scene 9 (numbered_list). Three lists we leave with

**SPOKEN** (133 words)

What we take out of a conversation like that is three lists, kept apart on purpose. The first holds what people actually said, in their own words and under their names. The second holds our assumptions, each labelled as ours and marked to confirm with the person who could settle it. The third holds what we still need to request: handling times by stage, the complaint records, whatever the regulator has asked in writing, and the name of whoever owns the claims process. Nothing moves from the second list to the first until somebody tells us directly. That discipline is what lets us hand a summary back to a sponsor and have them recognise their own words in it, which is the moment a client starts to trust the rest of the work.

## 3C. Key Takeaways

**Takeaway statements, for the slide**

1. **A request is evidence.** A request names a method, and the outcome is still to be agreed.
2. **Gaps become questions.** Every gap in a request is written down with its answer left blank.
3. **Four kinds of question.** Open, probing, quantifying and confirming each fill a different gap.
4. **Keep the lists apart.** What was said, what we assume and what we must request stay separate.

**SPOKEN** (86 words)

Client discovery turns a request into a problem we understand before anybody builds. A request names a method, and the outcome the client will judge us by is still to be agreed, so we treat the request as evidence rather than as instructions. Every gap we find becomes a written question with its answer left blank. Open, probing, quantifying and confirming questions each fill a different gap. And what people said, what we assume and what we still have to request stay on three separate lists.

---

# Video 4. From Symptoms to a Testable Hypothesis

Outcome 3. Main narration 1,155 words in 9 scenes: about 7.7 minutes at one hundred fifty words a minute, about 8.6 at one hundred thirty-four. With the intro and the recap, about 8.7 or 9.8 minutes.

## 4A. Presenter intro

**SPOKEN** (75 words)

Hi. When a client reports a problem, the first thing we hear is usually a symptom. A symptom tells us what somebody has noticed, and several different causes could produce the same one. A hypothesis is a possible explanation that we can test against evidence we go out and collect. The useful part of writing one down is deciding, in advance, what evidence would support it and what evidence would make us change our minds.

## 4B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (77 words)

In this segment, we'll separate what we observed from what we assumed, turn one possible cause into a hypothesis we can test, and decide what to measure before anybody changes anything. We'll also see why a written rule can describe a process perfectly and still say nothing at all about where the delay actually sits. By the end we can say what we believe, how confident we are in it, and what evidence would settle the question.

### Scene 2 (agenda). Three kinds of statement

**SPOKEN** (121 words)

The evidence behind a statement matters, because notes from a conversation hold three different kinds of thing. An observation is something we saw or measured ourselves, such as the dates written in a file. Something we were told comes from a person who knows the work, and we take it seriously without having checked it yet. An assumption is something we treat as true that nobody has checked, such as every case following the same path. Keeping the three apart matters, because a statement repeated three times in a meeting starts to feel like an observation by the end of it. And when an interview and a process record disagree, that disagreement is a specific question we can go and investigate.

### Scene 3 (two_card). A symptom and its possible causes

**SPOKEN** (147 words)

Slow is a symptom, a visible sign that something is wrong, and a cause is whatever produces it. One way past the first explanation we hear is the Five Whys, a questioning habit that comes from manufacturing problem-solving. We ask why, take the answer, and ask why again. Five is a common starting point and never a required count. A single chain of whys can oversimplify, because a process that people call slow often has several causes running at the same time. So the habit of asking why stays with us, and it runs down several branches rather than one. For a claims process, those branches might include waiting for a review, waiting for documents from the claimant, and queuing while a file passes between teams. Every answer to a why is a hypothesis, and it needs evidence of its own before we ask the next one.

### Scene 4 (artifact). What a rule can and cannot tell us

**SPOKEN** (174 words)

One branch is worth writing out in full. Suppose, for teaching purposes, that the chief operating officer mentioned a review stage when we asked about delays, and suppose we have also read a rule in the claims paperwork: claims above a set amount need a second approval. Our proposed cause is that claims wait at that second approval. Now notice what the rule does and does not tell us. It tells us that a second approval exists and when it applies. It says nothing about how long claims wait for it, how many claims reach it, or whether anybody is waiting at all. A rule describes what the organisation intends to happen. A delay is a measurement of what does happen, and no amount of reading the rule will produce one. Written properly, our hypothesis says what would support it and what would challenge it. Claims waiting longest at that approval would support it. A long wait at another stage would challenge it, and so would an approval that turns out to be quick.

### Scene 5 (numbered_list). The baseline we ask for

**SPOKEN** (138 words)

Settling that needs a baseline, which in delivery work means how a process performs today, measured before anything changes. For this hypothesis we would ask the insurer for the time each claim spends at every stage, from first report through to payment. We would ask for it split by claim type, because a straightforward claim and a disputed one rarely move at the same speed, and an average across both can hide the pattern entirely. We would ask for recent months, from the insurer's own records. We do not estimate these numbers ourselves, and no figure reaches the client until their records supply it. If the records do not exist, collecting them becomes the first piece of work. Without a baseline, a later report that claims got faster is a story, because nobody can say faster than what.

### Scene 6 (two_card). A guess that held in part

**SPOKEN** (138 words)

A government team published what happened when they tested an assumption of the same kind. In December twenty twenty-six, the Local AI Incubation team in the United Kingdom's Ministry of Housing, Communities and Local Government reported interviews and a survey with nine local housing authorities, run in June and July twenty twenty-six. The team had assumed that matching a household to a property was the slow, error-prone step in placing people in temporary accommodation. That turned out to be only partly true. Matching was mainly a problem at scale, and for many authorities it was not the main difficulty at all, while fragmented systems, patchy property data and heavy paperwork were all confirmed as obstacles. The assumption was a reasonable one. The interviews are what separated the part of it that held from the part that did not.

### Scene 7 (numbered_list). What we do not know yet

**SPOKEN** (115 words)

Alongside the hypothesis we keep a list of what we do not know, each item with the reason it matters and the person who could answer it. Is handling time recorded at every stage, and who runs the system that would hold it? Assumptions go on the same list, marked as assumptions, so that nobody later mistakes one for a finding. We also write down how confident we are, and after one conversation that confidence is low. A hypothesis that no evidence could challenge tells us nothing. One that sounds certain is a conclusion we have not earned. Until the evidence arrives it is not a finding, and we never report it as the cause.

### Scene 8 (two_card). Where a language model helps

**SPOKEN** (124 words)

A language model can help with the preparation and the processing around those conversations. It can draft interview questions for us to edit, point out gaps in a set of notes, summarise a transcript, and suggest hypotheses worth testing. It cannot hold the conversations, and it knows nothing about this client beyond what we give it. Ask it why insurance claims are slow and it returns a fluent list of causes that are common across the industry, and a cause that is common in general is no evidence about this claims process. So every suggestion is a candidate to test. We check what a summary left out. And we ask the client what we are permitted to send, because interview notes can be confidential.

### Scene 9 (flow). What may go into a prompt

**SPOKEN** (121 words)

All of that decides what we can responsibly put in front of a model. The verified facts can go in, because somebody can point to where each one came from. The hypothesis can go in, as long as it travels with its confidence and is described as a proposal to test. The open questions can go in as questions the model is told it cannot answer. What cannot go in is a number we invented, a cause we assumed, or a process description nobody has confirmed, because a model will use whatever we give it with equal confidence and hand it back to us looking like a finding. A thin interview produces a thin prompt, however well the prompt is written.

## 4C. Key Takeaways

**Takeaway statements, for the slide**

1. **Sort the evidence.** Observed, told and assumed each earn a different amount of trust.
2. **A rule is not a delay.** A written rule describes intent, and only measurement shows waiting.
3. **Say what would challenge it.** A hypothesis names its evidence on both sides and its confidence.
4. **Ask for the baseline.** Time by stage and by claim type shows where the work starts.

**SPOKEN** (82 words)

Notes from a client conversation hold observations, things we were told and assumptions, and each one earns a different amount of trust. A written rule tells us what should happen, and only measurement tells us where claims actually wait. A hypothesis worth keeping names what would support it, what would challenge it, and how confident we are today. And before anybody claims an improvement, we ask for a baseline: time by stage and by claim type, taken from the client's own records.

---

# Video 5. Goal-Oriented Prompting for Agents

Outcomes 2 and 3. Main narration 1,160 words in 9 scenes: about 7.7 minutes at one hundred fifty words a minute, about 8.7 at one hundred thirty-four. With the intro and the recap, about 8.8 or 9.9 minutes.
Proposed title change from "Writing a Prompt That Says What Success Is". See `01-Gate-1-plan.md`, change C1.

## 5A. Presenter intro

**SPOKEN** (80 words)

Hello everyone. An artificial intelligence agent is a system that can choose actions to work towards a goal. It can use a tool we have permitted, look at the result, and decide what to do next. That freedom makes the way we describe the goal unusually important. The agent needs to know what outcome we want, which information it is allowed to use, and how to tell when its work is finished or when it should stop and ask somebody.

## 5B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (75 words)

In this segment, we'll write a goal-oriented prompt and judge whether the answer meets the client's need. We'll organise it around three questions. What result do we want? What information and limits should guide the work? And how will we check the result? By the end we can turn discovery findings into a prompt, say when a fixed instruction would have been enough, and say what a good answer looks like before we send anything.

### Scene 2 (agenda). Goal, Context and Success

**SPOKEN** (120 words)

Writing a prompt this way has a name. Goal-oriented prompting means describing the outcome we want and the conditions it has to meet, rather than listing the steps we want followed. We organise it under three headings, Goal, Context and Success, which we shorten to GCS. The goal states the result we want, in a sentence the sponsor would recognise as their own. The context gives the model what it cannot know by itself: who the answer is for, the facts we have verified, and the material it may use. Success says what a good answer looks like, in terms we can check. All three are decisions, and whoever designs the prompt makes them. The model makes none of them.

### Scene 3 (two_card). A fixed task and an open-ended one

**SPOKEN** (140 words)

The three headings matter more as soon as an agent is choosing its own actions. When we fix the steps ourselves, the instructions can be short, because we have already decided what happens and in what order. Converting a file, pulling a date out of a letter, reformatting a table: each has a known output and a fixed route to it, and a plain instruction is enough. An agent has no fixed route. It picks an action, sees what comes back, and picks again, so at every one of those moments it needs an outcome to aim at, a boundary around the information and the actions it may use, and a way to judge whether it has finished. Leave any of the three unstated and the agent decides it for itself, quietly, and tells us nothing about what it decided.

### Scene 4 (artifact). What a vague prompt leaves open

**SPOKEN** (139 words)

Leave the three open and the gaps are easy to find. Take a question in the form the sponsor asked it: look at these claim files and tell me why claims are slow. The model has to guess what slow is measured against, which files count and which pages of them, who reads the answer and in what form, and what to do when the files say nothing at all. Researchers at Carnegie Mellon University tested what happens to prompts like that, in a preprint revised in April twenty twenty-six. Prompts that left requirements unstated were about twice as likely to get worse when the model or the prompt changed, and listing every requirement did not reliably fix it. So a prompt that works today can drift tomorrow, and we choose which requirements to state and then we test.

### Scene 5 (grid_2x2). Context that earns its place

**SPOKEN** (140 words)

Each piece of context is there because something goes wrong without it. We name who the answer is for, because a note for a regulator and a note for a claims handler are different pieces of writing. We supply the facts we have verified and the pages the model may use. We set constraints: only the supplied text, and an answer kept to a stated length. And we give the model an out, a sentence telling it to answer not found when the pages do not say. This is where the sorting we did earlier earns its place. The approval rule sits in the paperwork, so it is context and we supply it. How long claims wait at that approval is in nobody's paperwork, so the prompt says it is unknown rather than leaving the model free to supply it.

### Scene 6 (two_card). Two kinds of criteria

**SPOKEN** (126 words)

Success is the heading most often left out, and it is the one that makes a prompt testable. A success criterion in the prompt tells the model what to aim for: the form, the length, what each statement must rest on, and what to do with the unknown. Discovery supplies all three headings, and we can see where each part came from. What slow means to the sponsor sharpens the goal. The files the client agreed to share become the context. The way the sponsor wants findings presented shapes success. Acceptance criteria are a separate instrument. People set them, usually with the client, and they decide whether a particular answer passes. The prompt's criteria steer the model. Acceptance criteria let a person judge what comes back.

### Scene 7 (two_card). The same task, written twice

**SPOKEN** (142 words)

So we can rewrite the same request heading by heading, and the rewrite is illustrative. The original asks why claims are slow, which is a question with no answer anybody could check. Our goal asks for the stages a claim passes through, as the attached files describe them, and where those files themselves report delay. For context, the original offers only the claim files. The rewrite names the reader, the chief operating officer, allows only the attached pages, and asks for not found wherever those pages are silent. On success, the original says nothing at all. Ours requires every statement to cite the page it came from, puts unsupported statements on a separate list marked unknown, and keeps the answer to one page. The rewrite asks a smaller question than the original, and deliberately so, because it asks one we can check.

### Scene 8 (artifact). A weak answer and an acceptable one

**SPOKEN** (145 words)

Run both prompts on the same pages and the difference shows in seconds. The weak answer lists four causes of delay in confident prose, while the attached pages hold no timing data at all. It answers a larger question than the one we asked, naming causes where we asked for stages, and nothing in it marks which parts the model inferred. It is well written, and it fails our criteria. The acceptable answer lists the stages the files describe and cites the page behind each one. It records the approval rule and the amount that triggers it, with its page. Then it says that the files do not report how long claims wait at any stage, so that question is not found. It is shorter and duller, and a sponsor can act on it, because every line in it can be traced back to something.

### Scene 9 (artifact). Where the prompt goes

**SPOKEN** (133 words)

A prompt like that needs somewhere to go. On Microsoft Foundry, it travels inside a model call. The call names a deployment, which is a model made available inside a Foundry project, and it carries standing instructions and the user's input as separate parts. The goal, the rules from the context and the success criteria are standing guidance, so they travel as the instructions. The question and the attached pages travel as the user's input. OpenAI's guidance gives developer messages priority over user messages, which is why our criteria belong there. Everything up to this point is design, and it can be done on paper. Finding out whether the prompt produces the acceptable answer on a given model is a different activity, and it needs a project, a deployment and a live call.

## 5C. Key Takeaways

**Takeaway statements, for the slide**

1. **Goal, Context, Success.** A prompt states the result, the permitted information and the test.
2. **Agents need all three.** An agent choosing its own actions decides anything we leave unstated.
3. **Discovery fills the headings.** What the sponsor means, what they share, how they judge it.
4. **Criteria make it checkable.** Success criteria steer the model, and people set acceptance criteria.

**SPOKEN** (87 words)

Goal-oriented prompting puts the outcome first and lets the route to it stay open. Goal, Context and Success name the three decisions: what finished looks like, what the model is allowed to work from, and the test we will apply when the answer arrives. An agent that chooses its own actions will decide anything we leave unstated, so those three become the boundary of what it may do. Discovery fills all three headings, and a prompt whose success is written down is one a person can judge.

---

# Video 6. Why a Fluent Answer Can Still Be Wrong

Outcome 4. Main narration 1,182 words in 9 scenes: about 7.9 minutes at one hundred fifty words a minute, about 8.8 at one hundred thirty-four. With the intro and the recap, about 8.9 or 10.0 minutes.

## 6A. Presenter intro

**SPOKEN** (75 words)

Hi everyone. Fluency is how naturally an answer reads. Factual support is how well its statements match evidence we can point to. A language model can produce a clear, confident sentence that contains an error, and it can leave out a fact that mattered more than anything it did say. We need a way to catch both kinds of problem before an answer reaches somebody who will make a decision on the strength of it.

## 6B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (72 words)

In this segment, we'll learn how to check a generated answer against verified information. We'll look for statements that conflict with the evidence, statements we cannot support at all, and the important facts an answer quietly leaves out. By the end we can take an answer apart, label every piece of it, and say who finally checks it and what their name on it means before any of it reaches a client.

### Scene 2 (agenda). Four words, before any answer

**SPOKEN** (144 words)

Four words do the work here, and all four arrive before we look at a single answer. Factual support means a statement can be traced to evidence somebody has checked. A hallucination is a statement that reads fluently and is wrong, or reads fluently with nothing verified behind it. A survey published in twenty twenty-three by researchers at the Harbin Institute of Technology and Huawei separates two kinds: answers that conflict with facts about the world, and answers that drift from the instructions or the material we supplied. The second kind matters most on client work, because we hand the model the client's files and expect it to stay inside them. A verified reference set is a collection of facts about the client, checked by somebody who knows the files. And a checkable statement is one small claim we can settle on its own.

### Scene 3 (two_card). Likelihood and truth

**SPOKEN** (121 words)

It helps to know why these errors happen at all. A model writes the likeliest next words, and likelihood measures how well a sequence fits what usually comes next in text of that kind. A sentence describing a fraud review panel fits a claims process in general, so it reads naturally even when this insurer has no such panel. Truth for a particular client is a separate matter, and only that client's files and its people can settle it. The gap widens wherever the files are silent, because the model fills the silence with something plausible, unless our prompt let it say that the files do not cover the point. A confident tone, then, carries no information at all about accuracy.

### Scene 4 (two_card). What unchecked output has cost

**SPOKEN** (155 words)

That gap has already cost people money and standing. In February twenty twenty-six the United States Court of Appeals for the Tenth Circuit ruled in Amarsingh against Frontier Airlines. The appellant, an attorney representing herself, had cited seven cases the court could not find, and had given two real cases quotations they do not contain. She told the court she had used ChatGPT and had not checked the results. The court ordered her to pay Frontier one thousand dollars and sent its decision to Maryland's attorney disciplinary authority. In April twenty twenty-six, South Africa's communications minister withdrew the country's draft national artificial intelligence policy after confirming that its reference list held fictitious sources. He said the most plausible explanation was citations generated by artificial intelligence and included without verification. Those are the confirmed facts. Our conclusion from them is narrower: a statement we cannot trace to something verified cannot be relied on, whoever wrote it.

### Scene 5 (artifact). Splitting an answer apart

**SPOKEN** (159 words)

With those four words in place, we can look at an answer. Suppose a model has returned an illustrative summary of a claims process, three sentences long. Splitting it is the first move, because a sentence can be half right. The first sentence holds one statement: claims are logged when a loss is first reported. The second holds two, that a handler checks the policy cover and that the claims manager approves every payment, and either can be right while the other is wrong. The third holds one more, about a fraud panel. Splitting this way comes from FActScore, a measure introduced in twenty twenty-three by researchers at the University of Washington, Meta and the Allen Institute for Artificial Intelligence: the share of an answer's checkable statements that a reliable source supports. Judged whole, a long answer mixes supported and unsupported pieces, and one verdict cannot describe it. Judged piece by piece, each gets a verdict of its own.

### Scene 6 (grid_2x2). Checking in both directions

**SPOKEN** (155 words)

With the answer split, we check it twice, in opposite directions. The first direction runs from the answer to the evidence, and every statement gets one of three labels. A statement is correct when it matches a verified fact. It is contradicted when it conflicts with one: the handlers here approve payments up to their own limit, so a claims manager approving every payment contradicts what we verified. It is unsupported when nothing verified backs it, which is where the fraud review panel lands. Then we run the check the other way, from the required facts back to the answer. A required fact is found when the answer states it correctly, contradicted when the answer says the opposite, and omitted when the answer never mentions it at all. That last label is the one people skip. A fact the answer left out is an omission, and nothing inside the answer will ever point at it.

### Scene 7 (numbered_list). What makes a reference set useful

**SPOKEN** (132 words)

That sorting is only as good as the reference set behind it. The facts come from the client's own files, checked by somebody who can judge them, and each one is small enough to settle on its own. No universal number says how many facts are enough: a small set exposes obvious failures, and telling whether a change helped takes more. The set has limits we keep in view. Two reviewers can disagree about a fact. Facts go stale, so if the insurer changes its payment limits, the fact about approvals changes with them. A set reflects only what its builders thought to ask. And a prompt tuned until it scores well on one set may simply have learned that set, so we hold some facts back and never tune against them.

### Scene 8 (two_card). Testing and evaluating

**SPOKEN** (112 words)

Checking answers this way sits beside the software testing we already do, and the two answer different questions. Software testing checks that code does what its specification says, and we fix the expected result in advance. Evaluating a model's output asks whether answers are good enough when the output varies between runs and no single wording is the only correct one. Each catches failures the other cannot see, so a project needs both. On a claims summary that means two sets of checks on one feature. Unit tests confirm that the code fetches the right files and returns the summary in the agreed format. The reference set scores what the summary says.

### Scene 9 (flow). The person who signs it

**SPOKEN** (132 words)

The last step is a person, and it carries a name. Before a summary like this reaches the chief operating officer, the senior claims handler who verified the reference set reads it against the source pages, statement by statement. The contradicted statement about payment approval goes back to the page that says otherwise, and is corrected from it or removed. The unsupported statement about a fraud panel traces to nothing, so it comes out or is marked unknown. The omitted fact is added. Then that handler's name goes on the record, beside the date, the model and its version, and the prompt. When the chief operating officer asks who checked this, the answer is a person who knows the claims process, and that is what lets us stand behind what it says.

## 6C. Key Takeaways

**Takeaway statements, for the slide**

1. **Fluent is still a guess.** An answer stays a guess until each statement is traced to evidence.
2. **Check in both directions.** Answer to evidence first, then required facts back to the answer.
3. **An omission is a failure.** A fact the answer never mentions is one nothing inside it points at.
4. **A person signs it off.** Somebody who knows the files checks an answer before it is shared.

**SPOKEN** (85 words)

Fluency tells us how an answer reads, and factual support tells us whether its statements can be traced. So we split it into checkable statements and run the check in both directions: each statement against the evidence, then each required fact back to the answer. A statement can be correct, contradicted or unsupported, and a required fact never mentioned is an omission. Software testing and this checking answer different questions. And a person who knows the files signs the answer before anybody acts on it.

---

# Video 7. Scoring Answers Against Verified Facts

Outcome 4. Main narration 1,214 words in 10 scenes: about 8.1 minutes at one hundred fifty words a minute, about 9.1 at one hundred thirty-four. With the intro and the recap, about 9.1 or 10.2 minutes.

## 7A. Presenter intro

**SPOKEN** (70 words)

Hello. We can judge a factual answer by asking two questions. How much of what it says is correct? And how much of what the question needed did it include? The first question measures precision. The second measures recall. A short answer can get every statement right and still leave out the fact that mattered most, which is why the two measures only mean anything when we read them together.

## 7B. Main narration

### Scene 1 (cover). The spoken agenda

**SPOKEN** (77 words)

In this segment, we'll calculate precision and recall for a generated answer, compare two versions of a prompt, and decide whether the result is good enough for the use we have in mind. We'll also keep two costs apart: what the model calls cost, and what the people doing the checking cost. By the end we can give a sponsor two numbers in place of the phrase mostly right, and say what those numbers do not cover.

### Scene 2 (agenda). What each measure divides by

**SPOKEN** (114 words)

Both measures are fractions, and the whole difference between them is what we divide by. For precision we start with every checkable statement the answer made, count how many are correct, and divide by the total number of statements. The denominator is the answer, so precision asks how much of what the model said we can trust. For recall we start with the verified facts the answer was expected to cover, count how many of those it stated correctly, and divide by the total number of required facts. The denominator is the reference set, so recall asks how much of what we needed arrived. Keeping those two populations apart is most of the arithmetic.

### Scene 3 (two_card). Why both, and what a pass mark is

**SPOKEN** (118 words)

The two measures pull apart, which is why neither of them is any use alone. An answer that makes one statement and gets it right has perfect precision and tells us almost nothing. An answer that says everything it can think of may cover most of the facts and carry invented ones alongside them. A pass mark is the level of each measure that the people responsible agree, in advance, is good enough for a stated use. Agreeing it beforehand matters, because afterwards everybody has a favourite answer and a reason the number should move. A claims decision can be let down by a wrong statement or by a missing fact, so a pass mark speaks to both.

### Scene 4 (artifact). One claim through both checks

**SPOKEN** (146 words)

Let's take one claim through both checks before counting anything. The reference set holds ten verified facts about a claims process, one of them that a handler approves payments up to their own limit. The answer says the claims manager approves them all. Running from the answer to the evidence, that statement matches a fact and says the opposite of it, so it counts as wrong. Running from the facts back, the fact about approval limits was addressed incorrectly, so it counts as contradicted. One error, counted once on each side, and that is the convention throughout. Now the rest. The answer makes eight statements. Six are correct, one is wrong, and one is unsupported, which accounts for all eight. Precision is six correct out of eight stated, seventy-five percent. The wrong and unsupported statements stay in the denominator, because a sponsor would have read them.

### Scene 5 (artifact). Counting from the other side

**SPOKEN** (103 words)

Recall counts from the other side, so each of the ten verified facts gets a label of its own. Six were found, the same six the correct statements matched. One was contradicted, by the statement about payment approval. Three never appear in the answer, so they are omitted. Six and one and three give ten, which checks that the counting held. The unsupported statement matches no fact, so it lowers precision and leaves recall untouched. Recall is six facts found out of ten required, which is sixty percent. Every number here is a teaching quantity, and none of it describes a real insurer.

### Scene 6 (two_card). What the two numbers say

**SPOKEN** (111 words)

Seventy-five percent and sixty percent describe two different failures in the same answer. Precision at seventy-five says one statement in four cannot be trusted. Recall at sixty says four of the ten facts we needed are wrong or missing, so the answer is incomplete however confident it reads. A preprint from April twenty twenty-six on long-form factuality evaluation reported that existing methods mainly measure precision, and that the models it tested did better on precision than on recall. The point is practical. A sponsor who hears that an answer is mostly right has heard the precision half, and the facts it leaves out can be the ones a decision turns on.

### Scene 7 (two_number). A second run

**SPOKEN** (139 words)

Suppose we revise the prompt and run it again on the same reference set. The new answer makes nine statements: seven correct, one wrong and one unsupported. Of the ten facts, seven are found, one contradicted and two omitted. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, seventy percent. Both rose, and the gain is one more fact found on one run. Answers vary, so that movement could be real or noise. A prompt tuned to these ten facts can fail on the next ten, and a fix for one error can create another. A fixed number of trials guarantees no improvement, however many we run, so we repeat each version, hold back facts the prompt was never tuned on, and look at which errors changed rather than at the percentage.

### Scene 8 (two_card). How good is good enough

**SPOKEN** (131 words)

Even a real gain leaves the question of how good is good enough, and the answer depends on the risk of the use. A claims description sent to a regulator justifies a far stricter bar than an internal summary used to prepare interview questions, and for the regulator a single unsupported statement can rule an answer out whatever the percentages say. Supervisors leave the number to the firm. In its opinion on artificial intelligence governance of August twenty twenty-five, the European insurance supervisor, EIOPA, expects insurers to set accuracy levels in proportion to the risk, and names recall among the measures it has in mind. Which rules apply depends on where the client operates. So we agree the pass mark with the client, before the run, tied to a stated use.

### Scene 9 (flow). Review before it leaves our hands

**SPOKEN** (103 words)

A pass mark describes how a prompt performs across a reference set, and says nothing certain about the one answer we are about to send. So that answer still goes to a person, who traces each statement to its page. In the second run, seven trace cleanly. The wrong one traces to a page that says otherwise, so we correct it or remove it. The unsupported one traces to nothing, so it goes or is marked unknown. Whoever checked signs by name, and for a regulated client we keep the trail: the prompt, the files, the model and its version, and the date.

### Scene 10 (artifact). Two costs, and what the labels change

**SPOKEN** (172 words)

Checking costs money in two separate currencies, and mixing them produces a figure nobody can defend. The first is model calls. Say a test pass asks the model ten questions at about zero point two zero four units each, which is two point zero four units a pass. Five prompt versions run three times each makes fifteen passes, and thirty point six units. Those ten test questions have nothing to do with the ten verified facts; they are separate counts that happen to share a number. The second is human time, the hours a claims specialist spends verifying facts and reading answers, usually the larger of the two and never on a token bill. Then the labels tell us what to change. Unsupported statements call for tighter sources and permission to say a fact is unknown. Wrong ones call for better context. Omitted facts call for a statement of what complete covers. For our second run that points to one decision: this answer does not go to a regulator as it stands.

## 7C. Key Takeaways

**Takeaway statements, for the slide**

1. **Two fractions, two denominators.** Precision divides by the answer, recall by the reference set.
2. **One run proves little.** Answers vary, and a fixed number of trials guarantees no improvement.
3. **Risk sets the pass mark.** The people carrying the risk agree the level before the run.
4. **Two costs, counted apart.** Model calls and human review time are separate bills.

**SPOKEN** (86 words)

Precision divides by what the answer said, and recall divides by the facts we required, so the two catch different failures. One run on a small reference set proves little, because answers vary and no quantity of repeats can promise a better score. The pass mark follows the risk, and the people who carry that risk agree it before the run. A person checks the answer against the files before it is shared. And model calls and human review time are counted as two separate costs.

---

## End of the narration package

Seven presenter intros, seven main narrations, seven Key Takeaways recaps. Nothing here is approved and nothing has been recorded or built. Edits go into this file first.
