# ultimate-readme

A Claude skill that designs the README for the one project in front of it.

Ask an AI for a README and you get the same page as everyone else: an emoji on every heading, a "Why X?" section, six bullets that each start with a bold label, a wall of badges in five colors. With this skill Claude designs the page for your project instead.

It reads the code, the manifest, the tags and the store pages, decides how much page the project needs, and picks a palette, a font and a hero that fit it. A small tool gets one clean screen; a big library gets banners, buttons, diagrams and a table of contents. Every link, number and feature on the page is one it found, and whatever only you have, like a showcase video, it asks you for.

Banners, title text, headings and buttons come from [readme-art](https://github.com/maximjsx/readme-art) as plain image URLs, so there is no image model and no image generation cost. Badges come from [shields.io](https://shields.io). Both services receive what the image shows (project name, tag, colors) in the URL; see [PRIVACY.md](https://github.com/maximjsx/ultimate-readme-skill/blob/main/PRIVACY.md).

It works for any language and knows where badges and numbers come from for npm, PyPI, crates.io, Docker Hub, Maven Central, JitPack, Modrinth, SpigotMC, Hangar and bStats.

Install in Claude Code:

```
/plugin marketplace add maximjsx/ultimate-readme-skill
/plugin install ultimate-readme@ultimate-readme-skill
```

Ask for it the way you would ask a person: "write a README for this", "redesign the README", "make my profile README".

Examples, a before and after, and the full documentation: [github.com/maximjsx/ultimate-readme-skill](https://github.com/maximjsx/ultimate-readme-skill).

MIT license.
