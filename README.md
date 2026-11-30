# Daniel Wyatt's Portfolio

A React and TypeScript portfolio built with Vite and hosted on GitHub Pages.

## Local Development

Use Node.js 26 LTS (`nvm use` if you use nvm), then run:

```sh
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). `npm start` also starts the dev server.

- `npm test` runs the Vitest suite once.
- `npm run typecheck` checks the TypeScript source.
- `npm run lint` runs ESLint.
- `npm run build` writes the static site to `dist/`.
- `npm run preview` serves `dist/` locally to inspect a production build.

For Docker-based development, run `docker build -t daniel-portfolio .` and then
`docker run --rm -p 5173:5173 daniel-portfolio`.

## GitHub Pages

In **Settings > Pages > Build and deployment**, set **Source** to **GitHub Actions**.
The [Pages workflow](.github/workflows/deploy.yml) runs on pushes to `master` and can also be started manually. It runs the checks on Node 26 and builds using the GitHub Pages base path, so the same workflow supports a custom domain or a repository subpath. No Node server runs on GitHub Pages.

The build produces directory indexes for `/`, `/projects/`, `/about/`, and `/contact/`, so direct visits and reloads need no server rewrites. To reproduce a project-site build locally, use `npm run build -- --base=/personal-profile-react/`.

## Content

Update company and contact links in [src/config.ts](src/config.ts), work history in [src/components/Pages/Projects/projects.json](src/components/Pages/Projects/projects.json), and the locally bundled portrait in [public/img/daniel-headshot.webp](public/img/daniel-headshot.webp). A project can omit its URL when it no longer has a public site.
