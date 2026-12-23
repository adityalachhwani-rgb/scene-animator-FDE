# Video script: Segment 1

Week 1, Video 1 (first draft, not approved): how a model request is measured in tokens, what the context window, output cap and reserved output are, why fitting is not finding, and when a client document can be sent whole.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken. Read tokenizer as token-izer, Liu as Lyoh, OpenAI as Open A I.

Pronunciation map (applied to the spoken text only):
- OpenAI -> Open A I
- Liu -> Lyoh
- Chroma -> Kroma
- tokenizer -> token izer
- tokenizers -> token izers
- Foundry -> Foundry

---

## Segment 1: Tokens, Context Windows and Long Documents
*Source: `Segment1_video.html`*

### Scene 1

Before we design anything for a client, we need to know whether the client's paperwork can go into a single request to a model. Every later decision depends on that answer. A model call is one request in and one response out. The model can use only what sits inside the request, so the room inside it caps what it can read and write back. Three things share that room: the instructions we write, the document and question we attach, and the reply the model generates. All three come out of one allowance. As a Forward Deployed Engineer, we decide what goes into the request. The client's permission to send a document at all comes before that choice. So one request has a fixed capacity, shared by input and output. What is that capacity counted in?

### Scene 2

We left one question open, which is the unit that room is counted in. Every limit and every charge is stated in that unit. The unit is the token. A tokenizer is the program that cuts text into tokens before the model reads it. A token can be a word, a piece of a word, a number or a mark of punctuation. Here is a short sentence cut into tokens. The cuts are illustrative, because each model's tokenizer cuts differently. Common words tend to stay whole. Now a reference number, shorter than the sentence. It splits into many small pieces and uses more tokens than the sentence did. The ratio of characters to tokens varies with language, formatting and model. So we never plan from pages or words. We count with the tokenizer of the model we will call. Which limit applies to what, since a request has more than one?

### Scene 3

Now that we can count tokens, we can look at the limits. A model publishes more than one, and they are easy to mix up. The context window is the total one request can hold, input and output together. The output cap is a separate maximum on what the model may generate, an upper limit that promises no particular length. The third amount is the output we reserve, our own allowance for the reply. It must fit in the window beside the input and under the output cap. Reasoning models add a wrinkle. Microsoft's Foundry documentation on reasoning models, read in December twenty twenty six, says reasoning tokens occupy space in the context window and are billed as output tokens. Microsoft's Foundry documentation, updated in November twenty twenty six, lists limits model by model. A later version of one listed model has a larger window than the earlier one. Three amounts, then, each read for the exact model version: input, reserved output and the cap. How do we turn them into a check?

### Scene 4

A budget turns those three amounts into a check we can run before anything is sent. These numbers are made up and belong to no real model. Say the window holds twenty thousand tokens and the output cap is eight thousand. The instructions take one thousand tokens, because instructions are tokens too. The document takes twelve thousand, and we reserve four thousand for the reply. Input is thirteen thousand and the reserve is four thousand, so seventeen thousand are spoken for. That leaves three thousand to spare, and the reserve sits under the eight thousand cap. Both checks pass. Now suppose the document takes nineteen thousand tokens. The total becomes twenty four thousand, four thousand over the window, so we act before sending, by shortening the document or selecting the parts that matter. So the budget tells us whether a request fits, and nothing about how well the model uses it. Does a document that fits always get read properly?

### Scene 5

A request that fits can still be used badly. Researchers have measured this, and each finding comes with its date and its limits. In a July twenty twenty three paper, Liu and colleagues reported that performance is often highest when relevant information sits at the beginning or end of the input, and degrades in the middle. This is called lost in the middle. In July twenty twenty five the vendor Chroma published a technical report on eighteen models. Holding task complexity constant and varying only input length, it reported worse performance as input grew. It is not peer reviewed. A May twenty twenty six preprint, version one and not peer reviewed, reports that on reasoning tasks some models do much worse when the task sits in the middle of a long context than at the end. The effect depends on the model and the filler text, and grows with context length for the vulnerable models. None of this describes a deployment of ours, so we test our own model before trusting it with long input. Apart from missed detail, what does a long input cost?

### Scene 6

Missed detail is not the only price of a long input. Length also changes what each request costs, and may change how long we wait. Billing counts the input tokens we send and the output tokens we receive, so a larger request generally costs more. Delay may rise too, depending on the model and deployment, so we measure it. At a hypothetical two dollars per million input tokens, a twelve thousand token document sent once costs about two cents. Sent with each of a thousand requests, it is twelve million tokens, about twenty four dollars. So sending everything has a price, in money and possibly in waiting time. Resending a long document on every call multiplies that price by the number of calls. When is the whole document still the right choice?

### Scene 7

Sometimes the whole document should go in, and sometimes it should not. We use four conditions, checked in a fixed order, for every document. First, permission: the client allows the document to be sent, which prevents sending without consent. Microsoft's May twenty twenty six data privacy documentation says prompts and completions for models sold directly by Azure are not made available to OpenAI or other model providers or used to train foundation models without permission. That informs the client's decision and never replaces it. Second, fit: the document and reserved output fit with room to spare. That prevents a document that is too long. Third, findable: the relevant part can be located among the rest. That prevents a buried answer. Fourth, answerable: the answer is in the document and our instructions allow a reply of not found, which prevents the model filling a gap. Microsoft's May twenty twenty six guidance and Google's guidance both advise locking factual tasks to the supplied context and setting a policy for missing information. That gives us four checks, in order, each tied to one failure. What do we do when a check fails?

### Scene 8

The checks run in a fixed order, so the failures follow the same order. Each response matches its failure. If permission fails, we stop and ask the client, because asking afterwards is too late. If fit fails, the document is too long, so we select the parts that can answer the question. If findable fails, the answer is buried among pages that do not matter, so we rank and select the pages that can answer. If answerable fails, the document lacks the answer, so we tell the model to say not found. Without that instruction a model may fill the gap with something plausible, as the grounding guidance warns, though not every time. Picture one short generic document altered four ways, once for each failure. Four failures, four responses, in the same order as the checks. What does that mean for a client's real paperwork?

### Scene 9

The client is a mid-size general insurer with three kinds of document, namely an annual report, notes on its claims process, and complaint summaries. We know the kinds and nothing about their contents, so every figure here is illustrative. We run the conditions in order, permission first. Before anything is sent we ask the client which kinds we may send, to which deployment, and whether any hold personal data. Vendor terms inform that answer and never replace it. Then fit and findable. The annual report is likely long, so we would select its pages. The process notes may be short enough to send whole. Of the complaint summaries we would select those that mention delay. Last, answerable. If the process notes record no timings, the model cannot find one, so we tell it to say not found and look in other records. The decision rule is the same for every document: permission, then fit, then findable, then answerable. Send whole only when all four pass, and select what can answer when fit or findable fails.

---
