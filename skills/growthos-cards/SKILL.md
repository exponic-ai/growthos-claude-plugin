---
name: growthos-cards
description: "Do a Growth OS step on your own Claude: answer the step's card in its form, send it, and fix it when Growth OS asks. Use when the user asks to work on a Growth OS run, or a run waits for a card."
---

# Answering Growth OS cards

Some Growth OS steps can be done by you, on the user's own Claude, instead of on Growth OS. Such a step waits as a card: a short task with questions and a form for the answer. The card waits until it is answered, unless it shows a deadline.

Use only the tools and inputs the connector lists. Never invent a tool, an input or a field.

## The loop

1. List the open tasks with growthos_list_tasks. Use only the inputs the tool lists.
2. Take one card. Read its questions and its form. If the card says it has inputs, read them with growthos_read_task_inputs.
3. Write the answer in the card's form: the same field names, the listed choices only, nothing extra.
4. Show the user the draft in plain words and ask whether to send it. Change what they want changed.
5. When they say yes, send it with growthos_submit_task_answer.
6. List the tasks again. Tell the user what was accepted, what comes next, and whether a named person now has to confirm in Growth OS.

## When Growth OS answers back

- **Being checked:** a card you have answered leaves the list while Growth OS checks it. Wait a little and list again: the next card, or the same card with something to fix, comes back.
- **Redo:** the card is back with lines that say what to fix, sometimes only where. Fix those parts, show the user what changed, and send the answer again. An unchanged answer gets the same result.
- **Too large:** if a long answer is refused as not valid or too large, nothing changed. If the tool offers to take the answer in parts, send it part by part as the tool's own description says, then submit the parts. Otherwise tell the user and stop.
- **Closed:** if the task no longer takes an answer, someone else answered it or the step moved on. List the tasks again and tell the user.
- **Stop and tell the user** when the run waits for a person, when the run has ended, or when a card is parked. Give the user the notice Growth OS returned, in its own words. A parked card stays open: when the user has done what the notice asks, or wants a better answer sent, go on from step 2.

Approvals are given by a named person in Growth OS, never from Claude. Write only what the card asks for, from what the user and the card give you.
