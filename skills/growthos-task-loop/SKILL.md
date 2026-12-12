---
name: growthos-task-loop
description: "Work with Growth OS from Claude Code: follow a step's run, answer any tasks it hands to Claude in the given output form, and read the result. Use when the user asks to run or continue a Growth OS workstream."
---

# Working the Growth OS task loop

Use this when the user wants to move a Growth OS workstream forward from Claude Code. A step runs inside Growth OS. When it hands a task to Claude, Claude answers it here. The user signs in to Growth OS once, when the connector first asks; it only shows the tools the user has allowed.

## The loop

1. **Start a step.** Call `growthos_start_step` for the workstream the user names. A start returns a run id. If the start is refused (for example, starting from Claude is not open for this company yet, or it needs an approval), tell the user the reason in plain words and stop.
2. **Check the run.** For a run id, call `growthos_get_run` until it reports done or failed. If it waits for an approval, tell the user an owner or admin approves it in their own Growth OS account. Each call returns quickly, so poll rather than wait.
3. **List the tasks.** Call `growthos_list_tasks`. Each task says what is asked and in which output form the answer must come back. If the run lists no tasks, go to step 6.
4. **Answer in the given form.** Write the answer exactly in the output form the task states. Use only what the task and the user's own company information support. If something is missing, say so and ask the user rather than invent it.
5. **Submit.** Call `growthos_submit_task_answer` with the task and the answer. If it is not accepted, read the reason, fix the answer and submit again.
6. **Read the result.** When no tasks are left, call `growthos_get_run` and tell the user in plain words what was produced and what comes next.
7. **Repeat** until the step is finished, then ask the user whether to start the next one.

## Approvals

Anything that sends, spends or publishes needs the user's approval. Never treat it as given. Tell the user an approval is open and that they approve it themselves, in their own Growth OS account.

## Keep to

- One step at a time; report progress after each submit.
- No guessing of company facts; ask.
- Do not try to reconstruct how Growth OS works inside. Work with the tasks and results it gives you.
