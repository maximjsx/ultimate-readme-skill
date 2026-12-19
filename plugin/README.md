![ultimate-readme, a Claude skill](assets/banner.png)

**Claude designs a GitHub README for the one project in front of it, with its own colors, banner, badges and diagrams.**

Ask an AI for a README and you get the same page as everyone else: an emoji on every heading, a "Why X?" section, six bullets that each start with a bold label, a wall of badges in five colors. With this skill Claude designs the page for your project instead.

## Same project, same prompt

| Without the skill | With ultimate-readme |
|---|---|
| ![A plain README with default badges and a long table of contents](assets/before.jpg) | ![The same project with a pastel banner, matching badges and a table of cosmetics](assets/after.jpg) |

The left page could belong to any project. The right one took its palette from the subject and put the features in a table. Wardrobe is a made-up project for this comparison.

## Pages it wrote

| | |
|---|---|
| ![README of FancyPhysics](assets/fancyphysics.jpg) | ![README of HologramLib](assets/hologramlib.jpg) |
| The author's own logo kept as the hero | Two badge rows and a table of contents for a big library |
| ![README of SimpleMobRide](assets/simplemobride.jpg) | ![README of Tempest](assets/tempest.jpg) |
| Screenshots instead of a feature list | Storm colors for a weather project, the events as a table |

FancyPhysics, HologramLib and SimpleMobRide are real projects. Tempest was a test prompt.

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
