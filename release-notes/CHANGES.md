# Changes in this unofficial build

Version 0.10.6.2, based on Nod 0.10.6 (upstream `81b9a1e0`) with the local
patch set on the `release` branch of https://github.com/rainman74/nod.

This is not an official Nod release. n8n GmbH does not publish, endorse or
support it.

## Desktop and workspace

- The Windows workspace can use the local GPU (WSL device passthrough,
  `/usr/lib/wsl` mounted read-only, `LD_LIBRARY_PATH` set).
- Workspace memory and CPUs are configurable in the desktop settings
  (2–12 GiB, 1–16 CPUs). The default matches upstream: 2 GiB and 2 CPUs.
  For local image models, set 12 GiB and 6 CPUs and apply; the workspace
  restarts with the new values.
- The settings keep the chosen values across restarts.
- The “Default” button resets the two fields to the defaults. Nothing is
  applied until “Apply” is pressed.

## Updates

- Automatic update checks, background downloads and installs on quit or idle
  are disabled.
- The manual “Check for Updates…” action still works.

## Payments and verification

- Without an open payment, messages are no longer held back as possible card
  security codes.
- With an open payment, only short messages whose code word appears near the
  start are treated as a code reply; ordinary conversation is left alone.
- Payments are still approved in the Nod app, and card codes are never sent to
  a model or a website.

## Telegram

- Allowlisted group chats are accepted. Group messages must address the bot:
  by one of the configured bot names or by replying to a bot message.
- Private chats remain owner-only.
- Group senders are configured in the channel settings: `*` allows every member
  of the allowed groups, or list explicit Telegram user IDs separated by commas.
- Group messages carry the sender and the source chat in the text, for example
  `[Name, owner, id 123456789, chat group, group id -1001398841380]`, so the
  assistant can tell members and groups apart. Typed label copies are removed
  first.
- Group members may run workspace shell commands. Apps, the Vault, payments,
  browser work and settings changes stay owner-only.
- Pairing and reactions remain owner-only.
- The owner can withdraw Nod's own Telegram messages: ask Nod to delete its last
  message in the chat, or name a message. The message disappears in Telegram; the
  entry in Nod's own history stays.
- A wrong parameter binding in the trust check made Telegram actions fail with a
  database error; the owner lookup now uses a bound parameter.

## Settings

- Telegram setup: allowed group IDs, allowed group senders (`*` or IDs) and bot
  names for mentions (comma-separated, with or without `@`). Bot names are stored
  in lower case, so duplicates that differ only in case are merged.
- Both Telegram settings apply to groups only.
- Workspace resources: memory and CPUs, with validation and immediate apply.
- Settings save reliably and keep their values after a restart.

## Source

The modified source is on the `release` branch:
https://github.com/rainman74/nod/tree/release

License and attribution: see LICENSE and NOTICE in this folder.
