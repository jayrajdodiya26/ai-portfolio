# Jayraj Dodiya’s AI portfolio

A Next.js portfolio covering enterprise engineering experience, applied AI learning, and three independent n8n workflow demos. All demo data lives with the individual project repositories.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm test
npm run dev
```

Open <http://127.0.0.1:3000>. Run `npm run build` to generate the static site in `out/`. Serve that directory with a static host to preview a production build.

## Add verified links

Copy `.env.example` to `.env.local` and enter approved HTTPS GitHub and LinkedIn links. The GitHub profile and the three demo repositories are linked by default. Set build-time overrides if those URLs change. LinkedIn appears when a URL is configured. Links with an unexpected host are omitted.

## Content and publication

`app/content.mjs` contains project descriptions. The home page separates independent demos, professional work, and the Anthropic credential, which links to its public Credly verification page. This source omits private contact information and the resume.

## Interactive workflow demos

The three project pages run synthetic examples in the browser. They need no credentials or backend. The original n8n workflows and their local run screenshots are linked separately.

To refresh the browser logic and screenshots, check out the three demo repositories as siblings of this repository and run `node scripts/sync-demos.mjs`. This snapshots selected workflow code and fixtures as normal JavaScript modules. Builds and deployments use the checked-in snapshots.
