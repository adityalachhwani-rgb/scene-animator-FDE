# Week 1 educational storyline

One engineer, one insurer, seven videos. Facts about the insurer are only those in the master sheet: a mid-size general insurer; the chief operating officer says claims are too slow; complaints are rising; the regulator has started asking questions; the board wants an AI solution within the quarter; there are no numbers, no process detail and no named owner. On day one the engineer must find out what is really causing the delay before anything is built. Every other number is labelled hypothetical or sourced.

## Video 1 (Tokens, Windows and Long Documents)

A client with a vague request wants a model to read its paperwork. Before any instruction is written, the engineer needs three answers: what the model receives, how much fits, and how well it holds a long input. Tokens, the context window and the maximum output give the vocabulary. A worked budget with stated, hypothetical numbers shows the arithmetic. Studies of position and length show that fitting and using well are different, and that the size of the effect depends on the model. The video closes on the conditions under which documents in a prompt work and the four ways they break, so the engineer can advise the client with reasons.

Hands off to: Models that think before they answer use some of the same window and add to the cost, and the same prompt can return different answers on different runs. The next video builds the cost arithmetic on the budget used here. Later work on client discovery uses the habit of asking what the paperwork contains before promising what a model can do with it.

## Video 2 (Reasoning, Repeatability and Cost)

A sponsor asks whether answers are repeatable, whether a thinking model would be better, and what it will cost. Models that think spend hidden tokens that are billed as output and occupy the window, so they change both the budget and the bill. Outputs also vary between runs, and no setting promises identical answers, so a prompt is judged by repeated runs and an agreement rate. The cost of a task follows from its tokens and the rates, and the worked arithmetic shows thinking adding about thirty-eight percent to one call and repetition multiplying it again. The video ends on the question beneath all three: is a single well-written prompt a sound place to start.

Hands off to: The next video turns from the model to the client: before any prompt is written, the engineer has to find out what is really causing the delay. The cost arithmetic and the repeated-run habit return when answers are scored against verified facts, where every extra run adds to the cost.

## Video 3 (Finding the Real Problem Behind a Vague Request)

On the first day the engineer holds a request with four statements and no facts. Three terms from client work give the team a shared vocabulary. The request is read for what it leaves open, and each gap is written as a question. A documented set of practitioner interviews shows that misunderstood problems are a leading reason AI projects fail, so the request is treated as a starting point. The engineer separates what each stakeholder wants to happen from the method the board has already named, prepares the sponsor interview, and writes the four kinds of question for the insurer, each asking for information and assuming none.

Hands off to: The interview produces raw material. The next video turns answers into a problem statement the evidence supports so far, records what is still unknown, and shows how the same answers become the content of a prompt. The question types are used again in the mentored work that follows.

## Video 4 (From Symptoms to a Testable Hypothesis)

After a first interview the engineer holds notes, opinions and one repeated word. Sorting the notes into observation, something we were told and assumption is the first protection against building on what merely sounds settled. Slow is a symptom, and the Five Whys has documented limits, so causes are branched and each answer is a hypothesis with confirming and refuting evidence. A government team's discovery work in 2026 shows an assumed slow step holding only in part. What remains unknown goes on a list of open questions, a language model helps with preparation and processing while the conversations stay with people, and everything gathered becomes the raw material for a prompt.

Hands off to: The next video gives the three parts of a prompt their names, Goal, Context and Success, and shows how each is filled from discovery answers. Open questions and the confidence of the hypothesis decide how much of the prompt can be written with evidence today.

## Video 5 (Writing a Prompt That Says What Success Is)

The engineer is about to send the sponsor's own question to a model. The model will answer, and will also decide for itself what slow means, who the answer is for and what to do about gaps. GCS names the three decisions to make on purpose: the goal, the context, and what success looks like. Research on underspecified prompts shows how fragile an unstated requirement is. Constraints, sources and permission to say not found narrow what the model may invent. Success criteria steer the model while acceptance criteria let people judge it. A rewritten prompt for the insurer is read against its criteria, a hypothetical answer shows why fluency is no test, and a last scene places the prompt inside a Foundry model call.

Hands off to: The next video asks how to check what the model returns: why a fluent answer can be wrong, and what a set of verified facts is for. The success criteria written here become part of what those checks measure. The hands-on and mentored work that follows runs the prompt on a Foundry model.

## Video 6 (Why a Fluent Answer Can Still Be Wrong)

A model returns a confident summary of a claims process and nothing marks the true parts. The terms hallucination, gold set and atomic fact give the vocabulary. A model writes likely words, so likelihood says nothing about truth for this client. Two documented cases show the cost of output that went unchecked, and the video separates what the sources confirm from the conclusion it draws. Statements are sorted as correct, wrong or made up, and a verified fact the answer never mentions is not found. A gold set of verified facts makes the sorting possible and has limits. A short scene on splitting an answer into facts, and one placing evaluation beside software testing, close the video.

Hands off to: The next video turns the sorting into numbers, precision and recall for facts, then covers pass marks, review before sharing, the cost of repeated evaluation runs and improving a prompt from what the scoring shows. The exercises and the mentored session use the gold set to score real answers.

## Video 7 (Scoring Answers Against Verified Facts)

The sponsor asks whether the answers are good enough. Mostly right has to become numbers, so precision and recall are defined and applied to a worked example of eight statements and ten verified facts, giving seventy-five and sixty percent. A revised prompt raises both numbers, and the scene on iteration explains why one run on ten facts proves little. Pass marks are set by risk, and the documented regulatory position names no number. A person checks an answer against the files before it is shared. Repeated runs have a cost the engineer can compute, and the labels tell the engineer what to change. The module closes on what each kind of reader can now do.

Hands off to: The hands-on exercises and the mentored session put these ideas to work on real answers and a real gold set. Later weeks return to the pass mark when a team agrees a golden set with a domain expert before building, and extend the checking to structured outputs and validation.
