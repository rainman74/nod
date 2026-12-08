# Nod 0.10.9.1 — unofficial build

An unofficial Windows build of Nod 0.10.9 with local patches for GPU use,
configurable workspace resources, quiet updates and Telegram group chats.

**This is not an official Nod release.** It is not published, endorsed or
supported by n8n GmbH. Use it at your own risk.

## What is different

- **GPU in the workspace:** the local GPU is available to the Windows workspace.
- **Configurable resources:** workspace memory and CPUs are set in the desktop
  settings.
- **Quiet updates:** no automatic checks, downloads or installs, and no menu
  entry to start one.
- **Telegram groups:** allowlisted groups are accepted when the bot is
  addressed; private chats remain owner-only.
- **Payment guard:** normal messages are no longer mistaken for card security
  codes.
- **Own runtime source:** a missing runtime archive is downloaded from this
  release.
- **Recovery tool:** `doctor-nod.cmd` repairs a database that will not start.

## Changes in 0.10.9.1

### Base

This build is based on upstream Nod 0.10.9, 38 commits after 0.10.8. It brings
fewer repeated memory lines in long conversations, task hand-offs that stay in
their task, the Artifacts library with versions and export, and the language a
running task follows.

### Workspace and desktop

- The Windows workspace can use the local GPU (WSL device passthrough,
  `/usr/lib/wsl` mounted read-only, `LD_LIBRARY_PATH` set).
- Memory and CPUs are configurable from 2 to 12 GiB and 1 to 16 CPUs. The
  default is 2 GiB and 2 CPUs; 12 GiB and 6 CPUs suit local image models. The
  values survive restarts, and “Default” resets the fields without applying
  anything until “Apply” is pressed.
- **Open at login** is now checked with the same arguments it is written with.
  Before, the check compared the stored entry (`--background`) against a read
  without arguments and could not see the entry, so a failed change went
  unnoticed. A failed change now shows its reason in the preferences instead of
  silently jumping back.

### Updates

- Automatic update checks, background downloads and installs on quit or idle are
  disabled, and the tray and macOS menus no longer offer an update check. A new
  version is installed by running the installer.

### Runtime download

- When the runtime archive is missing next to the installer, Nod fetches
  `nod-Runtime-win32-x64.tar.gz` from the release of this repository, not from
  the official one.
- The updater accepts a fourth version part, so the `0.10.x.y` releases and
  their tags are valid.

### Telegram in groups

- Nod answers a group message when it names one of the configured bot names, or
  when it is a direct reply to a message of this bot.
- A reply that addresses someone else is left alone, and so is a reply to
  another bot. Messages from bots never wake Nod.
- Allowed senders are configured with `*` for every member of the allowed groups
  or with explicit user IDs.
- Group messages carry the sender and the source chat, for example
  `[Name, owner, id 123456789, chat group, group id -100…]`.
- Group members may run workspace shell commands. Apps, the Vault, payments,
  browser work and settings stay owner-only, and so do pairing and reactions.
- Nod can withdraw its own Telegram messages: ask it to delete its last message
  in a chat or to name one. The message disappears in Telegram; the entry in Nod
  history stays.
- A wrong parameter binding in the trust check made Telegram actions fail with a
  database error; the owner lookup now binds the id correctly.

### Payment codes

- The guard measures how far the code word sits from the start in words, not
  characters, so `Please enter the code: 123` is held back again while a
  sentence with more than fifteen words before the code word counts as ordinary
  conversation.
- Without an open payment, messages are no longer held back at all. With one
  open, only short messages whose code word appears near the start are treated
  as a code reply.
- Card codes are still entered in the Nod app, never in chat, and never sent to
  a model or a website.

### Recovery tool

- Every release ships `doctor-nod.cmd`, which repairs a Nod that cannot start
  after a PostgreSQL crash: a leftover process holding the log, a stale lock
  file or an interrupted recovery.

See `CHANGES.md` for the full list.

## Files in this release

| File                           | Purpose                                |
| ------------------------------ | -------------------------------------- |
| `nod-Setup-x64.exe`            | the installer                          |
| `nod-Runtime-win32-x64.tar.gz` | the private computer, 1.3 GB           |
| `SHA256SUMS`                   | checksums of both files above          |
| `release-win32-x64.json`       | build and update metadata              |
| `runtime-win32-x64.json`       | the runtime manifest                   |
| `CHANGES.md`                   | the full list of changes               |
| `doctor-nod.cmd`               | repairs a database that will not start |
| `LICENSE`, `NOTICE`            | Apache 2.0 and attribution             |

## Requirements

- Windows 11 x64 with WSL 2.
- Enough free disk space for the app and its runtime.

## Install

1. Download `nod-Setup-x64.exe` and `nod-Runtime-win32-x64.tar.gz` from the same
   release.
2. Run the installer and choose the folder you want to use.
3. Start Nod. On first launch it sets up its private computer.

The installer uses `nod-Runtime-win32-x64.tar.gz` when it sits next to the
installer. If the file is not there, Nod downloads it from this release.

Windows may show "Windows protected your PC" because this unofficial build is not
code-signed; that is expected and does not mean the file is damaged. Choose "More
info", then "Run anyway", and only after the checksum below matches.

## Configure

- **Telegram:** open Channels → Telegram. After pairing, enter the allowed group
  IDs, the allowed senders (`*` for all members, or comma-separated user IDs)
  and the bot names for mentions (for example `@your_bot, yourbot`).
- **Workspace:** open Settings → Preferences → Workspace resources. Set memory
  (2–12 GiB) and CPUs (1–16), then Apply. Default resets the fields to 2 GiB and
  2 CPUs.

## If Nod does not start after a crash

`doctor-nod.cmd` is in this release. If Nod reports `NOD_DATABASE_START_FAILED`,
close Nod and run it:

```
doctor-nod.cmd --check     only look
doctor-nod.cmd             repair
doctor-nod.cmd --start     repair and start Nod
```

It clears a leftover PostgreSQL process, sets a stale lock file aside and lets
PostgreSQL finish its recovery. It never deletes your data.

## Verify the download

`SHA256SUMS` lists the installer and the runtime archive. Check both before
installing:

```powershell
Get-FileHash .\nod-Setup-x64.exe -Algorithm SHA256
Get-FileHash .\nod-Runtime-win32-x64.tar.gz -Algorithm SHA256
```

Compare each hash with the matching line in `SHA256SUMS`. If a hash differs, do
not run the file and download it again.

## License and attribution

Nod is licensed under the Apache License 2.0. This build includes the original
`LICENSE` and `NOTICE` plus a note about the modifications and the third-party
attributions that ship with Nod.

Modified source: https://github.com/rainman74/nod/tree/release

## No warranty

The build is provided as-is, without warranty or support. See the Apache
License 2.0 for the terms.
