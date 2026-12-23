# Video script: Segment 2

Week 1, Video 2 (first draft, not approved): what a reasoning model adds and costs, why the same request varies, and how one call, a fixed workflow and an agent differ by who chooses the next step.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken.

Pronunciation map (applied to the spoken text only):
- OpenAI -> Open A I
- LLM -> L L M
- LLMs -> L L Ms
- Qwen -> Chwen
- Foundry -> Foundry
- Azure -> Azure
- Anthropic -> Anthropic
- API -> A P I
- tokenizer -> token izer
- kernels -> kernels
- Microsoft -> Microsoft
- vLLM -> v L L M
- seed -> seed

---

## Segment 2: Reasoning, Repeatability and Cost: When One Model Call Is Enough
*Source: `Segment2_video.html`*

### Scene 1

When we choose a model for a client task, two choices get mixed together. One is how much working the model does before it answers. The other is who decides what happens after. A reasoning model writes intermediate tokens before its answer, working through the problem in text. That working is what a reasoning model adds to a call. Microsoft's Foundry reasoning models page, updated in December twenty twenty six, says reasoning tokens occupy space in the context window and are billed as output tokens. So the working takes room and appears on the bill. Picture one call twice. The second time, a block of working sits before the same short reply, and both fill the window. Whether we receive that working depends on the model. Reasoning, variation and cost belong to the call. The arrangement around it is a separate design choice for later. First, how do the kinds of model differ?

### Scene 2

So we define each kind by what the model does when a request arrives. That lets us classify a model whatever name it carries. A non-reasoning model answers directly. It writes the reply with no working before it, so it is quick and uses fewer output tokens. A reasoning model always does its working first. We pay for that working and wait for it. A simple task may gain little from it. Some vendors use the label hybrid for a model that can answer directly or reason on request. Microsoft's documentation usually says reasoning models, so for us hybrid is a working label. Supported settings differ by model, so we read the documentation for the model we use. Whichever kind we pick, the working has a price. What does it cost?

### Scene 3

Now to the cost. First we define the three amounts a request is billed on. Input tokens are what we send. Visible output tokens are the reply we read. Reasoning tokens are the working, billed as output and sharing the window. An illustrative request, at hypothetical rates of two dollars per million input tokens and eight dollars per million output tokens. It sends two thousand input tokens, returns three hundred output tokens and uses fifteen hundred reasoning tokens. Over a thousand such requests, input costs four dollars. Output is eighteen hundred tokens each, so fourteen dollars forty. The total is eighteen dollars forty, against six dollars forty without reasoning. The window feels it too. Microsoft advises reserving at least twenty five thousand tokens for reasoning and output while a workload is being learned. We quote no real price, because the Foundry pricing page showed no per token values when read in December twenty twenty six. If we send the same request twice, is the answer the same?

### Scene 4

Not always. There are two reasons: how the model chooses words, and how the serving system does arithmetic. A model builds its reply one token at a time, choosing among likely next tokens. Where several are likely, an early difference leads down a different path. A sampling setting can narrow that choice. Narrowing is different from removing. Microsoft's reproducible output page, published in November twenty twenty five, states that determinism is not guaranteed with reproducible output. The compatible OpenAI chat reference labels the seed best effort. Thinking Machines published one experiment on the tenth of September twenty twenty five. They sampled one prompt one thousand times at temperature zero from one open model, Qwen three, and the default setup produced eighty unique completions. With the authors' own batch invariant kernels, all one thousand completions were identical. That is one open model on the authors' setup, and it says nothing about any Azure deployment. So settings reduce some variation and guarantee none. Is a repeatable answer therefore a correct one?

### Scene 5

Sameness alone proves little. Two words help us see why. Consistency is how closely repeated answers agree with each other. Accuracy is how close they are to the facts. On a target, a tight cluster of shots away from the bullseye is consistent and wrong. A loose cluster around the bullseye varies, and its average is right. Here is an illustrative table. We ask a model five times to label a letter about a late delivery. Five runs say Billing. Every run agrees, and every run is wrong. A repeated wrong answer is more dangerous than a varying one, because it looks reliable. Only facts we already know expose it. To design for variation, we sample many runs of one request and judge each against known facts. No single number of runs suits every task. What exactly is a model call?

### Scene 6

So we start with a precise baseline. A comparison needs one fixed meaning for the word call. A direct call is one request whose one response the application uses as the answer. A real call may carry earlier messages or tool definitions. We set those aside for this comparison. We write that request with goal oriented prompting, which means stating the goal, the context and what success looks like. The application then uses the one result. Our shared task is triage of one complaint letter. The input is the letter. The evidence is the relevant policy text. The desired outcome is a triaged letter and a reply drafted from that policy. Microsoft's Azure Architecture Center lists a direct call as the least complex option, and Anthropic's December twenty twenty four guide advises the simplest solution that works. What if the task needs several steps?

### Scene 7

Then the engineer can arrange the steps in advance. We keep the same complaint letter, policy text and desired outcome, and change only the arrangement. In a fixed workflow, the engineer writes the order. The program classifies the letter, retrieves the policy passage, then drafts the reply. The model is called at chosen steps. Microsoft's Agent Framework guidance frames the choice between a workflow and an agent as one question: who should decide what happens next. The Azure Architecture Center describes sequential orchestration with the next step fixed as part of the workflow. A branch is written the same way. If the classifier marks the letter as a legal threat, the program sends it to a person. We chose that rule in advance, so we can test it. What we gain is predictability and easier testing. What we lose is flexibility, because a case nobody foresaw has no path. What if the next step cannot be fixed?

### Scene 8

If the engineer cannot fix the next step, the model has to choose it. A model that chooses what happens next is an agent at first level. Microsoft's Agent Framework guidance, updated in August twenty twenty six, says that in its agent patterns the LLM decides what happens next. Its overview describes agents that use LLMs to call tools and generate responses. For the complaint letter, the model chooses an action, such as searching the policy, observes the result, and chooses again. It stops when it judges the goal met or a limit is reached. Observation changes the choice. If the policy search finds nothing that matches, the model asks a person instead of drafting. The application sets its tools and what needs approval. An agent needs a goal. With no fixed script, the goal is how it decides the next step and when to stop. More steps can mean more cost and variation. More reasoning inside a call makes that call think longer. The system is still no agent, as the model chooses no action in a loop. How do we choose among the three?

### Scene 9

Now the insurer enters, a mid size general insurer whose chief operating officer says claims are too slow. Three illustrative tasks follow. We ask three questions of every task. Is the path known? How much variation is acceptable? What does a wrong step cost? First, summarise complaint letters. The path is known, some variation is acceptable and a wrong summary is caught on review, so one call is enough. Second, route and check a claim form. The path is known, little variation is acceptable and a wrong route is costly, so a fixed workflow with a person at the branch fits. Third, investigate a delay. The steps depend on what each record shows, so no path can be written in advance. A wrong step costs more. An agent may fit, with limits, approvals and a route to a person. Each row starts with one call and moves up only when a stated need requires it. Microsoft says that if prompt engineering can solve the problem, an agent is not needed.

---
