# What the live wiki holds

wikiplace.live runs on MediaWiki, hosted by Miraheze. This is what its 73 articles become under the [page types](page-types.md), read on 2026-12-22 through its public API. The importer's mapping starts from this list.

| Becomes | Count | Articles |
|---|---|---|
| Alliance | 31 | Alas de Libertad, ANONYMOUS, Antifa FR, BROP Enterprises, Cobson Defenders, Council of wEcu, Epicdemic, EUSR, Golden Lotus, GOONERS TR, Grand Est, Ink Demons, La Commune, La Commune de Chambéry, LDUPixel, Los Chamos Pixeleros (LCPX), ManePxls, Nación Polarix, OneShotDefenders, Pixelcons, PixelPeru, PokemónDeKonoha, Pro000, Provenço Antifa, Rance, Ruspixel, The B-Keepers, The French Order, TheFrenchOrder, The Swarm (vedal987), Wplace Guyana |
| Location | 15 | Anchorage 9956, Buenos Aires, Chicago, Copenhagen, Equestria, Falkland Islands, France, Guyana, Lake Michigan, Lesbos, London, Matsue 8, Paris, Quito, San Diego-Tijuana |
| Coalition | 5 | BarcePixel, The Allied Communities, United Pixels, WPlace Chicago, WPlace Ecuador (wEcu) |
| Official event | 4 | Color VS Void, Halloween Event (2026), Territory Weekend, Treasure Hunt |
| Conflict | 4 | Operation Crimson Dawn, Operation Crimson Dawn II, Operation Umkhonto, Paris War |
| Community | 3 | Bouli movement, The Wplace United Nations, WPlace Cuenca |
| Artwork | 2 | Eefo, Pacific Map |
| Feature, listing Cosmetics | 2 | Badges, Frames |
| Painter | 1 | Patch, as that painter's own user page |
| Home page | 1 | Main Page |
| Held | 3 | Evidence archive, The ReinGloire case, Wplace Défense – Evidence file (November 2026) |
| Skipped | 2 | Mergan (empty), Tempate:Navbox/doc (template documentation saved as an article) |

- **Held** articles collect screenshots and account references about named players. Git keeps every version forever, so they stay out of the import until Mia decides.
- The French Order and TheFrenchOrder are about the same alliance and need merging.

## Infobox fields

The wiki has two infoboxes. 28 articles use Alliance and the 4 official events use Infobox event.

| Live field | Page type field |
|---|---|
| `logo` | `avatar` (Alliance), `image` (event) |
| `territory` | `territory` |
| `country`, `regions` | `countries`, `regions` |
| `languages` | `languages` |
| `members` | `member count` and `counted on` |
| `creationdate` | `founded` |
| `dedication` | `dedicated to` |
| `owners`, `mods` | `leaders`, `moderators` |
| `affiliation` | `coalitions` |
| `allies`, `enemies` | `allies`, `rivals` |
| `location`, `size` | `where`, `canvas size` |
| `begindate`, `enddate` | `starts`, `ends` |

Dates are free text in several formats ("August 18th 2025", "21/8/2025", "9 December 2025"), and `members` often holds a sentence. The importer converts what it can read and lists the rest for a person to fix.
