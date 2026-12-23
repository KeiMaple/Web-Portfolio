# Web Portfolio

Pixel-art personal portfolio built with HTML and Tailwind CSS. It showcases CTF competition results, projects, leadership roles and skills, styled like a retro game menu in beige, brown and pink with sakura blossoms.

**Live site:** _add your Vercel or GitHub Pages link here_

## Sections

- **Hero:** intro, photo and CTF stats
- **Competitions & wins:** Raijin CTF 2026, ASEAN StarQuest CTF, Figma [CTRL+CREATE], SIKAPTala
- **Projects:** Bakery Management App, org merch shop page
- **Leadership:** student council and Programmers' Den roles
- **Inventory:** skills, certifications and education
- **Contact:** email, LinkedIn and GitHub

## Built with

- HTML
- [Tailwind CSS](https://tailwindcss.com) v3, compiled to `styles.css`
- Google Fonts: Pixelify Sans, Press Start 2P, Nunito
- Hand-made pixel-art SVGs and a GIF in `assets/`

## Run it

No build step is needed. Keep `index.html`, `styles.css` and the `assets/` folder together, then open `index.html` in a browser. An internet connection is needed for the fonts.

## Edit the styles

Colors, fonts and the pixel shadow are defined in `tailwind.config.js`. The shared `.btn`, `.card`, `.tag` and `.chip` styles are in `input.css`. After editing either file or the classes in the HTML, rebuild the CSS (requires Node.js):

```bash
npm install -D tailwindcss@3
npx tailwindcss -i input.css -o styles.css
```

Don't edit `styles.css` by hand, because it is overwritten on rebuild.

## Accessibility

- Semantic landmarks (`nav`, `header`, `main`, `footer`) and real links
- Decorative images have empty `alt` text
- Animations are switched off for visitors who prefer reduced motion

## Contact

- Email: kc.florendo0098@gmail.com
- LinkedIn: https://www.linkedin.com/in/kacey-florendo-7461113a9/
- GitHub: https://github.com/KeiMaple
