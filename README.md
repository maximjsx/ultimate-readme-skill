<div align="center">

<img width="860" src="assets/hero.svg" alt="Ultimate README, a Claude skill">

**A Claude skill that designs READMEs properly.**

[![Claude Skill](https://img.shields.io/badge/Claude-skill-96362a?style=flat&logo=claude&logoColor=white)](https://claude.ai/customize/plugins/id/60fd31cb-243f-47db-87b9-ae73b6ca60fd%40anthropic-plugin-directory)
[![Images](https://img.shields.io/badge/images-readme--art-ee6a45?style=flat)](https://github.com/maximjsx/readme-art)
[![skills.sh installs](https://skills.sh/b/maximjsx/ultimate-readme-skill)](https://skills.sh/maximjsx/ultimate-readme-skill)
[![License](https://img.shields.io/badge/license-MIT-43150f?style=flat)](LICENSE)

<a href="#install"><img align="middle" height="61" src="assets/button-install-ring.svg" alt="Install"></a>
<a href="#examples"><img align="middle" height="52" src="assets/button-examples.svg" alt="Examples"></a>

</div>

Ask an AI for a README and you get the same lame and sloppy page as everyone else: an emoji on every heading, six bullets that each start with a bold label and a wall of badges in five colors. 

With this skill Claude designs a themed and professional looking readme for your project instead.

It reads the code, the tags and the store pages, decides how much page the project needs, and picks a palette, a font and a hero that fit it. A small plugin gets one clean screen; a big library gets banners, buttons, diagrams and a table of contents. Every link, number and feature on the page is one it found.

<a id="install"></a>
<h2><img height="22" src="assets/heading-install.svg" alt="Install"></h2>

Claude Code:

```
/plugin marketplace add maximjsx/ultimate-readme-skill
/plugin install ultimate-readme@ultimate-readme-skill
```

Any agent the [skills CLI](https://skills.sh) supports (Claude Code, Cursor, Codex and others):

```
npx skills add maximjsx/ultimate-readme-skill
```

The banners, title text, headings and buttons are drawn by [readme-art](https://github.com/maximjsx/readme-art) from a plain URL: vector SVGs in the project's colors, no image model and no image generation cost. Everything on this page, including the headings, came from it.

<img width="100%" src="assets/divider.svg" alt="">

<a id="with-and-without"></a>
<h2><img height="23" src="assets/heading-with-and-without.svg" alt="With and without"></h2>

Wardrobe is a made-up cosmetics plugin. Same code, same prompt, Claude without the skill on the left, with it on the right.

<table>
  <tr>
    <th>Without</th>
    <th>With ultimate-readme</th>
  </tr>
  <tr>
    <td><a href="examples/wardrobe-without-skill"><img src="assets/example-wardrobe-without-skill.jpg" alt="Wardrobe README without the skill"></a></td>
    <td><a href="examples/wardrobe"><img src="assets/example-wardrobe.jpg" alt="Wardrobe README with the skill"></a></td>
  </tr>
</table>

The left one is correct but could belong to any plugin: default badges in mixed colors, a table of contents on a short page, `---` between sections, a bold label on every bullet. The right one took a candy palette and cut-paper shapes from the subject, put the cosmetic slots in a table and explains the packet flow with one diagram.

<a id="examples"></a>
<h2><img height="22" src="assets/heading-examples.svg" alt="Examples"></h2>

First screens of READMEs the skill wrote. FancyPhysics, HologramLib, SimpleMobRide, PassengerAPI and FancyDamageIndicator are real plugins, written from their repositories; Tempest was a test prompt like Wardrobe. Click one for the whole page.

<table>
  <tr>
    <td width="33%"><a href="examples/fancyphysics"><img src="assets/example-fancyphysics.jpg" alt="FancyPhysics"></a></td>
    <td width="33%"><a href="examples/hologramlib"><img src="assets/example-hologramlib.jpg" alt="HologramLib"></a></td>
    <td width="33%"><a href="examples/tempest"><img src="assets/example-tempest.jpg" alt="Tempest"></a></td>
  </tr>
  <tr>
    <td align="center"><sub>The author's own logo kept as the hero, the GIF right under it</sub></td>
    <td align="center"><sub>Two badge rows and a table of contents for a big library</sub></td>
    <td align="center"><sub>Storm colors for a weather plugin, the events as a table</sub></td>
  </tr>
  <tr>
    <td><a href="examples/simplemobride"><img src="assets/example-simplemobride.jpg" alt="SimpleMobRide"></a></td>
    <td><a href="examples/passengerapi"><img src="assets/example-passengerapi.jpg" alt="PassengerAPI"></a></td>
    <td><a href="examples/fancydamageindicator"><img src="assets/example-fancydamageindicator.jpg" alt="FancyDamageIndicator"></a></td>
  </tr>
  <tr>
    <td align="center"><sub>A one-job plugin: screenshots instead of a feature list</sub></td>
    <td align="center"><sub>A small API: the problem it solves before any code</sub></td>
    <td align="center"><sub>Download, showcase video and Discord as buttons up front</sub></td>
  </tr>
</table>

<a id="what-it-can-draw"></a>
<h2><img height="22" src="assets/heading-what-it-can-draw.svg" alt="What it can draw"></h2>

Six of the banner backgrounds in readme-art. The skill picks one that fits the subject, or none when a quiet header suits the project better.

<table>
  <tr>
    <td width="50%"><img src="assets/draw-aurora.svg" alt="Animated aurora banner in mint"></td>
    <td width="50%"><img src="assets/draw-volcano.svg" alt="Animated volcano banner in lava colors"></td>
  </tr>
  <tr>
    <td align="center"><sub>Moving aurora over a wood</sub></td>
    <td align="center"><sub>Moving volcano with its plume</sub></td>
  </tr>
  <tr>
    <td><img src="assets/draw-blocks.svg" alt="Voxel landscape banner with stepped corners"></td>
    <td><img src="assets/draw-space.svg" alt="Space banner with a ringed planet"></td>
  </tr>
  <tr>
    <td align="center"><sub>Voxel landscape with stepped corners, for games</sub></td>
    <td align="center"><sub>A planet too large for the poster</sub></td>
  </tr>
  <tr>
    <td><img src="assets/draw-topo.svg" alt="Banner with contour lines"></td>
    <td><img src="assets/draw-circuit.svg" alt="Banner with circuit lines"></td>
  </tr>
  <tr>
    <td align="center"><sub>Contour lines, for maps and data</sub></td>
    <td align="center"><sub>Circuit lines, for hardware and low-level code</sub></td>
  </tr>
</table>

Every scene and pattern can move, and rain, snow, petals or confetti can fall behind the title. Dividers and a terminal that types its commands come from the same place.

<details>
<summary>The URLs behind three of these images</summary>

```
https://art.maximjsx.com/api/banner?title=Aurora&font=poppins&theme=mint&scene=aurora&animate=true&width=800&height=300
https://art.maximjsx.com/api/banner?title=Circuit&font=mono&theme=gold&pattern=circuit&animate=true&width=800&height=300
https://art.maximjsx.com/api/divider?kind=line&theme=peach
```

The other parameters are in the [toolbox](plugin/skills/ultimate-readme/references/toolbox.md).

</details>

<img width="100%" src="assets/divider.svg" alt="">

<a id="how-it-works"></a>
<h2><img height="23" src="assets/heading-how-it-works.svg" alt="How it works"></h2>

| Step | What happens |
|---|---|
| Collect | Code, manifest, tags, changelog, existing README, store and registry pages, every link you give it. The code wins over an outdated README. |
| Size | One screen for a tiny tool, a full page for a public one, table of contents and stats only for a flagship. |
| Direction | Palette, font, hero, heading style and one signature element, chosen from the project and never the last README's combination. |
| Write | Features as short bullets, a table, a paragraph or pictures, depending on what they are. No hype words, no emoji headings. |
| Check | Every URL resolves, every number is live, every code sample uses real names. |

Badges come from shields.io, and the skill knows where the numbers live for npm, PyPI, crates.io, Docker Hub, Maven Central, JitPack, Modrinth, SpigotMC, Hangar and bStats. Whatever it can't find, like a showcase video or a Discord invite, it leaves out and asks you for.

<a id="install"></a>
<h2><img height="22" src="assets/heading-install.svg" alt="Install"></h2>

Claude Code:

<img width="720" src="assets/terminal-install.svg" alt="Terminal typing the two plugin commands below, then asking for a README">

```
/plugin marketplace add maximjsx/ultimate-readme-skill
/plugin install ultimate-readme@ultimate-readme-skill
```

Any agent the [skills CLI](https://skills.sh) supports (Claude Code, Cursor, Codex and others):

```
npx skills add maximjsx/ultimate-readme-skill
```

Or copy `plugin/skills/ultimate-readme` into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project). On claude.ai, zip `plugin/skills/ultimate-readme` and upload it under Settings > Capabilities > Skills.

Then ask for it the way you would ask a person: "write a README for this", "redesign the README", "make my profile README".

<details>
<summary>Files</summary>

- [`SKILL.md`](plugin/skills/ultimate-readme/SKILL.md): collecting facts, sizing, choosing a direction, writing without the AI look
- [`references/toolbox.md`](plugin/skills/ultimate-readme/references/toolbox.md): readme-art parameters, badge sources, Mermaid and layout patterns, loaded only while writing

</details>

<div align="center">
<br>
<sub>For Java code itself, see <a href="https://github.com/maximjsx/ultimate-java-skill">ultimate-java</a> | MIT license</sub>
</div>

<img width="100%" src="assets/footer-waves.svg" alt="">
