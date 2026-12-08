# Changes in this unofficial build

Version 0.10.9.1, based on Nod 0.10.9 (upstream `3f8fcd76`) with the local
patch set on the `release` branch of https://github.com/rainman74/nod.

This is not an official Nod release. n8n GmbH does not publish, endorse or
support it.

## Base

- Nod 0.10.9, 38 commits after 0.10.8: memory evidence is no longer re-sent in a
  resumed conversation, a task hand-off stays in its task, the Artifacts library
  keeps versions and exports, a running task follows the owner's language, and
  the Bifrost prices are read the way Bifrost reports them.
- The local patch set rebased without a single conflict; the five files both
  sides touched (`thread.ts`, `runtime/tools.ts`, `composition.ts`,
  `shared/contracts.ts`, `ports/agent.ts`) were changed in different places.
- The local patch set applies on top. The rebase from 0.10.7 had one conflict in
  the Telegram settings on the channels page and one in
  `src/providers/chat-sdk/index.ts`, where upstream added a sender allowlist that
  the local patch had removed; both were resolved by keeping both sides.

## Changes in 0.10.9.1

### Workspace and desktop

- The Windows workspace can use the local GPU: WSL device passthrough,
  `/usr/lib/wsl` mounted read-only and `LD_LIBRARY_PATH` set.
- Memory and CPUs are configurable from 2 to 12 GiB and 1 to 16 CPUs, with the
  upstream default of 2 GiB and 2 CPUs. For local image models, 12 GiB and 6 CPUs
  are usable; the workspace restarts with the new values and keeps them across
  restarts. “Default” resets the fields and applies nothing until “Apply”.
- **Open at login** is read with the same arguments it is written with. Before,
  the check compared the stored Windows entry (`--background`) with a read
  without arguments, could not see the entry and missed a failed change. A failed
  change now reports its reason in the preferences instead of being dropped.

### Updates

- Automatic update checks, background downloads and installs on quit or idle are
  disabled.
- The tray and macOS menus no longer offer an update check; a new version is
  installed by running the installer.

### Runtime download

- When the runtime archive is missing next to the installer, Nod fetches
  `nod-Runtime-win32-x64.tar.gz` from the release of this repository instead of
  the official one.
- The updater accepts a fourth version part, so the `0.10.x.y` releases and their
  tags are valid.

### Telegram in groups

- Allowlisted group chats are accepted. A group message reaches Nod only when it
  names one of the configured bot names or when it replies directly to a message
  of this bot.
- A reply that addresses someone else is ignored, so `@owner can you look at
this` no longer wakes the bot. Replies to another bot are ignored as well, and
  messages from bots never reach Nod.
- Private chats remain owner-only. Pairing and reactions remain owner-only too.
- Group senders are configured in the channel settings: `*` allows every member
  of the allowed groups, or list explicit Telegram user IDs separated by commas.
- Group messages carry the sender and the source chat in the text, for example
  `[Name, owner, id 123456789, chat group, group id -100…]`, so members and
  groups stay apart. Typed label copies are removed first.
- Group members may run workspace shell commands. Apps, the Vault, payments,
  browser work and settings changes stay owner-only.
- The owner can withdraw Nod's own Telegram messages: ask Nod to delete its last
  message in the chat or to name a message. The message disappears in Telegram;
  the entry in Nod's own history stays.
- A wrong parameter binding in the trust check made Telegram actions fail with
  `operator does not exist: text = unknown`; the owner lookup now binds the id.

### Payment codes

- The guard measures how far the code word sits from the start in words, not
  characters. `Please enter the code: 123` is held back again, while a sentence
  with more than fifteen words before the code word counts as ordinary
  conversation.
- Without an open payment, messages are no longer held back as possible card
  security codes. With an open payment, only short messages whose code word
  appears near the start are treated as a code reply.
- Card codes are entered in the Nod app, never in chat, and never sent to a model
  or a website.

### Recovery tool

- Every release ships `doctor-nod.cmd`, which repairs a Nod that cannot start
  after a PostgreSQL crash: a leftover process holding the log, a stale lock file
  or an interrupted recovery. It never deletes data.

## Settings

- Telegram setup: allowed group IDs, allowed group senders (`*` or IDs) and bot
  names for mentions (comma-separated, with or without `@`). Bot names are stored
  in lower case, so entries that differ only in case are merged.
- Both Telegram settings apply to groups only.
- Workspace resources: memory and CPUs, with validation and immediate apply.
- Settings save reliably and keep their values after a restart.

## Source

The modified source is on the `release` branch:
https://github.com/rainman74/nod/tree/release

License and attribution: see LICENSE and NOTICE in this folder.
