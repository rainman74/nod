# Changes in this unofficial build

Version 0.10.8.6, based on Nod 0.10.8 (upstream `c3771194`) with the local
patch set on the `release` branch of https://github.com/rainman74/nod.

This is not an official Nod release. n8n GmbH does not publish, endorse or
support it.

## Base

- Nod 0.10.7 with the thirteen upstream changes it brings, among them the
  channel fixes for pairing delivery, answered Telegram approval buttons and
  WhatsApp linking.
- `@whiskeysockets/baileys` moves to 7.0.0 with the upstream patch, so a fresh
  `pnpm install` is required before building.
- The local patches apply unchanged on top of 0.10.7; the only conflict was the
  Telegram settings block on the channels page and was resolved by keeping both
  sides.

## Open at login

- Nod now reads the Windows login item with the same arguments it writes. Before,
  the check compared the stored entry (`--background`) against a read without
  arguments and could not see the entry at all, so a failed change went
  unnoticed.
- A failed change of this setting now shows its reason in the preferences
  instead of being dropped.

## Recovery tool

- Every release ships `doctor-nod.cmd`, which repairs a Nod that cannot start
  after a PostgreSQL crash: a leftover process holding the log, a stale lock file
  or an interrupted recovery.

## Runtime download

- When the runtime archive is missing next to the installer, Nod fetches
  `nod-Runtime-win32-x64.tar.gz` from the release of this repository instead of
  the official one.
- The updater accepts a fourth version part, so the `0.10.x.y` releases and
  their tags are valid.

## Payment codes

- The card-code guard measures how far the code word sits from the start in
  words, not characters. `Please enter the code: 123` is recognised again, and a
  sentence with more than fifteen words before the code word still counts as
  ordinary conversation.

## Telegram group addressing

- A group message reaches Nod only when it names one of the configured bot
  names, or when it is a direct reply to a message of this bot.
- A reply that addresses someone else is ignored: a message that says
  `@owner can you look at this` no longer wakes the bot.
- Replies to another bot are ignored as well.
- Messages a bot sends are ignored, so Nod never answers itself.

## Changes in 0.10.7.3

- The tray and macOS menus no longer offer an update check: this build has no automatic checks and no way to start one by hand. A new version is installed by running the installer.
- The Windows power request test is skipped on this machine because the helper stalls for a minute instead of answering.

## Fixes in 0.10.7.2

- Double-encoded characters are repaired in the card-code check and on the channels page: the Spanish code word and the typographic quotes and dashes show and match correctly again.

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
