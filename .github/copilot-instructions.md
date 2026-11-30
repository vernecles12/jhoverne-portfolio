# Repository instructions

- This is the Next.js App Router portfolio for Jhoverne Morcilla.
- The shared contact form is in `app/page.tsx` and appears in both Portfolio and Recruiter views.
- The form must submit to the server-only `app/api/contact/route.ts`; do not use a client-side Gmail compose URL.
- The server route sends with the Resend API using `process.env.RESEND_API_KEY`. Never expose the key to client code or use a `NEXT_PUBLIC_` prefix.
- Resend is intended to be provisioned via the [Vercel Marketplace integration](https://vercel.com/marketplace/resend) for the Vercel project named `jhoverne-portfolio`.
- Keep sender, recipient, and reply-to behavior in sync with `RESEND_SETUP.md`; the sender is `website@jhoverneportfolio.com`, recipient is `vhaniemorcilla4785@gmail.com`, and reply-to is the visitor's email.
- Do not claim the mail flow is production-ready until the Marketplace integration is installed, `RESEND_API_KEY` exists in the project environment, and Resend shows the sender domain as **Verified**.
- DNS delegation for `jhoverneportfolio.com` is currently pending; check `RESEND_SETUP.md` before making DNS changes and preserve unrelated MX/SPF/site records.
- Keep the form's submitting, success, and error states accessible, and ensure the button is disabled while a request is in progress.
- After changes, run `npm run lint` and `npm run build` when the local environment is available.
