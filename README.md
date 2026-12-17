# Growth OS for Claude Code

This plugin connects Claude Code to Growth OS by Exponic. It adds the Growth OS connector and a short skill for reading your company's Growth OS work: strategy, board preparation, deliverables, approvals waiting, campaign status, Grade and funding route. Every tool the skill uses only reads.

## Install

```
/plugin marketplace add exponic-ai/growthos-claude-plugin
/plugin install exponic-growth-os@exponic
```

Or add only the connector:

```
claude mcp add --transport http growthos https://agent.exponic.ai/mcp
```

## Sign in

Run `/mcp` in Claude Code, pick `growthos`, and sign in with your Exponic account. You see only the tools you have allowed in your Exponic settings.

## Cost and payment

Reading costs nothing extra. Payment for Growth OS itself is handled on exponic.ai. Approvals are given by a named person on exponic.ai, never from Claude.

## Privacy

https://exponic.ai/legal/privacy

## Licence

MIT, see LICENSE.
