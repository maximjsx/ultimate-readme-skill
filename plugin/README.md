# Ultimate README

**Claude designs a GitHub README for the one project in front of it, with its own colors, banner, badges and diagrams.**

Ask an AI for a README and you get the same page as everyone else: an emoji on every heading, a "Why X?" section, six bullets that each start with a bold label, a wall of badges in five colors. With this skill Claude designs the page for your project instead.

## Same project, same prompt

Wardrobe is a made-up project for this comparison. Open both pages side by side: [without the skill](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/wardrobe-without-skill) and [with ultimate-readme](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/wardrobe).

| Without the skill | With ultimate-readme |
|---|---|
| Default badges in mixed colors | Badges in the palette of the banner |
| A table of contents on a short page | The first screen says what it is and how to get it |
| A bold label on every bullet | The features in one table |
| Could belong to any project | Pastel colors taken from the subject |

## Pages it wrote

| Page | What it did there |
|---|---|
| [FancyPhysics](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/fancyphysics) | Kept the author's own logo as the hero |
| [HologramLib](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/hologramlib) | Two badge rows and a table of contents for a big library |
| [SimpleMobRide](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/simplemobride) | Screenshots instead of a feature list |
| [PassengerAPI](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/passengerapi) | The problem it solves before any code |
| [Tempest](https://github.com/maximjsx/ultimate-readme-skill/tree/main/examples/tempest) | Storm colors for a weather project, the events as a table |

Tempest was a test prompt, the others are real projects.

## How it works

| Step | What happens |
|---|---|
| Collect | Claude reads the code, the release tags, the old README and every link you give it. |
| Size | A small tool gets one clean screen, a big library gets banners, diagrams and a table of contents. |
| Direction | Palette, font, hero and one signature element come from the project. |
| Write | Short features, plain words, no hype and no emoji headings. |
| Check | Every link, number and feature on the page is one it found. |

When you already have a README, Claude keeps what is good and tells you what it dropped and why. Whatever only you have, like a showcase video, it asks you for.

## Try it

- "Write a README for this project"
- "Redesign the README, but keep my banner"
- "Make my GitHub profile README"

It works for any language and any kind of project.

## What it connects to

Banners, title text, headings and buttons come from [readme-art](https://github.com/maximjsx/readme-art) as plain image URLs, so there is no image model and no image generation cost. Badges come from [shields.io](https://shields.io). Both services receive what the image shows (project name, tag, colors) in the URL. The details are in the [privacy policy](https://github.com/maximjsx/ultimate-readme-skill/blob/main/PRIVACY.md).

More examples and the source are on [GitHub](https://github.com/maximjsx/ultimate-readme-skill). MIT license.
