# README toolbox

Snippets for [SKILL.md](../SKILL.md). Replace every placeholder with real values; leave a piece out rather than ship a guess.

## readme-art (banners, headings, buttons, dividers, terminal, 3D)

Service at `https://art.maximjsx.com`. Everything you need is below; fetch `/llms.txt` only for a parameter that is not listed here.

```html
<div align="center">
  <img width="720" src="https://art.maximjsx.com/api/banner?title=HologramLib&tag=%3C%20LIB%20%3E&font=pixel&theme=hologram" alt="HologramLib">
</div>

<h2><img height="44" src="https://art.maximjsx.com/api/heading?text=Features&theme=sunset&style=glow&font=poppins" alt="Features"></h2>
```

- Banner: `title`, then `subtitle` (one line) or `tag` (short pill: `API`, `< LIB >`), rarely both, `width`/`height` (1000x300), `size` (text scale, 0.5-2), `align=left|center|right`, `animate=true` (moving background, SVG only), `seed` (other layout).
- Background, one of: the plain gradient, `scene=mountains|forest|ocean|night|city|dunes|aurora|synthwave|space|clouds|volcano|blocks` (illustrations in the theme colors; `blocks` is a voxel landscape, `space` has its planet on the right and goes with `align=left`), `pattern=dots|grid|hex|waves|topo|circuit` (lines over the gradient, calmer than a scene and right for tools and libraries) or `bg` (a screenshot).
- `logo=<url>` (public PNG or JPG) puts the project's own logo to the left of the name, `particles=petals` floats any particle kind over the background.
- Edge: `edge=round` (default), `soft` (fades out), `wave` or `slant` (cut bottom), `pixel` (stepped corners, for games); `radius` 0-400, `blur` for `bg` (0 = sharp, for illustrations). Without `title` a scene, pattern or `bg` banner is a pure decoration strip, e.g. under a centered title.
- Particles: `/api/particles?kind=petals` (also leaves, snow, rain, confetti, bubbles, hearts, embers, fireflies, stars, fireworks; `colors=` or `theme=`; `seed=` to vary) is a transparent animated SVG. Float two around a centered title: `<img align="left" width="30%" height="130" src="...&seed=1"><img align="right" width="30%" height="130" src="...&seed=2">` before `<div align="center"><h1>Name</h1>...</div>`.
- Buttons: `/api/button?text=Get&theme=...` (`color=` one hex from the project palette, `look=solid|dark|outline|soft|raised`, `icon=docs|play|chat|star|heart|code|arrow|box|github|globe|terminal|rocket|bolt|users|coffee|shield`) for release and link buttons, styled apart from the banner. Never a banner as a button. `effect=ring` (light running around the border) or `effect=pulse` (breathing glow) only on purpose: one button per page at most, the main action (setup or release) when it sits far from where it is explained, never on every README and never on secondary links.
- `soft` is a tinted pill for secondary links and needs a mid-tone `color` to read on white; `raised` is a key with an edge, for games and playful projects. One look for the main button, one for the others.
- Divider: `/api/divider?kind=line|squiggle|zigzag|dots|pixel|pulse|waves` (`theme` or `colors`, `height`, `animate=true`, `flip=true`), used as `<img width="100%" src="..." alt="">`. It shows on light and dark pages. One kind per README, two or three at most, where the page changes subject; `waves` only as the last image of the page.
- Terminal: `/api/terminal?title=NAME&lines=$%20name%20--help|output` types a session and loops. Lines are separated by `|`: `$ ` starts a typed command, `# ` a comment, `+ ` a green line, `- ` a red one, the rest is output; a last `$` leaves the cursor waiting. Up to 16 lines of 90 characters, URL-encoded (`%23` for #, `%2B` for +, `%26` for &). Also `theme` (mono), `color` (prompt), `width` (720), `animate=false`. Use what the program really prints (run it if that is harmless, such as `--help`), shortened, never invented; nothing private such as tokens, user names or local paths. The commands also go in a code block, because an image cannot be copied.
- Long names (15+ characters) shrink to fit; use a narrower font (`poppins`, `lilita`, `righteous`, `bangers`) or `width=1200` instead of a wide pixel font.
- Heading: `text`, `size` (56), `width` + `align` for a fixed canvas. Same theme, font, style and size for every heading.
- Both: `theme` hologram, sunset, ocean, forest, grass, candy, ember, galaxy, mint, neon, peach, ice, mono, sakura, lava, gold, nord, dracula, coffee, toxic, royal. Or `colors=ff5f6d,ffc371` (text gradient) and `background=1a0b2e,7b2ff7,f107a3` (banner base, then blobs). `font` pixel, silkscreen, bungee, poppins, lilita, righteous, mono, rubik, bangers (comic), pacifico (script), audiowide (tech), abril (serif). `style` 3d, glow, flat, outline, neon (lit tube), chrome, retro (striped shadow), glitch, sticker (white rim). `format=png` for Modrinth, Hangar and SpigotMC.
- `bg=<url>` (a still PNG or JPG under 4 MB, not a big GIF) blurs a real screenshot behind the banner title, the strongest look for a visual plugin. Needs a public URL such as `https://raw.githubusercontent.com/OWNER/REPO/BRANCH/assets/shot.png`; if the screenshot is not pushed yet, use colors and tell the user the `bg` URL for later.
- 3D model, rare (see SKILL.md): `https://art.maximjsx.com/api/stl?text=NAME&depth=2&format=markdown` returns an ```` ```stl ```` block GitHub shows as a rotatable model; fetch it and paste it. `layers=` builds a structure instead: layers from the ground up separated by `|`, rows by `/`, `#` is a block (an arena, a generated shape).

Save the images into `assets/` so the README does not depend on the service; hotlinking also works.

## Repository cards

```markdown
[![PassengerAPI](https://stats.maximjsx.com/api/pin-wide/?username=maximjsx&repo=PassengerAPI&theme=snow&dark_bg=3&height=150)](https://github.com/maximjsx/PassengerAPI)
```

`/api/pin-wide/` full width, `/api/pin/` small (`show_icons=true`), `/api?username=` profile stats. `theme` forest, forest_winter, forest_autumn, beach, city, rain, red_rain, snow, space, aurora; `dark_bg` 0-10; optional `title`, `description`, `footer`, `hide_border=true`. Can replace the banner on a small project, or list related projects at the bottom.

## Where facts and badges come from

Look in the project before asking, and use every link the user gives:

| Found | Gives you |
|---|---|
| GitHub repo | release, release date, stars, last commit, license, usage badges; repo card; contributors wall; star history |
| `.github/workflows/X.yml` | build badge `github.com/OWNER/REPO/actions/workflows/X.yml/badge.svg` |
| `new Metrics(this, ID)` or a bStats URL `bstats.org/plugin/bukkit/NAME/ID` | servers and players badges, the live bStats graph |
| Modrinth URL or the `minotaur`/`modrinth` Gradle task | slug: usage, version, game versions, followers badges, footer link |
| SpigotMC URL `.../name.ID/` | id: rating badge |
| Hangar URL or `hangar-publish` task | usage badge, footer link |
| `maven-publish` to JitPack, Maven Central or an own repo | version badge (own repo: `img.shields.io/maven-metadata/v?metadataUrl=<repo>/<group path>/<artifact>/maven-metadata.xml`), the dependency snippet |
| `package.json` published to a registry | version, usage, bundle size and node version badges, the setup line |
| `pyproject.toml` on PyPI | version, usage and Python versions badges, the setup line |
| `Cargo.toml` on crates.io | version and usage badges, docs.rs link |
| `go.mod` | pkg.go.dev badge and link, Go Report Card |
| `Dockerfile` with a published image | pulls and image size badges, the run line |
| Codecov or Coveralls in CI | coverage badge |
| Javadocs on javadoc.io | `javadoc.io/badge2/GROUP/ARTIFACT/javadoc.svg` |
| YouTube video | a thumbnail that links to the video: `[![Showcase](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://youtu.be/VIDEO_ID)` with `width`, plus a views badge |
| YouTube channel | subscribers badge `img.shields.io/youtube/channel/subscribers/CHANNEL_ID` |
| Discord invite | static badge, or the invidget widget; with the numeric server id an online-count badge |
| Ko-fi, Patreon, GitHub Sponsors | one support badge, in the footer or the badge row |
| Website, docs, wiki | a link in the quick links row |

## Badges and icons

A full row is welcome when every badge is real: version, platforms, usage, users or servers, build, coverage, docs, Discord, license. A flagship can have two centered rows, grouped (numbers on one, links on the other). Same style and palette colors on all of them, each linked to what it shows.

- shields.io paths: `/github/v/release/OWNER/REPO`, `/github/release-date/...`, `/github/stars/...`, `/github/last-commit/...`, `/github/commit-activity/m/...`, `/github/license/...`, `/github/sponsors/USER`, `/modrinth/dt/ID`, `/modrinth/v/ID`, `/modrinth/game-versions/ID`, `/modrinth/followers/ID`, `/hangar/dt/SLUG`, `/spiget/rating/ID`, `/curseforge/dt/ID`, `/bstats/servers/ID`, `/bstats/players/ID`, `/maven-central/v/GROUP/ARTIFACT`, `/bundlephobia/minzip/PKG`, `/node/v/PKG`, `/pypi/v/PKG`, `/pypi/dm/PKG`, `/pypi/pyversions/PKG`, `/crates/v/CRATE`, `/crates/d/CRATE`, `/docsrs/CRATE`, `/docker/pulls/USER/IMAGE`, `/docker/image-size/USER/IMAGE`, `/codecov/c/github/OWNER/REPO`, `/youtube/views/VIDEO_ID`, `/discord/SERVER_ID`. JitPack: `jitpack.io/v/OWNER/REPO.svg`.
- Static badges for anything else: `img.shields.io/badge/LABEL-MESSAGE-HEX` (`--` for a dash, `_` for a space).
- Icons on badges: `&logo=SLUG&logoColor=white` with any Simple Icons slug (discord, modrinth, youtube, kofi, gradle, openjdk, github).
- `style=flat` is quiet, `style=for-the-badge` is loud; pick one per page.
- A tech icon row (`skillicons.dev/icons?i=java,gradle,kotlin`) fits a profile README or a "Built with" line for contributors, not the badge row.

## Live numbers and people

- bStats graph `bstats.org/signatures/bukkit/PLUGIN_NAME.svg`
- Contributors wall `contrib.rocks/image?repo=OWNER/REPO` (more than two contributors)
- Star history `api.star-history.com/svg?repos=OWNER/REPO&type=Date` (a few hundred stars or more)
- Discord widget `invidget.switchblade.xyz/INVITE_CODE`
- Profile only: avatar `github.com/USER.png?size=80`, streak `streak-stats.demolab.com?user=USER`, fancy-readme-stats profile card

## Mermaid

Real class, event and state names. At most two blocks per page.

```mermaid
sequenceDiagram
    autonumber
    Plugin->>HologramLib: spawn(hologram)
    HologramLib->>Client: spawn + metadata packets
    Client-->>HologramLib: interact packet
    HologramLib-->>Plugin: HologramInteractEvent
```

Also: `stateDiagram-v2` for game states, `timeline` for releases from `git tag` or an in-game sequence, `xychart-beta` (`x-axis [...]`, `y-axis "unit" 0 --> max`, `bar [...]`) for measured numbers only, `flowchart LR` with `subgraph` for architecture.

## Patterns

- **Quiet header** for a serious tool: small logo (`width="84"`), `# Name`, one bold sentence, two lines of detail, badges, a row of `|`-separated links, all in a centered `<div>` with blank lines around the Markdown.
- **Framed title**: particles left and right of a centered `<h1>` and one line, then a text-free scene banner with `edge=soft` under it. Fits a guide, a profile or a calm project page.
- **Profile README**: a signature-style SVG of the name, a 3D logo, typing titles (`readme-typing-svg.demolab.com?font=Jersey+10&size=64&color=HEX&repeat=false&width=600&height=70&lines=Projects`), pinned repo cards. Gimmicks fit only here, e.g. a prefilled-issue link plus an Action that adds visitors to a table.
- **Fork credit** as the very first line: `<div align="center"><sup>Based on <a href="...">OWNER/REPO</a></sup></div>`.
- **Release button** under the links: a readme-art button (`/api/button`) linking to the latest release asset when the file name has no version, otherwise to `releases/latest`.
- **Wiki as table of contents**: a numbered list of wiki pages instead of README sections.
- **Integration in steps**: `**Step 1: Add the dependency**` and so on, one real snippet each, ending with the command that shows it working.
- **`llms.txt` line** for a library with a big API: "Using an AI assistant? Give it [`llms.txt`](llms.txt)."
- **Screenshot grid**: a two-column table, captions in the header row, the rest in `<details>`.
- **Social proof**: a "Used by" table and projects built on it, only real ones, with links.
- **Auto-updated sections** between `<!--START_SECTION:x-->` and `<!--END_SECTION:x-->` via a GitHub Action; suggest it, add it only if the user wants the workflow.
- **Video**: a `github.com/user-attachments/assets/...` URL on its own line becomes a player. Only one the user gave you.
- **Alerts**: a blockquote starting with `> [!TYPE]` on its own line, the text on the next `> ` lines. `NOTE` worth knowing even when skimming, `TIP` optional help, `IMPORTANT` needed to succeed (a required dependency), `WARNING` a real risk (back up before updating), `CAUTION` a harmful consequence of an action.
- **GitHub extras** when they fit: `<details>`, `<picture>` with dark and light sources, `<kbd>`, footnotes, `$$` math for a formula the project uses, ```` ```geojson ```` maps.
- **Footer**: centered `<sub>` with the release pages separated by `|`, then the license and the author.
