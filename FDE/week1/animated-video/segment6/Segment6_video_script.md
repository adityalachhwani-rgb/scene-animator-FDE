# Video script: Segment 6

Why a fluent answer is no evidence of accuracy, what unchecked output has cost, and how an answer is split into atomic facts and sorted against a gold set as correct, wrong, made up or not found.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer thinking aloud with a colleague. Plain sentences, no rush; let the sorting scene breathe.
- "Amarsingh" is read "Amar Singh" (open decision W1-20, to confirm). "FActScore" is read "fact score". "Deloitte" and "Frontier Airlines" as usually spoken.
- Numbers in words. Dates in spoken form, "February twenty twenty-six", "October twenty twenty-five". Percentages in words.

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma
- Amarsingh -> Amar Singh
- FActScore -> fact score

---

## Segment 6: Why a Fluent Answer Can Still Be Wrong
*Source: `Segment6_video.html`*

### Scene 1

The model's summary of how the insurer handles a claim is illustrative, and every sentence in it sounds settled. It makes four statements in three sentences. Before the claims team acts on any of them, we want to know which are correct, which are wrong, and which the model made up.

### Scene 2

Answering that takes three words of vocabulary and a look at what unchecked answers have already cost. Then we split this summary into small facts, sort each one against facts the insurer has verified, weigh the limits of that standard, and set the checking beside the software testing we already do.

### Scene 3

A hallucination is a statement a model produces that reads fluently and is wrong, or reads fluently and has nothing behind it. A survey published in twenty twenty-three by researchers at the Harbin Institute of Technology and Huawei separates two kinds: answers that conflict with facts about the world, and answers that drift from the instructions or the material we supplied. The second kind matters most on client work, because we hand the model the client's files and expect it to stay inside them. A gold set is a collection of facts about the client, each checked by someone who knows the client's files, and kept as the standard we measure answers against. An atomic fact is one small statement that we can check on its own, such as who approves a payment. Those three words let us say exactly how an answer went wrong.

### Scene 4

Why would a model write a fraud panel into the summary when the insurer's files never mention one? A model writes the likeliest next words, and likelihood measures how well words fit what usually comes next in text like this. The sentence sounds like claims handling in general, so it fits. Truth for this insurer is a separate matter, and only the insurer's files and its people can settle it. The gap widens when the files are silent, and the model fills the silence with something plausible unless our prompt allowed it to say the answer was not found. So a confident tone tells us nothing about accuracy, and a fluent answer stays a guess until someone checks it against something known.

### Scene 5

That gap has already cost people money and standing. In February twenty twenty-six the United States Court of Appeals for the Tenth Circuit ruled in Amarsingh against Frontier Airlines. The appellant, an attorney representing herself, submitted arguments that cited seven cases the court could not find and attributed to two real cases quotations they do not contain. She told the court she had used ChatGPT and had not checked the results. The court ordered her to pay one thousand dollars to Frontier toward its legal costs and sent its decision to the attorney disciplinary authority in Maryland. In October twenty twenty-five, Deloitte Australia agreed to repay the final instalment of a government contract. Its report for the federal employment department carried references to works that do not exist and a made-up quotation from a court judgment. The corrected version disclosed the use of a generative AI tool. Those are the confirmed facts. Our conclusion is narrower: a statement we cannot trace to something verified cannot be relied on, whoever wrote it.

### Scene 6

To check the summary we first split it into atomic facts, since a sentence can be half right. The first sentence holds one fact: claims are logged when a loss is first reported. The second holds two, that a handler checks the policy cover and that the claims manager approves every payment, and each can be right or wrong without the other. The third holds one more, about a fraud panel. A twenty twenty-three paper introduced a measure called FActScore, which gives the share of an answer's atomic facts that a reliable knowledge source supports. On biographies written by models of that time, ChatGPT reached fifty-eight percent. That figure describes biographies and twenty twenty-three models, and tells us nothing about our own model. Splitting is a judgment, and two reviewers may split a sentence differently, so we write down our rule for splitting and apply it the same way every time.

### Scene 7

Each fact then goes against the gold set, which for this illustration holds four facts the insurer's claims staff have verified. A statement is correct when it matches a verified fact, and the first two match. A statement is wrong when it contradicts a verified fact. The insurer's handlers approve payments up to their own limit, so a claims manager approving every payment is wrong. A statement is made up when neither the verified facts nor the client's files support it, and no file mentions a fraud panel. The fourth label runs the other way. A verified fact is not found when the answer never mentions it, and the summary never says the handler requests missing documents. Wrong and made up are the two ways this answer hallucinated, and not found is the way it fell short, which matters as much when the chief operating officer needs the whole picture.

### Scene 8

That sorting is only as good as the gold set behind it, so how we build the set matters. The facts come from the client's own files, checked by someone who can judge them, ideally a person who works in the claims process. Each fact is small enough to check alone. No universal number says how many facts are enough: a small set exposes obvious failures, and telling whether a change to the prompt helped needs more. Gold sets also have limits. Two reviewers can disagree about a fact. Facts go stale: if the insurer changes its payment authority limits, the third fact in our set changes with it. A set reflects only what its builders thought to ask. And a prompt tuned until it scores well on one set may have learned that set, so we keep some facts aside and never tune against them.

### Scene 9

Checking answers this way sits beside software testing, and the two answer different questions. Software testing checks that code does what its specification says, and we fix the expected result in advance. Evaluating a model's output asks whether answers are good enough when the output varies from run to run and no single wording is the only correct one. Microsoft's Well-Architected guidance on testing and evaluating AI workloads, updated in October twenty twenty-five, treats them as separate processes that use distinct datasets, and says they are coupled in practice. On the insurer's project that means two sets of checks on the same feature. Unit tests confirm that the code fetches the correct claim files and returns the summary in the agreed format. The gold set scores what the summary says. A summary that passes both is one we can put in front of the chief operating officer.

---
