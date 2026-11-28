# goog-cli-site

The website for [goog](https://github.com/SainyTK/goog-cli), the open-source CLI for Google Workspace, served at [goog.sainytk.com](https://goog.sainytk.com).

Built with Next.js, shadcn/ui, Tailwind CSS and Motion.
The terminal and Google Workspace demos are drawn in HTML and animated from scripted timelines in `src/constants/demos`.

## Develop

```sh
pnpm install
pnpm dev
```

## Check

```sh
pnpm lint
pnpm format
```

## Build

```sh
pnpm build
```

The site is a static export, written to `out/`.
Pushing to `main` builds it and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.
