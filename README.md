# WHYDesigns portfolio

The portfolio of Wilson Yu, live at [www.whydesigns.co](https://www.whydesigns.co).
Built with Next.js, TypeScript, and CSS Modules. Content is edited in Keystatic.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install     # once, and again whenever package.json changes
npm run dev
```

- Site: http://localhost:3000
- Editor: http://localhost:3000/keystatic (only works on your computer, never on the live site)

## Change words, images, and projects

1. Run `npm run dev` and open the editor.
2. Make your change and press Save. Keystatic writes it to `content/` and `public/`.
3. Commit and push. Vercel rebuilds the live site.

Tips:

- **Descriptions matter.** Fill in the description for every image and video. Screen readers read it aloud.
- **Images:** under about 500 KB. The site resizes them for each screen.
- **Videos:** MP4, under about 3 MB, with a JPG poster image.
- **Homepage projects:** give a project a **Home page position** from 1 to 5, a **Question** (it finishes "Why ..."), and two colors.
- **Colors:** type a hex code like `#FFEC01`. Text turns black or white by itself. Check that the accent is easy to read on the background.
- **Full-color case study:** turn it on inside the project, then add picture, split, cards, or notes sections and drag them into order.
- **Bold color in a heading:** put `**two stars**` around the words.
- **Moving clips on the homepage:** a silent MP4 under about 250 KB, a few seconds long. The full video stays on the Creative page.
- A project appears once **Published** is checked. It gets its own page once it has a **Brief**.

## Where things live

| Folder | What is in it |
| --- | --- |
| `app/(site)/` | One folder per page, plus the shared layout |
| `app/(keystatic)/`, `app/api/` | The editor. Blocked on the live site |
| `app/globals.css` | Colors, type sizes, spacing, and base styles |
| `components/layout/` | Header and phone menu, footer, next-project band |
| `components/home/` | Homepage: the project takeover and the moving row of emails and ads |
| `components/story/` | Full-color case studies (all five projects) |
| `components/work/` | Project cards and case study pages |
| `components/creative/` | Creative page and video player |
| `components/ui/` | Shared pieces: filter bar, images, zoom, text |
| `content/` | The words, written by Keystatic |
| `data/` | TypeScript types that describe the content |
| `lib/` | Reads `content/` and hands it to the pages |
| `public/` | Images, videos, and the resume |
| `keystatic.config.ts` | The forms you see in the editor |
| `next.config.ts` | Redirects from the old site, image settings |

## Before you push

```bash
npm run lint
npm run build
```

## Things to know

- **Phone layout starts at 800px.** That number is in the CSS files and in `components/layout/Nav.tsx`. Change them together.
- **Menu speed:** `--open-time` and `--close-time` in `components/layout/Nav.module.css`.
- **Image `sizes`:** each image says how wide it appears, so phones don't download desktop files. If you change a column layout, update the `sizes` next to it.
- **Accessibility:** the site aims for WCAG 2.2 AA. Keep focus outlines visible, tap targets at least 44px where possible, and check new pages with the keyboard.
