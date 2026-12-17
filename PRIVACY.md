# Privacy

ultimate-readme is a set of instructions for Claude. It contains no code, runs nothing on its own and collects no data.

## What leaves your machine

When Claude adds images or badges to a README, it builds image URLs for two public services and may fetch them to check that they work:

- [art.maximjsx.com](https://art.maximjsx.com) ([readme-art](https://github.com/maximjsx/readme-art), open source) for banners, headings, buttons, dividers and terminal images. The URL holds what the image shows: the project name, a short tag or subtitle, the commands and output of a terminal image, colors, a theme, and optionally the URL of a public screenshot or logo.
- [img.shields.io](https://shields.io) for badges. The URL holds the project's public identifiers, such as the GitHub repository or package name.

The same URLs end up in the README, so anyone who views the README loads them too. Put nothing in a README you would not publish.

## What the services keep

readme-art has no database, accounts, cookies or analytics and stores no request. It runs on Vercel, whose platform keeps short-lived request logs (hours to days, depending on the plan) and caches generated images on its CDN. shields.io is run by its own maintainers under [its own privacy policy](https://shields.io/privacy).

## Contact

Questions: [open an issue](https://github.com/maximjsx/ultimate-readme-skill/issues).
