# Video script: Segment 2

What reasoning tokens are and how they are billed, why answers vary between runs, how to price a task, and when one prompt is a sound start.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer talking a colleague through the numbers. Let the arithmetic breathe.
- Thinking Machines Lab is read in full. Horace He is read as spoken, He as the name. Anthropic, Claude Sonnet, Azure OpenAI and hybrid as spoken.
- Numbers in words; decimals digit by digit, zero point one four eight. Dates spoken, September twenty twenty-five.

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma

---

## Segment 2: Reasoning, Repeatability and Cost
*Source: `Segment2_video.html`*

### Scene 1

Of those three questions, reasoning comes first, since a reasoning model generates tokens the answer never shows. Those hidden tokens change what fits in one request, what it costs, and how often we can test it.

### Scene 2

The terms come first, since the arithmetic needs them. Then we see why one prompt gives different answers, price one claims request with and without reasoning, and decide when one well-written prompt is enough.

### Scene 3

A reasoning model generates extra tokens before it writes a reply. These are reasoning tokens, and the visible reply we receive never shows them. Yet they're billed as output tokens and take space in the context window, as Microsoft documents for its Azure OpenAI reasoning models. Each response reports how many were generated. A parameter called reasoning effort sets how much reasoning the model applies, and its values run from none to max, though each model accepts only some of them. A higher setting generally produces more reasoning tokens. For a first estimate, Microsoft suggests reserving at least twenty-five thousand tokens for reasoning and the answer together, then tuning that once we see what our prompts really use.

### Scene 4

Reasoning tokens change the trade we make on every call. A model that answers directly usually responds quickly, and its cost follows the words we read. A reasoning model spends extra tokens and time before its reply. Microsoft notes that one request can use anywhere from a few hundred to tens of thousands of reasoning tokens, depending on how hard the problem is. Both the bill and the wait get harder to predict. Whether more reasoning improves our answer is something we measure, and Microsoft ties its top settings to evaluations that show a gain. Some models run with or without reasoning, on that one setting. Anthropic calls its current Claude Sonnet a hybrid reasoning model, and several Azure OpenAI models accept a reasoning effort of none. It's a vendor's label, so with the client we name the exact setting.

### Scene 5

Even with every setting fixed, a model writes one token at a time, and small differences along the way can send the answer down a different path. Temperature sets how much randomness goes into each token choice, and setting it to zero reduces the variation without removing it. In September twenty twenty-five, Horace He at Thinking Machines Lab sent one prompt to an open model a thousand times at temperature zero and got eighty different completions. He traced this to how the server batches requests as load changes. That was an open model, so it shows what can happen and tells us nothing certain about the insurer's deployment. Microsoft's guidance says determinism isn't guaranteed even with a seed, which it calls a best effort. Accepted settings also differ by model, so for the insurer we read the page for the deployment we use.

### Scene 6

Since answers vary, a single run proves little either way. Suppose, for illustration, we ask the same question about one claim letter five times: on what date did the insurer receive the claim? Four answers give the same date, and one gives a different one. Agreement is four out of five, which is eighty percent. That figure is something we can compare after each prompt change. Agreement measures consistency. All five runs could agree on the wrong date, so we also check the answers against the letter itself. Each run gets a record of the model, the version, the settings and the date, because a new version is a new experiment. And we never promise the insurer identical answers. The insurer hears how often they agreed, and what a person checks before use.

### Scene 7

Those test runs are all paid calls, and a call costs input tokens times the input rate, plus output tokens times the output rate. Microsoft's price list quotes input and output separately, per million tokens, and rates differ by model and deployment type. Prices change, so we check the current list on the day we quote. To show the arithmetic, suppose, for illustration only, that input costs two units per million tokens and output costs eight. One insurer request with instructions and claim paperwork has sixty-two thousand input tokens and an answer of three thousand. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. The call costs zero point one four eight units. At these rates an output token costs four times an input token, and that gap matters once reasoning tokens join the output.

### Scene 8

Without reasoning, that request costs zero point one four eight units. Now suppose the model generates seven thousand reasoning tokens, and the visible answer is still three thousand. On Azure OpenAI reasoning models, both are billed as output, so the output is ten thousand tokens: ten thousand times eight, divided by a million, is zero point zero eight units. Add the same input cost of zero point one two four, and the call costs zero point two zero four units, about thirty-eight percent more for an answer of the same length. Testing multiplies that: twenty-five runs at zero point two zero four come to five point one units. Every run also has to fit in the window. Sixty-two thousand input tokens plus twenty-five thousand reserved for reasoning and the answer makes eighty-seven thousand, which fits an illustrative window of one hundred twenty-eight thousand tokens with forty-one thousand to spare.

### Scene 9

All of that cost is a reason to ask, before building anything bigger, whether one well-written prompt already does the job. Microsoft's architecture guidance from December twenty twenty-six says to use the lowest level of complexity that meets the need. The lowest level is a direct model call with a well-crafted prompt, and above it sit an agent with tools and then several agents. A prompt may be enough when text goes in and text comes out, one step does the work, and a person reviews a volume they can manage. We need more when the answer depends on live data, when the work needs actions across systems, or when the volume is beyond what any reviewer could check. These are signals to weigh, and a problem need not show all of them. For the insurer, reading one claim letter looks like a prompt's job, while tracking every claim across its systems needs more. We don't yet know which part is slow, so finding out comes first.

---
