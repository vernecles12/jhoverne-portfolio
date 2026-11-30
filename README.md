# Jhoverne Morcilla — Personal Portfolio

A responsive, single-page Next.js portfolio for an IT student seeking an On-the-Job Training (OJT) opportunity. The content is based on the supplied resume.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production build

```bash
npm run build
npm run start
```

## Customize

- Main page content: `app/page.tsx`
- Styling and responsive layout: `app/globals.css`
- Page title and description: `app/layout.tsx`
- Resume download: replace `public/resume.pdf` with your updated PDF, keeping the same filename or updating the links in `app/page.tsx`.

## Notes

The resume does not contain project descriptions, so the portfolio does not invent project entries or work experience. Add real projects to `app/page.tsx` when you are ready to showcase them.


## VS Code and Git workflow

This repository includes workspace settings for Git auto-fetch and the VS Code merge editor.

1. Open the repository folder in VS Code.
2. Use **Source Control → ... → Pull** (or run `git pull --ff-only origin main`) to update your local `main` branch.
3. Create a feature branch before editing: `git switch -c feature/your-change`.
4. Commit and publish the branch: `git add .`, `git commit -m "Describe your change"`, then `git push -u origin feature/your-change`.
5. Open a pull request on GitHub and review the preview before merging.
6. After the pull request is merged, return to `main` and pull again: `git switch main` followed by `git pull --ff-only origin main`.

For an existing local clone, confirm that `origin` points to this repository with `git remote -v`. Workspace settings enable automatic remote fetching and the three-way merge editor; they do not change GitHub permissions or bypass conflicts.


## Contact form (Resend)

The **Send message** form uses the server-side `/api/contact` route. It sends to `vhaniemorcilla4785@gmail.com` and sets the visitor's email as the reply-to address. The Resend API key is server-only.

1. Install [Resend from the Vercel Marketplace](https://vercel.com/marketplace/resend) for the `Jhoverne` team and the `jhoverne-portfolio` project. The integration provisions `RESEND_API_KEY` in the selected project's Vercel environment.
2. Connect `jhoverneportfolio.com` during the Resend setup and authorize the integration.
3. Wait for the domain to show **Verified** in Resend before sending production mail.
4. Pull the environment into your local development environment with `vercel link` (select `jhoverne-portfolio`) and `vercel env pull .env.local`.
5. Redeploy after the Marketplace integration has added the environment variable.

Important: Vercel currently has `jhoverneportfolio.com` added as a domain/zone, but its domain record reports `boughtAt: null` and no active nameserver delegation. The Marketplace Resend guide lists a Vercel-purchased domain as a prerequisite. If the Marketplace flow does not allow this domain, stop rather than purchasing or transferring it without reviewing the cost and ownership implications. The domain also needs to be delegated to Vercel's assigned nameservers before Vercel-hosted DNS changes are publicly authoritative.

See [RESEND_SETUP.md](./RESEND_SETUP.md) for the current DNS records and exact remaining steps. Never commit the real API key or put it in a `NEXT_PUBLIC_*` variable.
