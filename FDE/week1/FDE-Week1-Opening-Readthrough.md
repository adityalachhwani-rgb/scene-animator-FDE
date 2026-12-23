# Week 1 • Opening read-through

**Proposed wording for Aditya and Suhani | 22 December 2026 | For discussion**

These are opening samples for the seven conceptual videos. The full scripts still require review. Each sample pairs the presenter with the first part of the main recording. Read them together, then start again at the main recording. Listen for an unexplained reference, a repeated introduction or a jump in logic. The short editorial note after each sample is for reviewers only.

## 1 · Tokens, Windows and Long Documents

**Presenter**

Hello everyone. A language model processes text in small pieces called tokens. A token might be a whole word, part of a word, or even a punctuation mark. There’s a limit to how many tokens a model can handle in a single request. Before we send a long document, we need to know how much room the document takes up and how much room the model needs for its reply.

**Main recording**

In this segment, we’ll work out how much text a language model can handle in one request. We’ll also look at why a model can miss an important detail even when the entire document fits.

The total space available for a request is called the context window. We measure it in tokens. Our instructions and the document take up part of that space. The model also needs room to produce an answer.

A separate limit, called the maximum output, sets an upper bound on the length of the reply. Setting a higher output limit doesn’t make the context window any larger. To leave more room for the answer, we may have to shorten the input.

*Review note — Introduce the worked token budget here. Let the learner calculate the remaining room before introducing the insurer’s document. Keep the distinction between planned and actual usage.*

## 2 · Reasoning, Repeatability and Cost

**Presenter**

Hi everyone. Some language models use extra tokens to work through a problem before they produce the answer we read. We call these reasoning tokens. They can add to the time and cost of a request. Whether that extra work improves the answer depends on the task. When we choose a model, we need a way to test what we gain and how much we pay for it.

**Main recording**

In this segment, we’ll compare how language models produce answers, check how often repeated answers agree, and calculate the cost of running the same request several times.

Let’s begin with the difference between a direct response and a response that uses reasoning tokens. In a direct response, the model generates the answer without a separate budget of reasoning tokens. In a reasoning mode, the model can spend additional tokens working through the problem. Two replies can be the same length on screen and still use different numbers of tokens.

Some models let us adjust how much reasoning they use. To decide whether a setting helps, we need a task with an answer we can check.

*Review note — Introduce a claim letter with a known date. Separate repeated agreement from correctness before calculating costs. End the lesson by distinguishing a direct call from an agent that can choose a permitted next action and inspect its result.*

## 3 · Finding the Real Problem Behind a Vague Request

**Presenter**

Hello. Client discovery is the work we do to understand what a client needs before we decide what to build. It often starts with a request for a particular solution. Our first job is to understand the outcome the client expects and how they’ll judge whether the work helped. The questions we ask in that first conversation can change the entire direction of a project.

**Main recording**

In this segment, we’ll prepare for a discovery interview. We’ll identify who can explain the problem, turn a vague request into questions, and keep the answers separate from our own assumptions.

A stakeholder is anyone who can influence the work or who will be affected by it. Different stakeholders can describe the same process very differently. The executive sponsor can explain why the organisation wants to invest in a change. The people who do the work can explain what actually happens each day.

We need both perspectives. What should we ask the sponsor first?

*Review note — Introduce the insurer’s request now. Let each reply motivate the next question. Leave unanswered questions open.*

## 4 · From Symptoms to a Testable Hypothesis

**Presenter**

Hi. When a client reports a problem, the first thing we hear is often a symptom. A symptom tells us what someone has noticed. Several different causes could explain it. A hypothesis is a possible explanation we can test against the evidence we collect. The useful part of writing one down is deciding what evidence would support it and what evidence would make us change our minds.

**Main recording**

In this segment, we’ll separate observations from assumptions, turn one possible cause into a testable hypothesis, and decide what to measure before making a change.

Start with the evidence behind a statement. Did we observe the event ourselves? Did someone describe it in an interview? Or did we fill in a gap with our own explanation?

An interview tells us what someone experienced. A process record can tell us when an event occurred. If the two disagree, that gives us a specific question to investigate.

*Review note — Now introduce a report of slow claims. Compare alternative causes and ask for time by stage. Establish a baseline before making any improvement claim.*

## 5 · Goal-Oriented Prompting for Agents

**Presenter**

Hello everyone. An AI agent is a system that can choose actions to work towards a goal. It can use a permitted tool, check the result and decide what to do next. That freedom makes the way we describe the goal especially important. The agent needs to know what outcome we want, which information it can use and how to tell when its work is complete.

**Main recording**

In this segment, we’ll write a goal-oriented prompt and judge whether the answer meets the client’s needs. We’ll organise the prompt around three questions. What result do we want? What information and limits should guide the work? How will we check the result?

We call these three parts Goal, Context and Success, or GCS.

The goal keeps the work pointed at the outcome even when the steps change. The context sets boundaries on the sources and actions the agent can use. The success criteria help us decide when the work is complete and when a person needs to step in.

*Review note — Contrast a simple fixed instruction with a task where the next step depends on evidence. Show a vague and a revised prompt on the same input, followed by an acceptable answer. The short agent explanation is proposed for alignment with MLS. Keep the detailed loop exercise in the mentored session.*

## 6 · Why a Fluent Answer Can Still Be Wrong

**Presenter**

Hi everyone. Fluency is how naturally an answer reads. Factual accuracy is how well its claims match the evidence. A language model can produce a clear, confident sentence that contains an error. It can also leave out an important fact. We need a way to catch both kinds of problem before we share an answer with someone who will make a decision based on it.

**Main recording**

In this segment, we’ll learn how to check a generated answer against verified information. We’ll look for statements that conflict with the evidence, statements we can’t support, and important facts the answer leaves out.

We begin by agreeing on the facts a good answer needs to cover. A person familiar with the work checks those facts against the original sources. That collection of verified facts gives us a reference for evaluation. We call it a gold set.

Now we can check in two directions. We can take each statement in the answer and look for evidence. Then we can start with each required fact and see whether the answer included it correctly.

*Review note — Introduce a short illustrative claims summary. Demonstrate why a single sentence may contain two claims. End with a human reviewer checking the evidence before the answer goes to the sponsor.*

## 7 · Scoring Answers Against Verified Facts

**Presenter**

Hello. We can judge a factual answer by asking two questions. How much of what it says is correct? And how much of what we needed did it include? The first question measures precision. The second measures recall. A short answer can get every statement right and still leave out the fact that matters most. That’s why we need to look at both measures together.

**Main recording**

In this segment, we’ll calculate precision and recall for a generated answer, compare two versions of a prompt, and decide whether the results are good enough for the intended use.

The difference between the two scores comes down to what we count. For precision, we start with every checkable statement the model made. We count how many are correct and divide by the total number of checkable statements.

For recall, we start with the verified facts the answer was expected to cover. We count how many the answer included correctly and divide by the total number of required facts.

*Review note — Work through one named statement and its matching fact before showing the counts. Keep the scoring example separate from the later cost calculation.*

---

**For the reviewers** — Which sentence first made you stop and work out what the speaker meant? Record the video, sentence and proposed wording. Agreement on these openings settles the style only. The complete narration, including the single Key Takeaways outro, still needs a separate read-through.
