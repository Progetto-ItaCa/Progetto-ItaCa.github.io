# Maintaining the ItaCa workshop archive

Each workshop is part of the main Jekyll site. From the repository root, run `bundle exec jekyll serve` and open `/pages/workshop.html`.

## Shared design

- The logo and menu controls come from `_includes/header`. Both favicons and the common stylesheets come from `_layouts/default.html`.
- Edit the colour and font variables in `assets/css/main.css` to change the site's visual identity. Use `assets/css/workshop.css` for the workshop layout.
- Edit `_data/workshop_nav.yml` to change workshop navigation. The header and footer fit the menu and stay at least as wide as the text column. The menu collapses when the links no longer fit on one line. The shared templates are in `_layouts/workshop.html` and `_includes/workshop/`.
- The archive, the main menu's latest workshop and the year links use `_data/editions.yml`. Year links keep the current section when available. For past workshops, old Registration URLs and year links from Registration lead to Local Info. The older standalone committee pages link to each year's homepage, where the committees appear.

## Editing or adding a year

1. Set the city, dates, deadlines, public path and supporters in `_data/editions.yml`. Quote the four-digit year and ISO end date. The newest year appears in the main menu when the site builds.
2. Keep the four data files under `_data/workshops/YYYY/`. Add speakers, affiliations and abstract filenames in `talks.yml`, with an optional `kind` of `guest` or `poster`. A talk's `slot` matches the corresponding `id` in `schedule.yml`. Quote all IDs and clock times, including `'09:00'`. Omit missing times. A talk without a matching slot remains in the speaker list. Use plain names on Speakers. The talk title there and the name on the Programme open the abstract. Use `participants.yml` for the public roster and `committees.yml` for both committees.
3. Put the edition's text and page metadata in `ItaCa-YY/`. Use the 2026 directory as a model for the six pages. Update each page's `edition`, the homepage title, venue, deadlines, registration text and links. Put dinner details under `## Social dinner` in `venue/index.md`. The current Registration page can link to `venue/#social-dinner`. Keep the capital P in `Participants/` to preserve existing links. Store the abstract files in `assets/abstracts/` within that year's directory.
4. Check the programme, abstract links, mobile navigation, registration, venue and year links before publishing. The first build after the last day in `ends` hides menu entries marked `current_only: true`, redirects Registration to Local Info and switches to the archived homepage and venue note. Rebuild after the workshop to apply this change.

## Historical sources and publication

- [Milano 2019](http://www.mat.unimi.it/users/itaca/) published start times only. The original invitation, all ten abstracts and both committees are preserved. The decorative photographs are in `_archive/images/workshops/2019/`.
- [Genova 2021](https://github.com/genoa-logic-group/itaca-workshop-2021) supplied the slides, group photograph and links to recordings.
- The 2022–26 sources are the [Progetto-ItaCa](https://github.com/Progetto-ItaCa) repositories named `ItaCa-22` through `ItaCa-26`. The two untimed Pisa abstracts and the Padova abstract with no matching slot remain on their respective Speakers pages. The 2023 committee list follows the Torino homepage. That year's standalone committee file repeated the Pisa roster.
- Group photographs appear on Participants. For talk materials, set `video` to a recording URL and `slides` to a filename in the edition’s `assets/slides/` directory. Workshops and Fest use the same `_includes/talk-material.html` template.
- Milano 2025 uses the [two original departmental logos](https://github.com/Progetto-ItaCa/ItaCa-25/commit/bb2ee34061b121829adb78477623d3b463535e94) unchanged in `ItaCa-25/assets/`. The `workshop/unimi-logo.html` include makes the white paper transparent in the browser. The `unimi_offset` values align the seals and text within the same frame.
- The old registration forms are closed. Photos and abstract files are stored locally. Maps and videos still use their original hosts.
- Before switching the live site, reconcile any later edits in the separate repositories. Their GitHub Pages sites share the same public paths. Coordinate the switch and check the existing URLs and a direct PDF link for each year. Keep the old repositories for their history. The Milan and Genoa hosts are independent and can continue to link to the archive.
