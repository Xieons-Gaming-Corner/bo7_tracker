# XGC BO7 Zombies Tracker

A free, mobile-friendly manual tracker from Xieon’s Gaming Corner for Black Ops 7 Zombies and Endgame.

[![XGC Discord](https://img.shields.io/badge/XGC_DISCORD-JOIN_THE_COMMUNITY-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/Xieon)

[Open the tracker](https://xieons-gaming-corner.github.io/bo7_tracker/) · [Browse the wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki) · [Join Discord](https://discord.gg/Xieon)

No account, installation, or application download is required.

## Current Release

[Version 2.6.0 • Build 15](https://github.com/Xieons-Gaming-Corner/bo7_tracker/releases/tag/Version_2.6.0_Build15) is the official published release, tagged `Version_2.6.0_Build15`.

Build 15 adds Zombies Camos, linked universal-camo rewards, and one-file JSON backups for all seven tracker tabs.

App versions, build numbers, and JSON save-format versions are separate identifiers. This documentation update does not change application code or create a new release.

## Available Trackers

| Tracker | Features |
|---|---|
| Wrestling Belt | Independent checklist for 18 weapon requirements, with locations and instructions. |
| All Relics | Map filters, equipped effects, portal prerequisites, trial restrictions, preparation, strategies, and references. Also supplies relic progress for Best Friends eligibility. |
| Operator Skins | Earnable Zombies and Endgame operator rewards, with operator and category filters. |
| Super Easter Egg Toys | Six-map toy checklist with preparation, quest guidance, and pickup/exfil reminders. |
| Zombies Dark Ops | Calling-card checklist, map/mode filters, remaining-only view, separate manual mastery entry, artwork, and optional expired beta entry. |
| Special PaP 4 Abilities | Owner-supplied Cursed Mode weapon testing notes, with hide-weapon controls and Show all weapons. |
| Zombies Camos | 33 map-camo checkboxes, map and remaining-only filters, and linked PaP 4 and Best Friends universal rewards. |

## How to Use

1. Open the tracker and select a tab.
2. Import your saved JSON if you are continuing previous progress.
3. Read the requirements and any available guide.
4. Complete the requirement in-game, then check off the entry.
5. Use filters to focus on what remains.
6. Select Export All Progress before reloading or leaving, and keep the downloaded JSON safe.

The tracker is manual. It does not connect to your game, detect unlocks, verify qualifying kills, or inspect your loadout. Opening a guide or viewing artwork does not complete an entry.

## Save and Restore All Progress

### Export

Export All Progress downloads one JSON file containing all seven tabs, including completed entries hidden by filters and the Special PaP 4 hidden-weapon list. You do not need to export each tab separately.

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

### Backup Responsibility

Progress is held in the current page session. Switching tracker tabs keeps it, but reloading or reopening starts fresh unless you import a save. Separate browser tabs and devices have independent sessions.

There are no accounts, cloud backups, or game/Discord progress synchronization. You are responsible for storing and backing up your JSON files. The site cannot recover lost files. Do not rely on browser session restoration to preserve checkmarks.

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
- Include the expired beta entry separately; it is excluded from active progress.
- Track the Master reward with its separate manual checkbox.
- View matching artwork from `assets/dark ops/`.
- Reset Dark Ops without clearing other trackers.

Names marked † are provisional. Chronomancer has conflicting community requirements; read the notes and references before attempting it. Artwork and checkmarks do not verify account unlocks.

[Dark Ops Wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Dark-Ops-Calling-Card-Challenges) · [Repository guide](docs/wiki/Dark-Ops-Calling-Card-Challenges.md)

### Maintaining Artwork

Keep files in `assets/dark ops/` and preserve filename capitalization. The artwork mapping uses the existing `MythicCyniv.webp` filename for Mythic Cynic. New challenge names or unmatched assets may require updating the mapping. Requirements and checkboxes remain usable without images.

## Operator Skins

Track BO6 Zombies carry-forward rewards, Endgame No Fear skins, Memento Mori crew skins, Directed Mode rewards, Prestige and Standard Mode Main Quest rewards, the Warden unlock, and Endgame Glitch rewards. Some entries require a specific operator; read each requirement carefully.

[Operator Skins Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Operator-Skins)

## Relics and Wrestling Belt

Expand relic entries for equipped effects, portal setup, objectives, restrictions, preparation, strategies, and reference walkthroughs. A relic’s equipped effect may differ from its trial modifier.

Check off a relic only after completing its trial and receiving the unlock, not after opening its portal. Filters change visible entries, not the overall checklist total.

The Wrestling Belt weapon checklist and relic checklist are independent. Completing the 18-weapon checklist does not automatically unlock or check off the relic; complete the in-game trial too.

[Relics Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Relics) · [Wrestling Belt Guide](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Wrestling-Belt)

## Super Easter Egg Toys

Follow each map’s preparation and quest notes. Physically collect the toy and successfully exfil with it before checking off the entry. Toy completion and the Mister Peeks relic checkbox are independent.

## Special Pack-a-Punch IV Abilities

This view contains owner-supplied Cursed Mode testing notes, not independently verified weapon documentation. Hide individual weapons or restore the full list with Show all weapons. The JSON backup stores these hidden-weapon settings, not weapon-completion progress.

[Pack-a-Punch IV Wiki](https://github.com/Xieons-Gaming-Corner/bo7_tracker/wiki/Pack%E2%80%90a%E2%80%90Punch-IV-Special-Abilities)

## Troubleshooting

### Progress disappeared after refreshing

Import your latest JSON backup. Progress is not automatically saved online. If no backup exists, the site cannot recover the previous session.

### An old save restored only one tracker

That is expected for legacy single-tab saves. Import the remaining individual saves, then export one combined backup.

### An import was rejected

Use an original XGC BO7 JSON export without editing its structure. Check the displayed error. Files must be valid JSON, no larger than 1 MB, and contain supported tracker entries without duplicates.

### An entry is missing

Disable Show remaining only and clear filters. In Dark Ops, enable Include expired beta when looking for the beta entry. Rex Infernus intentionally has no Cursed camo entries.

### An image is missing

Check the asset path, filename capitalization, and artwork mapping. Missing artwork does not verify or invalidate a challenge requirement.

### A guide differs from the game

Follow current in-game prompts and timers, read uncertainty notes, and report the affected entry with screenshots or other evidence.

## Versioning

For future app releases, use `MAJOR.MINOR.PATCH`: major for breaking changes or a major redesign, minor for new features or substantial content, and patch for fixes or corrections. Keep the displayed app version, changelog, and GitHub release/tag aligned when publishing.

The JSON `version` field identifies the save format, not the app release. Build 15 exports combined saves using format version 2 and supports legacy format version 1.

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
