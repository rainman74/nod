# Nod 0.10.8.6 — unofficial build

An unofficial Windows build of Nod 0.10.8.6 with local patches for GPU use,
configurable workspace resources, quiet updates and Telegram group chats.

**This is not an official Nod release.** It is not published, endorsed or
supported by n8n GmbH. Use it at your own risk.

## What is different

- **GPU in the workspace:** the local GPU is available to the Windows workspace.
- **Configurable resources:** workspace memory and CPUs are set in the desktop
  settings. Default 2 GiB / 2 CPUs; 12 GiB / 6 CPUs for local image models. The
  chosen values survive restarts.
- **Quiet updates:** no automatic update checks, downloads or installs, and no
  menu entry to start one. A new version is installed by running the installer.
- **Payment guard:** normal messages are no longer mistaken for card security
  codes when no payment is open.
- **Telegram groups:** allowlisted groups are accepted when the bot is
  addressed; private chats remain owner-only. Group members can be allowed with
  `*` or explicit user IDs. Group members may run workspace shell commands;
  apps, the Vault, payments and settings stay owner-only.
- **Settings UI:** Telegram group IDs, allowed senders and bot names; workspace
  memory and CPUs, with immediate apply and a Default button.
- **Withdraw Telegram messages:** ask Nod to delete its own last message in a
  chat, or name a message. It disappears in Telegram, and the entry in Nod
  history stays.

## Runtime download

- Without the runtime archive next to the installer, Nod fetches it from the
  release of this repository, not from the official one.

## Files in this release

| File                           | Purpose                                               |
| ------------------------------ | ----------------------------------------------------- |
| `nod-Setup-x64.exe`            | the installer                                         |
| `nod-Runtime-win32-x64.tar.gz` | the private computer, 1.3 GB                          |
| `SHA256SUMS`                   | checksums of both files above                         |
| `release-win32-x64.json`       | build and update metadata                             |
| `runtime-win32-x64.json`       | the runtime manifest, also under its fingerprint name |
| `CHANGES.md`                   | the full list of changes                              |
| `doctor-nod.cmd`               | repairs a database that will not start                |
| `LICENSE`, `NOTICE`            | Apache 2.0 and attribution                            |

## Payment codes

- The card-code guard now measures the distance of the code word from the
  start in words instead of characters, so a normal sentence such as
  `Please enter the code: 123` is held back again.

## Telegram in groups

- Nod answers a group message when it names one of the configured bot names,
  or when it is a direct reply to a message of this bot.
- A reply that addresses someone else is left alone, and so is a reply to
  another bot. Messages from bots never wake Nod.

## Changes in 0.10.8.6

- **Open at login** is now checked the way it is written and shows why a change
  failed instead of silently jumping back.
- The tray and macOS menus no longer offer an update check. This build has no
  automatic checks and no way to start one by hand; a new version is installed
  by running the installer.
- The payment-code guard counts words instead of characters again.

## Fixes in 0.10.8.6

- The Telegram owner lookup bound its parameter with a literal backtick instead
  of `$1`, so Telegram actions could fail with
  `operator does not exist: text = unknown`. The query now binds the owner id
  correctly.

See `CHANGES.md` for the full list.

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
info", then "Run anyway", and only after the checksum below matches. An official
Nod release from n8n does not come from this project, so compare the file name,
the version and the checksum with this page before you install.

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
