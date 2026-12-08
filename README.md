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

Copy `.env.example` to `.env.local` and enter approved HTTPS GitHub and LinkedIn links. Leave missing links blank. Profile and repository URLs are configured at build time. The site omits links that are missing or use an unexpected host.

## Content and publication

`app/content.mjs` contains project descriptions. The home page separates independent demos, professional work, and self-reported credentials. Before publishing, confirm approval for the public personal details, check credential spelling against the certificate, and set the confirmed public repository and profile URLs. This source omits private contact information and the resume.
