# Video script: Segment 4

Week 1, Video 4 (first draft, not approved): separating seen, told and assumed, the Five Whys and its limits, writing a falsifiable hypothesis, and deciding what goes into a prompt.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken.

Pronunciation map (applied to the spoken text only):
- COO -> C O O
- AI -> A I
- timestamp -> time stamp
- timestamps -> time stamps

---

## Segment 4: From Symptom to Testable Hypothesis
*Source: `Segment4_video.html`*

### Scene 1

Every client conversation starts with something that went wrong. Before fixing anything, we separate the part of what we hear that is a sign from the part that is an explanation. A symptom is what can be observed and recorded, such as a delay or an error. A suspected cause is an explanation of why it happens. One symptom usually has several, and each is a claim that needs evidence before we build on it. The root cause is the cause that, when removed, removes the symptom. Removing a sign leaves its cause in place, so the problem returns. As a Forward Deployed Engineer, we are responsible for knowing which of the two a statement describes. So a symptom is observed, a suspected cause is a claim, and the root cause is the one whose removal clears the symptom. How do we grade the statements in a case?

### Scene 2

A suspected cause is a claim, and claims come in grades of evidence. Before tracing any cause, we sort what we have been given by where each statement comes from. An observation is something we saw or measured ourselves, or something a record shows. A report is something we were told, another person's observation passed along. An assumption is something taken as true without evidence so far. Take an internal service that answers slowly. A monitoring chart showing slow responses after noon is an observation. A colleague saying users complained on Monday is a report. The belief that the database must be the slow part is an assumption. We keep them apart because what we were told is someone else's observation, and we cannot check how it was made. A suspected cause stays an assumption until evidence supports it. With the statements sorted, how do we move toward causes?

### Scene 3

To move from a symptom toward causes, we use one long standing habit, which is to keep asking why. It comes from manufacturing problem solving, where it helped teams look past the first answer. That habit is called the Five Whys. We ask why of the symptom, then why of each answer in turn. Five is a common starting point and never a required count, so a chain can be shorter or longer. Take a familiar fault, invented for teaching. A nightly report arrived late, so we ask why. The export started late, because the server was busy, because a backup was set for the same hour. Each answer is a hypothesis to test against evidence. We stop when the next why leaves the team's control or has no evidence behind it, because past that point an answer is a guess. One chain gives one path to a cause. What can a single chain miss?

### Scene 4

A chain feels tidy because each answer leads to the next. That tidiness is the risk, so before we trust where a path ends, we ask what it leaves out. In a twenty seventeen paper called The problem with five whys, Card argued, in healthcare root cause analysis, that the Five Whys so grossly oversimplifies problem exploration that it should not be used at all. It is one critic's view, from healthcare, and we take from it a warning about relying on one chain. Return to the late report. One person asks why the export started late and reaches the backup clash. Another asks why the report took so long to build and reaches a query that reads the whole table. Both are plausible. Different starting questions open different chains, so the first cause found is only a candidate. We keep several candidates open and rank them by evidence. How do we turn a candidate into something testable?

### Scene 5

Several candidates sit open, and argument alone cannot choose between them. We need records to decide, so we write a hypothesis that could turn out to be wrong. A hypothesis takes the form we think X, because Y. It names comparable records, meaning the same kind of case, the same period and the same measure. Without comparable records, a difference means nothing. For the slow service we might write, we think the slow responses come from the nightly backup, because they begin near midnight. Findings that support it would be slow responses only on nights the backup runs. Findings that weaken it would be equal slowness when the backup is skipped. We also name who can pull the records, and a second cause they could show, such as a batch import. A claim nothing could contradict gives no direction. Where do we apply this form first?

### Scene 6

Now we apply the form to a case. A general insurer of middle size has a chief operating officer, the COO, who says claims are too slow. Complaints are rising, and the regulator has started asking questions. We have no figures from the client, so everything we write next is illustrative. Choosing one branch of the problem is a judgement, and the other branches stay open. Ours is claims waiting for missing documents. We think claims are slow because they wait for missing documents before assessment. The comparable records are claims of one type, opened in one quarter, with dates for opened, documents complete and assessed. All of this is conditional. If the records showed most of the time falling before the documents are complete, the hypothesis would gain support. If claims waited as long after that point, it would weaken. We hold a hypothesis, its supporting and weakening findings, and no result. A process note may say these steps take a set time. Does a note like that describe what really happens?

### Scene 7

The hypothesis relies on dates in records, which raises the question of where the truth about timing lives. Many clients hand us a written process and assume it describes the work. A written rule records intent, which is what the organisation means to happen. A timestamp records what did happen. The two can differ, because people skip steps, queues build up and exceptions pile on. Suppose an illustrative process note says assessment starts within two days of the documents being complete. That is the planned timeline. The observed timeline would come from the date each claim was marked complete and the date assessment began, and we have not seen those dates. So we ask for the records and never take the note as a measurement. The note still tells us which dates to look for. Even so, we stay unsure for some time. What do we do while we are unsure?

### Scene 8

Being unsure is normal at this point in an engagement. What matters is that we record it plainly, because that record is what we bring to the next client meeting. We keep three lists apart. Observations are what we have seen. Hypotheses are what we suspect, each with a confidence level. Missing evidence is what we still need, with the name of who can verify it. A statement moves between lists only when evidence moves it, because mixing them is how an assumption hardens into a fact. A post of eleventh December, twenty twenty six, on the digital blog of the United Kingdom Ministry of Housing, Communities and Local Government, reported that an assumed bottleneck varied by setting. It is a single blog post. For the insurer, nothing is observed first hand yet. Slow claims and rising complaints are reports from the client. The documents hypothesis sits at low confidence, and the missing evidence is the dates, with an owner the COO can name. Three lists, a confidence level and a verifier are what we carry forward. Some of that belongs in a prompt and some does not. What from all of this goes into a prompt?

### Scene 9

A prompt is what we hand to a model, and the model treats what we put in it as its starting point. Discovery is the work of finding out what that starting point should say, before the prompt is written. The reason to be careful is that the model reads context as given. An assumption placed in as context turns into an instruction, and a suspected cause then steers the answer as if it were established. Sort the statements about the insurer. The client reports that claims are slow, that complaints are rising and that the regulator is asking questions. Those go in, labelled as reported by the client. The documents hypothesis stays out, and so does the open question about the dates. As a Forward Deployed Engineer, the decision we can now make is what enters a prompt as established context and what stays out as assumption or open question. Only what is established is handed on.

---
