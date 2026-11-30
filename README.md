<div align="center">

<img width="760" src="assets/banner.svg" alt="ultimate-readme">

**A Claude skill that designs the README for the one project in front of it.**

[![Agent Skill](https://img.shields.io/badge/agent_skill-Claude-cf556c?style=flat&logo=claude&logoColor=white)](https://agentskills.io)
[![Images](https://img.shields.io/badge/images-readme--art-ff8177?style=flat)](https://github.com/maximjsx/readme-art)
[![License](https://img.shields.io/badge/license-MIT-fcb69f?style=flat)](LICENSE)

<a href="#install"><img height="52" src="assets/button-install.svg" alt="Install"></a>
<a href="examples"><img height="52" src="assets/button-examples.svg" alt="Examples"></a>

</div>

It reads the code, the manifest, `git tag`, the changelog and the store pages before it writes a word, then decides how much page the project deserves. A two-command plugin gets one screen of Markdown. A library with releases, users and a Discord gets a banner, buttons, a badge row, a diagram and a table of contents. Palette, font and hero come from the project itself, so two READMEs from the skill don't look alike.

Nothing on the page is made up. A link, number or screenshot it could not find is left out, and the reply tells you what to add.

## With and without

Tempest is a made-up weather plugin. Same code, same prompt, Claude without the skill on the left, with it on the right.

<table>
  <tr>
    <th>Without</th>
    <th>With ultimate-readme</th>
  </tr>
  <tr>
    <td><a href="examples/tempest-without-skill"><img src="assets/example-tempest-without-skill.jpg" alt="Tempest README without the skill"></a></td>
    <td><a href="examples/tempest"><img src="assets/example-tempest.jpg" alt="Tempest README with the skill"></a></td>
  </tr>
</table>

The left one has the usual habits: `·` separators, "Vanilla weather is a sky texture. Tempest..." framing, a bold label on every row, `---` under the header. The right one picked a stormy palette from the subject, drew its headings in the same colors and explains the weather with a table instead of adjectives.

## Examples

First screens of READMEs the skill wrote. FancyPhysics, HologramLib, SimpleMobRide, PassengerAPI and FancyDamageIndicator are real plugins, written from their repositories; Wardrobe was a test prompt like Tempest. Click one for the whole page.

<table>
  <tr>
    <td width="33%"><a href="examples/fancyphysics"><img src="assets/example-fancyphysics.jpg" alt="FancyPhysics"></a></td>
    <td width="33%"><a href="examples/hologramlib"><img src="assets/example-hologramlib.jpg" alt="HologramLib"></a></td>
    <td width="33%"><a href="examples/wardrobe"><img src="assets/example-wardrobe.jpg" alt="Wardrobe"></a></td>
  </tr>
  <tr>
    <td align="center"><sub>The author's own logo kept as the hero, the GIF right under it</sub></td>
    <td align="center"><sub>Two badge rows and a table of contents for a big library</sub></td>
    <td align="center"><sub>Pastel palette, one sequence diagram of the packet flow</sub></td>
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

## How it decides

| Step | What happens |
|---|---|
| Collect | Code, manifest, tags, changelog, existing README, store and registry pages, every link you give it. The code wins over an outdated README. |
| Size | One screen for a tiny tool, a full page for a public one, table of contents and stats only for a flagship. |
| Direction | Palette, font, hero, heading style and one signature element, chosen from the project and never the last README's combination. |
| Write | Features as short bullets, a table, a paragraph or pictures, depending on what they are. No hype words, no emoji headings. |
| Check | Every URL resolves, every number is live, every code sample uses real names. |

Banners, headings, buttons and particles come from [readme-art](https://github.com/maximjsx/readme-art), badges from shields.io. The toolbox knows where the numbers live for npm, PyPI, crates.io, Docker Hub, Maven Central, JitPack, Modrinth, SpigotMC, Hangar and bStats.

## Install

Claude Code:

```
/plugin marketplace add maximjsx/ultimate-readme-skill
/plugin install ultimate-readme@ultimate-readme-skill
```

Or copy `skills/ultimate-readme` into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

claude.ai: zip `skills/ultimate-readme` and upload it under Settings > Capabilities > Skills.

Other tools: load the folder if they support [Agent Skills](https://agentskills.io), otherwise paste `SKILL.md` into `AGENTS.md`.

Then ask for it the way you would ask a person: "write a README for this", "redesign the README", "make my profile README". Hand it what it can't find on its own, like a showcase video or a Discord invite.

<details>
<summary>Files</summary>

- [`SKILL.md`](skills/ultimate-readme/SKILL.md): collecting facts, sizing, choosing a direction, writing without the AI look
- [`references/toolbox.md`](skills/ultimate-readme/references/toolbox.md): readme-art parameters, badge sources, Mermaid and layout patterns, loaded only while writing

</details>

<div align="center">
<br>
<sub>For Java code itself, see <a href="https://github.com/maximjsx/ultimate-java-skill">ultimate-java</a> | MIT license</sub>
</div>
