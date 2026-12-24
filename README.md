# MoonPlay Team website

The official MoonPlay Team website is built with Next.js, TypeScript, Tailwind CSS, Motion for React and Fumadocs. It is designed for static export and Cloudflare Pages.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static site is generated in `out`.

The documentation in `content/docs` is sourced from the [MoonPlay Team GitBook](https://moonplay-team.gitbook.io/moonplay-team). Run `npm run import` to refresh it; that command replaces the local documentation content and its downloaded assets.
