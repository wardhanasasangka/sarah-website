# SarahWebsite

Cute, simple portfolio website for Sarah.

## What changed

- Writing is now the first section.
- `Coins or Companions` is moved to Writing (not Book Reviews).
- Writing cards can open an inline preview (`Read Here`) so visitors see content in-page instead of only raw Google Doc links.

## Run locally

1. Open `index.html` in a browser.
2. Open `editor.html` if you want GUI editing.

## Easiest maintenance options

1. GUI editor (no code): open `editor.html`, make updates in forms, click `Export content.js`, then replace `content/content.js`.
2. Google Docs editing (no code): keep using each item's `driveEditUrl`; Sarah edits in Google Docs and the website reflects changes in those docs.
3. Direct code editing: update `content/content.js` manually if you want full control.

## Content structure

Edit file: `content/content.js`

```js
{
  title: "Section name",
  tone: "writing", // writing | reviews | art | music | other
  icon: "Book",
  items: [
    {
      title: "Item title",
      kind: "doc", // doc | video | image | audio | link
      meta: "Short label",
      description: "One sentence description",
      url: "https://...",
      driveEditUrl: "https://...", // optional
      embedUrl: "https://..." // optional, used by "Read Here"
    }
  ]
}
```

## Best practice for image-rich writing

- Keep writing in Google Docs (easy authoring).
- Add both:
  - `url` -> normal open link (`.../view`)
  - `embedUrl` -> inline preview (`.../preview`)
- This keeps formatting and images while making the site feel like a real portfolio page.

## One-click deploy setup

### GitHub Pages (auto deploy)

Already added:

- `.github/workflows/deploy-pages.yml`
- `.nojekyll`

Steps:

1. Push this folder to a GitHub repo (`main` branch).
2. In GitHub repo settings, enable Pages with source `GitHub Actions`.
3. Every push to `main` deploys automatically.

### Netlify one-command deploy

- Run `deploy-netlify.ps1`
- First run asks for Netlify login once, then deploys production.
