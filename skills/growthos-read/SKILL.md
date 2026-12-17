---
name: growthos-read
description: "Read your company's Growth OS work from Claude Code: strategy, board preparation, deliverables, approvals waiting, campaign status, Grade and funding route. Use when the user asks what Growth OS holds about their company."
---

# Reading your Growth OS work

Use the Growth OS connector's tools to answer questions about the user's own company. Every tool only reads.

- Strategy and board preparation: `growthos_read_package`, `growthos_read_board_prep`
- Deliverables: `growthos_list_deliverables`
- Approvals waiting and runs: `growthos_list_approvals`, `growthos_get_run`
- Campaigns, signals and outcomes: `growthos_read_campaign_status`, `growthos_read_cycle_signals`, `growthos_read_outcomes`
- Grade, funding and visibility: `growthos_read_grade`, `growthos_read_funding_route`, `growthos_list_funding_matches`, `growthos_read_visibility`

Answer from what the tools return. If a tool returns nothing, say so and do not fill the gap. Approvals are given by a named person in Growth OS, never from Claude.
