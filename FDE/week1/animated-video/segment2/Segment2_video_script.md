# Video script: Segment 2

What a model that thinks spends and how it is billed, why answers vary between runs, how to price a task, and when one prompt is a sound start.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer talking a colleague through the numbers. Let the arithmetic breathe.
- Thinking Machines Lab is read in full. Horace He is read as spoken, He as the name. Anthropic and hybrid as spoken.
- Numbers in words; decimals digit by digit, zero point one four eight. Dates spoken, September twenty twenty-five.

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma

---

## Segment 2: Reasoning, Repeatability and Cost
*Source: `Segment2_video.html`*

### Scene 1

Each of those questions has a number behind it, and the thinking question comes first, since a model that thinks spends tokens we never see. Those hidden tokens change how much fits in one request, what each answer costs, and how many times we can afford to test it.

### Scene 2

So we take these questions in the order the arithmetic needs them. First come the words for a model that thinks and its hidden work. Then we ask why one request can return different answers, which decides how we test anything. With both in hand, we price one request for the insurer, and then ask whether one well-written prompt already does the job.

### Scene 3

Some models work through a problem before they answer. Microsoft calls them reasoning models, and the working happens in reasoning tokens that the model generates before it writes the visible reply. Those tokens never appear in the message we receive, yet Microsoft's documentation says they are billed as output tokens and they take up space in the context window. Each response reports how many were spent, so we can count them. A setting called reasoning effort tells the model how much of that working to do. The documented values run from none up to extra high and a maximum, and each model accepts only some of them. For a first estimate, Microsoft suggests reserving at least twenty-five thousand tokens for reasoning and the answer together, then tuning that room once we see what our prompts really use.

### Scene 4

So thinking first changes the trade we make on every call. A model that answers directly usually responds quickly, and its cost follows the words we read. A model that thinks first spends extra tokens and extra time before it writes anything. Microsoft notes that one request can spend anywhere from a few hundred to tens of thousands of reasoning tokens, depending on how hard the problem is. So both the bill and the wait become harder to predict. Whether the extra thinking improves the answer on our task is something we measure, because more reasoning is a cost with no guarantee of a gain. You may hear the phrase hybrid reasoning model. Anthropic introduced it in February twenty twenty-five for a model that can answer straight away or think for longer, as the user chooses. It's one vendor's term, and Microsoft describes reasoning effort settings without using it, so with the insurer's team we name the setting we actually chose.

### Scene 5

A model writes the likeliest next piece of text, one token after another, and small differences in how that happens can send the answer down a different path. A setting called temperature controls how adventurous the choice is, and turning it to zero reduces the variation without removing it. In September twenty twenty-five, Horace He, writing at Thinking Machines Lab, sent the same prompt to an open model one thousand times at temperature zero and received eighty different completions. He traced the variation to the way the server groups requests into batches, which change with load. That was an open model, so it shows what can happen without telling us what the insurer's deployment does. Microsoft's guidance on its seed setting says determinism is not guaranteed, even with a seed, and it describes the seed as a best effort. Which settings a model accepts at all differs by model, so for the insurer we read the page for the deployment in front of us.

### Scene 6

Answers vary, so one run proves little in either direction. Suppose, for illustration only, we ask the same question about one claim letter five times: on what date did the insurer receive the claim? Four answers give the same date, and one gives a different one. Agreement is four out of five, which is eighty percent. That number tells us more than any single answer, and it gives us something to compare after we change the prompt. We write down the model, the version, the settings and the date of each run, since another version on another day is another experiment. And we never promise the insurer identical answers every time. We tell them how often the answers agreed in our tests, and what a person checks before anything is relied on.

### Scene 7

Every call costs exactly what its tokens cost, which is input tokens times the input rate, plus output tokens times the output rate. Microsoft's price list quotes input and output separately, per million tokens, and the rates differ by model and deployment type. Prices change, so we check the current list on the day we quote. To show the arithmetic without a real price, suppose, for illustration only, that input costs two cost units per million tokens and output costs eight. Take one insurer request with instructions and claim paperwork: sixty-two thousand input tokens and an answer of three thousand. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. The call costs zero point one four eight units. At these rates an output token costs four times an input token, and that gap matters as soon as the model starts to think.

### Scene 8

Without thinking, that request costs zero point one four eight units. Now suppose the model spends seven thousand reasoning tokens on the same request, and the visible answer is still three thousand. Those reasoning tokens are billed as output, so the output is ten thousand tokens: ten thousand times eight, divided by a million, is zero point zero eight units. Add the unchanged input cost of zero point one two four, and the call costs zero point two zero four units, about thirty-eight percent more, for an answer that looks the same length. Then comes repetition. Testing a prompt means running it many times, so twenty-five runs cost twenty-five times zero point two zero four, which is five point one units. Each run still has to fit in the window. Sixty-two thousand input tokens plus twenty-five thousand reserved for thinking and the answer makes eighty-seven thousand, which fits an illustrative window of one hundred twenty-eight thousand tokens with forty-one thousand to spare.

### Scene 9

Before we build anything bigger than a prompt, we ask whether a well-written prompt already does the job. Anthropic's engineering guidance from December twenty twenty-four recommends finding the simplest solution possible and increasing complexity only when needed, and says that for many applications a single model call, with retrieval and examples, is usually enough. A prompt may be enough when text goes in and text comes out, when one step does the work, when a person reviews the result, and when the volume is one a person could review. We need more when the answer depends on live data no prompt can hold, when the work needs actions across several systems, or when the volume is far beyond what any reviewer could check. These are signals to weigh, and a problem need not show all of them. Weighed for the insurer, the answer is still open. Reading one claim letter for a handler looks like a prompt's job, while tracking every claim across the insurer's systems needs more. We don't yet know which part is slow, so finding out comes first.

---
