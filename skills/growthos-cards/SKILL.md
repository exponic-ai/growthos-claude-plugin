---
name: growthos-cards
description: "Do a Growth OS step on your own Claude: answer the step's card in its form, send it, and fix it when Growth OS asks. Use when the user asks to work on a Growth OS run, or a run waits for a card."
---

# Answering Growth OS cards

Some Growth OS steps can be done by you, on the user's own Claude, instead of on Growth OS. Such a step waits as a card: a short task with questions and a form for the answer. The card waits with no time limit.

Use only the tools and inputs the connector lists. Never invent a tool, an input or a field.

## The loop

1. List the open tasks with `growthos_list_tasks`. Use only the inputs the tool lists.
2. Take one card. Read its questions and its form. If the card says it has inputs, read them with `growthos_read_task_inputs`.
3. Write the answer in the card's form: the same field names, the listed choices only, nothing extra.
4. Send it with `growthos_submit_task_answer`.
5. List the tasks again.

## Reading cards

Some cards ask you to read one of the user's documents whole and write notes on it. The card names the document, its content hash, which part to read and how many notes it wants.

- **Read all of it.** Read the named part from beginning to end. If the card says you may use a local copy, use the user's local file only when its SHA-256 equals the card's content hash; otherwise read the copy the inputs tool serves, from the first offset until there is no next offset.
- **Write the notes the card asks for.** Connected notes, each with what it is about, where in the document it is found and the note itself. Keep names, numbers with what they measure, dates, and the row and column labels of a table. Cover every tenth of the part. Copy every number exactly as the document writes it; never compute, round or add one.
- **Send one note per part** as the card's limits say, then submit the parts once.
- **Redo:** if the card comes back naming a number that is not in the document or a tenth with no note, fix exactly those and send again.

## When Growth OS answers back

- **Redo:** after you send, list the tasks again. If the card is back with lines that say what to fix, fix those parts and send again. If it still shows as answered, wait a little and list again.
- **Too large:** if the answer is refused as too large, nothing changed. If the tool offers to take the answer in parts, send it part by part as the tool's own description says, then submit the parts. Otherwise tell the user and stop.
- **Stop and tell the user** when the run waits for a person, when the run has ended, or when a card is parked. Give the user the notice Growth OS returned, in its own words.

Approvals are given by a named person in Growth OS, never from Claude. Write only what the card asks for, from what the user and the card give you.
