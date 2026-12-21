# Video script: Segment 1

What a model receives, how much fits in one request, how plan and usage differ, how well a model holds a long input, and when client documents belong in a prompt.

Voice notes for TTS:
- Conversational pace, an experienced instructor thinking aloud with a colleague. Plain sentences, no rush; let the arithmetic in the budget scene breathe.
- Numbers in words. Dates in spoken form, "December twenty twenty-six". "Microsoft Foundry" in full. "Azure OpenAI" is read Azure Open A I. "Stanford-led" as written.

Pronunciation map (applied to the spoken text only):
- OpenAI -> Open A I

---

## Segment 1: Tokens, Windows and Long Documents
*Source: `Segment1_video.html`*

### Scene 1

Before the claim files go near a model, we need three answers.

### Scene 2

We'll take them in order, starting with tokens, context window and maximum output, then how a long prompt is held, then when documents belong in one.

### Scene 3

Explaining how models behave is the first of four abilities, followed by finding the real problem, defining success in a prompt, and checking the answer before anyone relies on it.

### Scene 4

Explaining how a model behaves starts with what it receives. It receives tokens, which are pieces of text: sometimes a whole word, sometimes a fragment of one, sometimes a single mark of punctuation. We rarely see the split, yet limits are counted in tokens, and so is pay-per-token billing, and Azure OpenAI returns the count with each response. The context window is the total number of tokens the model can process in one request, and the question and the answer both draw on it. The maximum output is a separate cap on how long the answer may be, and Microsoft describes it as an upper limit that carries no promise of a reply that long. Two pages with the same word count can differ in token count, so we count tokens, and never pages, when a client asks whether something fits.

### Scene 5

Whether it fits depends on the model, and Microsoft lists the limits of the models it sells directly, as of December twenty twenty-six. For the Azure OpenAI chat models on that list, windows run from about one hundred twenty-eight thousand tokens to just over one million, and the caps on output from about four thousand to about one hundred thirty-one thousand. The same page warns that input and output limits can't always be used together, and that the output cap reserves no room, so we budget each request ourselves. Take an illustrative window of one hundred twenty-eight thousand, one size among many on that list. Our instructions take two thousand tokens, and the insurer's claim files take sixty thousand, so the input is sixty-two thousand. Next we leave room for the answer. We set the maximum output to ten thousand and keep that much of the window free ourselves. Input plus reserve comes to seventy-two thousand, which leaves fifty-six thousand as remaining room. Capacity is what the window can hold, and usage is what one call actually spends. Say the reply comes back at three thousand tokens. The usage record shows sixty-two thousand in and three thousand out, so it used sixty-five thousand of one hundred twenty-eight thousand. On pay-per-token deployments, the bill follows that number, so usage is what we track on every run.

### Scene 6

Fitting inside the window and being used well inside it are different things, and the insurer's claim files show why. Say they hold an illustrative rule on their middle pages: claims above a set amount need a second approval. We ask which approvals a large claim needs. If the model leans on the first and last pages, the answer can sound complete and still leave that rule out. A Stanford-led team reported this pattern in twenty twenty-four. Across the models they tested, answers were most accurate with the relevant passage at the start or the end of a long input, and fell when it sat in the middle, right where our rule sits. The model has the capacity to read the whole file, and we still have no evidence about its attention. We find out by testing with the key facts placed in the middle.

### Scene 7

The longer the input, the worse that middle can get for some models. A preprint from May twenty twenty-six, still awaiting peer review, tested nine models on school maths and science questions. With the question moved from the end to the middle, an older model lost eighty-eight points at sixty-four thousand tokens, and for models like that one, the drop grew with input length. Three of four newer models stayed within six points, yet different filler text brought the losses back for all four. The effect depends on the model and on what surrounds the question, so only a test on the insurer's own files tells us how ours behaves.

### Scene 8

Putting documents straight into a prompt is a sound design when a few conditions hold. The text has to fit with room to spare, as our arithmetic showed. It has to be readable text, so the model receives words and no jumble from a poor scan. The files should agree with one another, so there is one answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers must be reliable, and says that the closer the supplied material sits to the final answer, the less room there is for error. For the insurer, that points us toward a focused set of pages that bear on one question at a time, and away from handing over everything in the building.

### Scene 9

Each of those conditions has a way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. Two versions of the same guidance, dated differently, can lead the model to quote either without telling us, so conflicts between files are a risk we look for. Scanned pages reach a text model as whatever extraction recovers, so a poor scan or a tangled table arrives as noise. Confidential material raises the question of who can see what we send, and Microsoft's data privacy page for models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. On pay-per-token deployments, each extra token adds to the cost, and a long prompt adds to the wait, though a long answer adds more. Stuffed with paperwork, a prompt is slow and dear each time it runs, and a focused prompt is quicker and cheaper on every call.

---
