# XGC BO7 Zombies Tracker

A free, mobile-friendly manual tracker from Xieon’s Gaming Corner for Black Ops 7 Zombies and Endgame, with an integrated overview dashboard.

[![XGC Discord](https://img.shields.io/badge/XGC_DISCORD-JOIN_THE_COMMUNITY-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/Xieon)

[Open the tracker](https://xieons-gaming-corner.github.io/bo7_tracker/) · [Browse the wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki) · [Join Discord](https://discord.gg/Xieon)

No account, installation, or application download is required.

## Current Version

**Version 3.1, build 20** is the current live build.

Build 20 adds Personal Mastery: tick which tracked categories count toward your own personal percentage (all eight tracked categories on by default, including Infestation Grind; untick Augment Research if you do not want augments affecting your personal %). Personal Mastery is separate from XGC Zombie Mastery, whose totals are unchanged, and the selection is saved on your device and included in JSON exports. Build 19 fixes Infestation autosave persistence (restore now runs after the Infestation registry loads, and autosave/cloud snapshots include all nine categories) and corrects the Discord cloud export wording to nine categories. Build 18 added the Infestation Grind tracker (40 weapons × 4 tiers, eligibility enforced) and two overall percentages (without Infestation — the Zombie Mastery basis — and with Infestation). Build 17 adds localStorage autosave (progress survives reloading), a single consistent save story (autosave on device, Export JSON backup, optional Discord cloud save), backwards-compatible save notes, a Discord OAuth disclaimer, tracker navigation at the top with the dashboard and cloud panel collapsed behind disclosures, search for the checklist, Dark Ops, and Augment Research, Augment category subheadings with show-remaining and reset, precise reset labels with in-page confirmations, and larger touch targets.

Earlier builds: Build 16 added the integrated overview dashboard and XGC Zombie Master Achievement Progress. Build 15 added Zombies Camos and combined JSON backups.

## 🧟 What's new in Version 3.1, Build 20

- **Personal Mastery** — tick which tracked categories count toward your own personal percentage; it adjusts in real time, separate from XGC Zombie Mastery.
- **Infestation Grind tracker** — 40 weapons × 4 tiers (160 entries), search and show-unfinished, eligibility enforced: 30 Doomsteel weapons plus Doomsteel on that weapon. Dropping below re-locks entries but keeps checkmarks flagged.
- **Two overall percentages** — Overall (without Infestation), the basis for XGC's Zombie Mastery, and Overall (with Infestation). *Infestation is not counted in the totals for XGC's Zombie Mastery.*
- **Autosave** — progress autosaves on your device and survives reloading; Export JSON or Discord cloud save for a backup that survives clearing browser data or switching devices.
- **Backwards-compatible saves** — saves from previous builds still load and update to the latest save-file version on next save.
- **Discord cloud save** covers all nine categories; sign-in only verifies identity for one XGC-hosted save per user. Official bot DUID: `1582512025462902818`.

Releases: https://github.com/Xieons-Gaming-Corner/bo7_tracker/releases

## Integrated Overview Dashboard

The dashboard is available from a disclosure near the top of the page and summarizes your existing checklist data. Each required category shows completed/total entries, remaining requirements, a percentage-based progress bar, and achieved/in-progress status.

The dashboard shows two overall percentages:

- **Overall (without Infestation)** — required completed entries divided by required entries (475 total). This is the Zombie Mastery basis.
- **Overall (with Infestation)** — the same entries plus effective Infestation Grind entries, divided by 635 total (475 + 160 Infestation entries: 40 weapons × 4 camo tiers). Ineligible Infestation checkmarks are retained but do not count as effective entries.

Neither percentage is an unweighted average of category percentages. Every required entry contributes, including each active Dark Ops card. Filters do not change the overall totals. Infestation is not counted in the totals for XGC's Zombie Mastery.

The dashboard updates when checkboxes change, trackers reset, or saves import. It is derived from existing progress and needs no separate dashboard save.

### Personal Mastery

Personal Mastery is your own percentage, separate from XGC Zombie Mastery. Tick or untick any of the eight tracked categories (Relic Belt, All Relics, Operator Skins, Toys, Dark Ops, Zombies Camos, Augment Research, Infestation Grind) and the Personal Mastery percentage adjusts in real time: completed entries in the selected categories divided by total entries in the selected categories. All eight are selected by default, so a fresh Personal Mastery matches Overall (with Infestation) until you opt categories out — for example, unticking Augment Research removes its 288 milestones from your personal denominator. Selecting no categories shows a prompt instead of a percentage. PaP 4 is reference-only and cannot be selected. Your selection is saved on your device and included in JSON exports; older saves without a selection still load and keep your current selection. XGC Zombie Mastery totals do not change: Infestation is not counted in the totals for XGC's Zombie Mastery, and Augment Research remains part of the XGC basis.

### XGC Zombie Master Achievement Progress

Zombie Master is a custom XGC goal for completing everything required across the tracker, not an official in-game achievement.

Required:
- Every Wrestling Belt weapon requirement.
- Every relic, including Mister Peeks.
- Every tracked operator skin and operator unlock.
- Every Super Easter Egg toy.
- Every active Dark Ops challenge and the separately checked mastery reward.
- Every tracked map camo, with both linked universal-camo requirements satisfied.

Excluded:
- The expired beta Dark Ops calling card.
- Special PaP 4 ability notes and weapon-hide preferences.
- Infestation Grind progress. Infestation is not counted in the totals for XGC's Zombie Mastery.

Linked universal rewards and milestone summaries reuse work already counted in the total; they do not add duplicate entries. Reaching Dark Ops mastery, Best Friends, or another individual milestone does not complete Zombie Master.

### Linked Rewards and Milestones

| Milestone | Dashboard breakdown |
|---|---|
| PaP 4 universal camo | Map camos completed and remaining toward all 33 requirements. |
| Best Friends universal camo | Required relics completed and remaining. Mister Peeks is excluded for this reward only, not for Zombie Master. |
| Dark Ops mastery | Progress toward the 15-challenge milestone and the status of the separately checked mastery reward. The tracker does not verify which challenges qualify in-game. |
| Memento Mori skins | Collected/total skins, missing operators, and remaining operator-specific boss-rush completions. |

### Optional XGC Discord Role

Optional: If you manage to prove you’re a zombie-slaying god in the eyes of XGC by completing EVERYTHING we track (with the exception of the beta Dark Ops card), you will get a custom role, if you want it, in the XGC Discord—provided you can prove via video proof that you indeed have all of the requirements. Alternatively, you can arrange to have Xieon join your game and show him you have everything.

Checklist completion does not automatically award the role.

[Join the XGC Discord](https://discord.gg/Xieon)

## Available Trackers

| Tracker | Features |
|---|---|
| Wrestling Belt | Independent checklist for 18 weapon requirements, with locations and instructions. |
| All Relics | Map filters, equipped effects, portal prerequisites, trial restrictions, preparation, strategies, and references. Also supplies relic progress for Best Friends eligibility. |
| Operator Skins | Earnable Zombies and Endgame operator skins and unlocks, with operator and category filters. |
| Super Easter Egg Toys | Six-map toy checklist with preparation, quest guidance, and pickup/exfil reminders. |
| Zombies Dark Ops | Calling-card checklist, map/mode filters, remaining-only view, separate manual mastery entry, artwork, and optional expired beta entry. |
| Special PaP 4 Abilities | Reference only — not tracked. Owner-supplied Cursed Mode weapon testing notes, with hide-weapon controls and Show all weapons. Preferences do not count toward Zombie Master. |
| Infestation Grind | 40 weapons × Golden/Bloodstone/Doomsteel/Infestation camos, with the 30-Doomsteel Infestation unlock gate. Shown in Overall (with Infestation) only. |
| Augment Research | Research milestone dropdowns (32 items × 9 levels) with category subheadings, search, show-remaining, and reset. |
| Zombies Camos | 33 map-camo checkboxes, map and remaining-only filters, and linked PaP 4 and Best Friends universal rewards. |

## How to Use

1. Open the tracker. Progress autosaves on your device and is restored when you return.
2. Select a tracker tab, or expand the dashboard to review overall progress.
3. Read the requirements and any available guide.
4. Complete the requirement in-game, then check off the entry.
5. Use search and filters to focus on what remains.
6. Export JSON or use Discord cloud save for a backup that survives clearing browser data or switching devices.

The tracker is manual. It does not connect to your game, detect unlocks, verify qualifying kills, or inspect your loadout. Opening a guide or viewing artwork does not complete an entry.

## Save and Restore All Progress

### Export

Export All Progress downloads one JSON file containing all seven tabs, including completed entries hidden by filters and the Special PaP 4 hidden-weapon list. You do not need to export each tab separately. Dashboard totals are calculated from these entries rather than stored separately.

Export again after making changes. An older download does not update automatically.

### Import

Use Import All Progress from any tab and select your JSON file.

- Combined saves restore every tracker included in the file.
- Older single-tab saves still work and restore only their matching tracker, regardless of which tab is open.
- Trackers absent from a save remain unchanged.
- Saved progress replaces the included trackers’ current entries; it is not merged with current checkmarks.
- The app validates the file before applying changes and asks for confirmation before replacing progress.
- Unsupported formats, duplicate or unrecognized entries, invalid JSON, and files over 1 MB are rejected.
- Imports are processed on your device, not uploaded.

To combine old individual backups, import them one at a time, then select Export All Progress to create one complete save.

### Autosave, Cloud Save, and Backup Responsibility

Progress autosaves on this device (browser localStorage) and survives reloading. Clearing browser data, using a private/incognito window, or switching devices will not carry autosave with you — Export JSON or use Discord cloud save for a backup that survives those.

Saves from previous builds are backwards compatible: loading an older-version save will automatically update it to the latest save-file version the next time you save.

Discord sign-in is used only to verify your identity so XGC can store one cloud save file per user. This tracker cannot post, message, or act as you on Discord, and it never sees your Discord password.

The official Discord user ID (DUID) of the XGC bot involved with the BO7 tracker cloud saves is `1582512025462902818`. If a sign-in prompt shows a different application, do not authorize it.

![Discord authorization screen for XGC's Black Ops 7 Bot, showing it can access your username, avatar, and banner, and cannot read your messages or send messages as you](assets/discordoauth.png)

You are responsible for storing and backing up your exported JSON files. The site cannot recover lost files.

## Zombies Camos

The map checklist contains:

- 18 Pack-a-Punch camos: three tiers for each of Ashes of the Damned, Astra Malorum, Paradox Junction, Totenreich, Kowakujo, and Rex Infernus. Check each after earning the required kills with that map’s corresponding PaP weapon tier and receiving the camo.
- 15 Cursed camos: three tiers for each map above except Rex Infernus. Check each after beating the corresponding Cursed tier and receiving the camo.

Entries use map-and-tier labels. Individual camo names and exact kill thresholds have not been supplied; requirements are owner-provided, not independently verified game documentation.

### Universal Rewards

- PaP 4 universal camo: automatically shows checklist completion when all 33 map camos are checked.
- Best Friends universal camo: automatically reflects All Relics progress, requiring every listed relic except Mister Peeks Mayhem.

These indicators reflect your manual checklist, not a verified account unlock. Universal rewards are derived rather than separate manual checkboxes.

Reset camo tracker clears all map-camo checkboxes, including filtered entries, without resetting relics or other trackers. Best Friends remains linked to All Relics.

## Zombies Dark Ops Calling Cards

- Filter by map/mode and show remaining entries only.
- Include the expired beta entry separately; it is excluded from active progress and Zombie Master.
- Track the Master reward with its separate manual checkbox after receiving it in-game.
- View matching artwork from `assets/dark ops/`.
- Reset Dark Ops without clearing other trackers.

The dashboard’s 15-challenge milestone does not automatically check the mastery reward or replace the requirement to complete every active entry for Zombie Master.

Names marked † are provisional. Chronomancer has conflicting community requirements; read the notes and references before attempting it. Artwork and checkmarks do not verify account unlocks.

[Dark Ops Wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Dark-Ops-Calling-Card-Challenges) · [Repository guide](docs/wiki/Dark-Ops-Calling-Card-Challenges.md)

### Maintaining Artwork

Keep files in `assets/dark ops/` and preserve filename capitalization. The artwork mapping uses the existing `MythicCyniv.webp` filename for Mythic Cynic. New challenge names or unmatched assets may require updating the mapping. Requirements and checkboxes remain usable without images.

## Operator Skins

Track BO6 Zombies carry-forward rewards, Endgame No Fear skins, Memento Mori crew skins, Directed Mode rewards, Prestige and Standard Mode Main Quest rewards, the Warden unlock, and Endgame Glitch rewards. Some entries require a specific operator; read each requirement carefully.

The dashboard identifies missing Memento Mori operators and remaining operator-specific boss-rush completions. Every tracked skin and operator unlock is required for Zombie Master, not just Memento Mori.

[Operator Skins Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Operator-Skins)

## Relics and Wrestling Belt

Expand relic entries for equipped effects, portal setup, objectives, restrictions, preparation, strategies, and reference walkthroughs. A relic’s equipped effect may differ from its trial modifier.

Check off a relic only after completing its trial and receiving the unlock, not after opening its portal. Filters change visible entries, not the overall checklist total.

The Wrestling Belt weapon checklist and relic checklist are independent. Completing the 18-weapon checklist does not automatically unlock or check off the relic; complete the in-game trial too. Both the weapon requirements and the relic unlock are required for Zombie Master.

[Relics Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Relics) · [Wrestling Belt Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Wrestling-Belt)

## Super Easter Egg Toys

Follow each map’s preparation and quest notes. Physically collect the toy and successfully exfil with it before checking off the entry. Toy completion and the Mister Peeks relic checkbox are independent. Both are required for Zombie Master.

## Special Pack-a-Punch IV Abilities

This view contains owner-supplied Cursed Mode testing notes, not independently verified weapon documentation. Hide individual weapons or restore the full list with Show all weapons. The JSON backup stores these hidden-weapon settings, not weapon-completion progress. These preferences do not count toward Zombie Master.

[Pack-a-Punch IV Wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Pack%E2%80%90a%E2%80%90Punch-IV-Special-Abilities)

## Troubleshooting

### Progress disappeared after refreshing

Progress autosaves on your device and should survive reloading. If it is gone, browser data may have been cleared or you may be in a private/incognito window or a different browser/device. Import your latest JSON backup or load your Discord cloud save. If no backup exists, the site cannot recover it.

### An old save restored only one tracker

That is expected for legacy single-tab saves. Import the remaining individual saves, then export one combined backup.

### An import was rejected

Use an original XGC BO7 JSON export without editing its structure. Check the displayed error. Files must be valid JSON, no larger than 1 MB, and contain supported tracker entries without duplicates.

### An entry is missing

Disable Show remaining only and clear filters. In Dark Ops, enable Include expired beta when looking for the beta entry. Rex Infernus intentionally has no Cursed camo entries.

### A milestone is complete but Zombie Master is not

Individual milestones cover only part of the tracker. Review every category on the dashboard. Mister Peeks, all tracked skins and operator unlocks, all active Dark Ops entries, and the separately checked mastery reward are still required.

### An image is missing

Check the asset path, filename capitalization, and artwork mapping. Missing artwork does not verify or invalidate a challenge requirement.

### A guide differs from the game

Follow current in-game prompts and timers, read uncertainty notes, and report the affected entry with screenshots or other evidence.

## Creating Future Draft Releases

The reusable workflow is `.github/workflows/manual-draft-release.yml`. It runs only through a manual trigger, not automatically on pushes.

1. Open this repository’s Actions tab.
2. Select Create draft release, then Run workflow using branch `main`.
3. Enter a new tag, release title, and target branch or commit SHA.
4. Optionally enter release notes; leave them blank to generate a changelog.
5. Run the workflow, review the unpublished draft in Releases, and publish it manually when ready.

The workflow resolves the target to a specific commit, creates only an unpublished draft, and refuses existing release tags or existing Git tags rather than overwriting them. It does not publish releases or upload packaged assets.

## Versioning

For future app releases, use `MAJOR.MINOR.PATCH`: major for breaking changes or a major redesign, minor for new features or substantial content, and patch for fixes or corrections. Keep the displayed app version, changelog, and GitHub release/tag aligned when publishing.

App versions, build numbers, GitHub release tags, and JSON save-format versions are separate identifiers. Combined save format version 2 and legacy single-tab format version 1 saves remain supported; older saves are updated to the latest save-file version on the next save.

## Wiki Publishing

The repository copy at `docs/wiki/Dark-Ops-Calling-Card-Challenges.md` can be used to update the corresponding GitHub Wiki page. Committing repository documentation does not automatically publish GitHub Wiki changes; the wiki is maintained separately.

## License and Attribution

You may use, copy, modify, and redistribute this project’s source code, including in your own projects, provided that you credit Xieon’s Gaming Corner (XGC) as the original source.

When sharing or redistributing the code or a modified version, include the following attribution in your README, documentation, or a visible credits section:

> Based on the XGC BO7 Zombies Tracker by Xieon’s Gaming Corner (XGC).
> Original source: https://github.com/Xieons-Gaming-Corner/bo7_tracker

Keep this attribution and any existing license notices with redistributed copies of the source code. Clearly identify your modifications, and do not imply that XGC endorses your project.

This permission applies only to original project code owned by XGC. Call of Duty names, artwork, game assets, and other third-party materials remain the property of their respective owners and are not licensed under these terms.

## Help, Feedback, and Community

Report missing rewards, incorrect requirements, outdated guides, or bugs with the affected entry’s name and relevant screenshots or error messages. Never include private information in a public issue or save attachment.

[Join Xieon’s Gaming Corner on Discord](https://discord.gg/Xieon)

Created by [@Xieon](https://github.com/Xieon), Lead Developer for [Xieon’s Gaming Corner](https://github.com/Xieons-Gaming-Corner), as a community resource.

Unofficial fan-made tool. Not affiliated with or endorsed by Activision.
