# Video script: Segment 1

What a model receives, how much fits in one request, how plan and usage differ, how well a model holds a long input, and when client documents belong in a prompt.

Voice notes for TTS:
- Conversational pace, an experienced instructor thinking aloud with a colleague. Plain sentences, no rush; let the arithmetic in the budget scene breathe.
- Numbers in words. Dates in spoken form, "July twenty twenty-five". "Chroma" is read KROH-muh. "Microsoft Foundry" in full. "Transactions of the Association for Computational Linguistics" in full.

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma

---

## Segment 1: Tokens, Windows and Long Documents
*Source: `Segment1_video.html`*

### Scene 1

Before the insurer's claim files go anywhere near a model, we need three answers. What does the model actually receive? How much can one request hold? And does it give every part of a long file the same attention?

### Scene 2

So we answer those three questions in order. First, the words every limit is counted in: token, context window and maximum output. Then how well a model holds a long prompt. And last, when the insurer's documents belong in a prompt.

### Scene 3

Across the week we build four abilities, each on the one before. We explain how a model behaves, find the real problem behind a request, write a prompt that says what success is, and check what comes back before anyone relies on it. Everything else rests on the first.

### Scene 4

A model never sees words the way we do. It receives tokens, which are pieces of text: sometimes a whole word, sometimes a fragment of one, sometimes a single mark of punctuation. We rarely see the split, yet limits and charges are all counted in tokens, and every response from the model reports how many it used. The context window is the total number of tokens the model can process in one request, and the question and the answer both draw on it. The maximum output is a separate cap on how long the answer may be, and Microsoft's documentation adds that it is an upper limit and carries no promise of a response that long. Two pages with the same word count can differ in token count, so we count tokens, and never pages, when a client asks whether something fits.

### Scene 5

Microsoft publishes these limits for each model it sells directly, and as of December twenty twenty-six they differ widely. Context windows run from about one hundred twenty-eight thousand tokens to just over one million, and the cap on output runs from about four thousand to one hundred twenty-eight thousand. The same page warns that input and output allowances cannot always be used together, so we budget each request ourselves. Take an illustrative window of one hundred twenty-eight thousand. Our instructions take two thousand tokens, and the insurer's claim files take sixty thousand, so the input is sixty-two thousand. Next we reserve room for the answer. Setting the maximum output to ten thousand keeps that much of the window free for the reply. Input plus reserve comes to seventy-two thousand, which leaves fifty-six thousand as remaining room. That is the plan. Capacity is what the window can hold, and usage is what one call actually spends. Say the reply comes back at three thousand tokens. The usage report shows sixty-two thousand in and three thousand out, so it used sixty-five thousand of one hundred twenty-eight thousand. Per-token pricing charges for the tokens a call uses, so usage is the number we track on every run.

### Scene 6

Fitting inside the window and being used well inside it are different things, and the insurer's files show why. Say the bundle holds an illustrative rule on its middle pages: claims above a set amount need a second approval. We ask which approvals a large claim needs. If the model leans on the first and last pages, the answer can sound complete and still leave that rule out. Researchers saw this pattern in twenty twenty-four, in a study published in the Transactions of the Association for Computational Linguistics. They tested models with the answer placed at different points in a long input. Accuracy was highest with the answer at the start or the end, and it fell when the answer sat in the middle. That is exactly where the insurer's rule sits. So a model that can read a whole file has the capacity, and we still have no evidence about its attention. We find out by testing with the key facts placed in the middle.

### Scene 7

Position is one effect, and the length of the input is another. In July twenty twenty-five the company Chroma tested eighteen models and found answers grew less reliable as the input got longer, even when the task stayed the same. A May twenty twenty-six preprint, still awaiting peer review, tested nine models on school maths and science questions. Moving the question from the end to the middle at sixty-four thousand tokens cost one older model eighty-eight points, and a newer relative thirty-two. Three of four newer models stayed within six points, yet a different filler brought the losses back for all four. So the effect depends on the model and on what surrounds the question, and only a test on the insurer's own files tells us how ours behaves.

### Scene 8

Putting documents straight into a prompt is a sound design when a few conditions hold. The text has to fit with room to spare, as our arithmetic showed. It has to be readable text, so the model receives words and no jumble from a poor scan. The files should agree with one another, so there is one answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers must be reliable, and says that the closer the supplied material sits to the final answer, the less room there is for error. For the insurer, that points us toward a focused set of pages that bear on one question at a time, and away from handing over everything in the building.

### Scene 9

Each of those conditions has a way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. Two versions of the same guidance, dated differently, can lead the model to quote either without telling us, so conflicts between files are a risk we look for. Poor scans and tangled formatting reach the model as noise. Confidential material raises the question of who can see what we send, and Microsoft's data privacy page for models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. Cost and waiting time grow with every token on every call, so a prompt stuffed with paperwork is slow and dear each time it runs, and a focused prompt is quicker and cheaper on every call.

---
