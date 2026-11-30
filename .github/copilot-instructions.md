# Repository instructions

- This is the Next.js App Router portfolio for Jhoverne Morcilla.
- The shared contact form is in `app/page.tsx` and appears in both Portfolio and Recruiter views.
- The contact form must send through the server-only `app/api/contact/route.ts` endpoint. Do not replace it with a client-side Gmail URL or direct browser call to Resend.
- Keep `RESEND_API_KEY` server-only. Never use a `NEXT_PUBLIC_` prefix for it or commit a real key.
- The contact route sends to `vhaniemorcilla4785@gmail.com` from `website@jhoverneportfolio.com`; it sets the visitor's address as `reply_to`.
- DNS records, domain verification, and environment setup are documented in `RESEND_SETUP.md`. Read that file before changing the mail flow.
- Keep the form's submitting, success, and error states accessible, and ensure the button is disabled while a request is in progress.
- After changes, run `npm run lint` and `npm run build` when the local environment is available.
