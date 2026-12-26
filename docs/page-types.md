# Page types

Every Wikiplace article has a page type that decides its infobox, the fields the editor's form asks for, its categories and its generated lists. Page types are defined by the page-type pages in the vault's `types/` folder ([mia-cx/svartz#360](https://github.com/mia-cx/svartz/issues/360)). This file is the design they start from. A label or an order that differs is right in the page type itself. So is a field's `hint`, the short line the editor shows with it: explain a field there, and what the type is for on its page.

`wplace-location` comes from the plugin in `plugins/wplace`. It holds a link to a place in the game, as **Share** there copies it, and shows its coordinates. With `timelapse: true`, as on Artwork, the page also plays the place's history from [Wplace Museum](https://wplace.museum).

We say "page type", never "template": on Wplace, a template is the overlay image people paint from.

Field kinds: `text`, `number`, `date`, `link` / `links` (to pages, optionally of one type), `choice`, `media` (an upload), `url`, `colour` (a hex code shown as a swatch), `records` (a list of small typed objects), and `wplace-location` (registered by a Wikiplace plugin). Every field is optional unless marked **required**.

A **generated list** is the navbox #360 builds from fields. It lists the pages of a type that link to this page through a field, grouped by another field.

## People and groups

### Painter

A painter's page is their own user page at `users/<handle>`. They write it, and only they commit to it directly. There are no standalone articles about players, so nobody writes a page about someone else; the one exception is public figures such as streamers, who may get a page in `painters/`.

- `wplace name` (text), `wplace id` (text)
- `avatar` (media)
- `flag` (link → Location): the country flag they paint under
- `alliances` (links → Alliance), `communities` (links → Community)
- `painting since` (date)
- `favourite colour` (link → Colour)
- `socials` (records: platform, url)

Generated lists: artworks with them in `artists`, tools they develop, and their wiki edits (from history).

### Alliance

An in-game Wplace alliance.

- `banner` (media), `avatar` (media), `territory` (media): a map of the area it holds
- `hq` (wplace-location)
- `countries` (links → Location), giving the category "Alliances in <country>", `regions` (links → Location), `languages` (text)
- `dedicated to` (text): what it paints or stands for
- `leaders`, `moderators` (links → Painter)
- `member count` (number), `counted on` (date)
- `founded` (date), `status` (choice: active, inactive, disbanded)
- `communities` (links → Community): where it organises
- `coalitions` (links → Coalition)
- `allies`, `rivals` (links → Alliance)

Generated lists: artworks (via `alliance`, grouped by `status`), members (painters via `alliances`), and conflicts it fought in (via `belligerents`).

### Community

A group that paints together outside the in-game alliance system: Discord servers, streamer fanbases, subreddits.

- `avatar` (media)
- `platform` (choice: discord, twitch, youtube, reddit, other), `url` (url)
- `countries` (links → Location), giving the category "Communities in <country>" or "Coalitions in <country>", `languages` (text)
- `dedicated to` (text): what it paints or stands for
- `leaders`, `moderators` (links → Painter), `size` (number)
- `founded` (date)
- `alliances` (links → Alliance)

Generated lists: artworks (via `community`), members, community events (via `participants`), and conflicts it fought in (via `belligerents`).

### Coalition (extends Community)

Several alliances that work together and each keep their own leaders. The test is who joins: people join a Community, alliances join a Coalition. The Miraheze wiki calls these factions. A Coalition inherits every Community field except `alliances`, since its member alliances are a generated list. It appears in Community lists.

- `territory` (media), `regions` (links → Location)
- `former members` (links → Alliance)
- `allies`, `rivals` (links → Alliance, Community or Coalition)

Generated lists: Community's, and member alliances (via `coalitions`).

## The map

### Location

A place on the map, from a country to one numbered Wplace region such as Matsue #8.

- `kind` (choice: country, region, city, metro area, island, body of water, landmark, other) **required**
- `wplace regions` (text): the numbered regions it covers, such as Paris #5
- `part of` (link → Location)
- `where` (wplace-location)
- `flag` (media): for countries

Generated lists: places inside it (via `part of`, grouped by `kind`), artworks there (via `location`, grouped by `status`), and events and conflicts there.

### Artwork

One artwork on the map.

- `image` (media) **required**, `reference` (media): the overlay image it was painted from
- `where` (wplace-location) **required**, `location` (link → Location)
- `size` (text, such as 120×80), `pixels` (number)
- `alliance` (link → Alliance), `community` (link → Community), `artists` (links → Painter)
- `motifs` (links → Motif)
- `status` (choice: in progress, maintained, griefed, lost) **required**, giving the category "<status> artworks"
- `started`, `finished` (date)
- `restorations` (records: date, by → Alliance or Painter, note)
- `timelapse` (url): a [Wplace Museum](https://wplace.museum) link, played on the page. Without one, the page plays the museum's archive at `where`, from `started` to `finished`
- `event` (link → Official event or Community event)

## Things that happen

### Official event

An event Wplace runs itself.

- `image` (media), `where` (wplace-location), `canvas size` (text, such as 4000×4000)
- `starts`, `ends` (date) **required**, `start time`, `end time` (text, such as 16:00 UTC)
- `kind` (choice: competition, season, collaboration, maintenance, other)
- `release` (link → Release): the update that brought it
- `rewards` (text), `rules` (text)
- `announcement` (url)

Generated lists: artworks made for it (via `event`).

### Community event

Something that happened because the whole world shares one map: trends, raids, collaborations, migrations, griefing waves.

- `starts`, `ends` (date)
- `kind` (choice: trend, raid, collaboration, migration, griefing, other)
- `locations` (links → Location)
- `participants` (links → Alliance, Community or Painter)
- `outcome` (text)

Generated lists: artworks involved (via `event`).

### Conflict (extends Community event)

A fight over territory between alliances or communities. It inherits every Community event field except `outcome`, which `result` and `victor` replace. It appears in Community event lists.

- `scale` (choice: war, operation, incident), `part of` (link → Conflict): an operation inside a longer war
- `belligerents` (records: side, alliances → Alliance, communities → Community or Coalition, leaders → Painter, artworks lost → Artwork, artworks won → Artwork)
- `front` (links → Location)
- `cause` (text)
- `result` (choice: decisive, stalemate, ceasefire, ongoing), plus `victor` (text, the side's name)

## Wplace itself

A how-to-play wiki and the technical docs for the game.

### Feature

A game mechanic or system: charges, droplets, the palette, flags, alliances, levels, the anti-bot checks. The page's body explains how it works and how to use it.

- `category` (choice: painting, economy, social, map, account, moderation) **required**
- `status` (choice: live, beta, removed)
- `introduced` (link → Release)

Generated lists: releases that changed it (via `features`). The Palette feature page lists every Colour, ordered by `index`.

### Colour

One colour of the Wplace palette.

- `hex` (colour) **required**, `index` (number): its position in the palette
- `tier` (choice: free, premium) **required**
- `price` (number, in droplets): for premium colours
- `introduced` (link → Release)

### Cosmetic

A frame, badge or other item that dresses up a player's profile.

- `image` (media) **required**
- `kind` (choice: frame, badge, other) **required**
- `how to get` (choice: droplets, event, achievement), `rarity` (text)
- `price` (number, in droplets)
- `event` (link → Official event), `introduced` (link → Release)

The Frames and Badges feature pages list every Cosmetic of their kind.

### Release

One Wplace update, from the official release notes.

- `date` (date) **required**, `version` (text)
- `features` (links → Feature): what it added or changed
- `colours` (links → Colour): colours it added
- `events` (links → Official event)
- `announcement` (url)

### Tool

A userscript, extension, overlay, bot or site made for Wplace.

- `kind` (choice: userscript, extension, overlay, bot, website, app) **required**
- `developers` (links → Painter or Community)
- `platforms` (text), `url` (url), `source code` (url), `licence` (text)
- `status` (choice: active, unmaintained, abandoned)
- `flagged by wplace` (choice: no, yes, unknown): whether Wplace's anti-bot checks catch it
- `released` (date), `version` (text)

## Culture

### Motif

A symbol or meme that recurs across the map.

- `image` (media)
- `origin` (text), `first seen` (link → Artwork), `first seen on` (date)
- `related` (links → Motif)

Generated lists: every artwork that uses it (via `motifs`).
