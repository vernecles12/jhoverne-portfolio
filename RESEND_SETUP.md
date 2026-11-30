# Resend contact form setup

This repository's contact form uses the Next.js server route at `app/api/contact/route.ts`. The browser posts the visitor's name, email, and message to `/api/contact`; the server sends the email through Resend. The recipient is `vhaniemorcilla4785@gmail.com`, and replies go to the visitor's email address.

## Environment variable

Create a Resend API key, then copy `.env.example` to `.env.local` and set:

```dotenv
RESEND_API_KEY=re_your_real_api_key
```

Keep the real key only in the ignored `.env.local` file or in Vercel's encrypted Environment Variables. Do not place it in `NEXT_PUBLIC_*` variables, browser code, screenshots, or Git commits. Restart `npm run dev` after changing `.env.local`.

For Vercel, open the portfolio project → Settings → Environment Variables, add `RESEND_API_KEY`, select the environments to use, and redeploy. The Vercel account currently needs a project connected to this repository before that setting can be applied there.

## Sender domain

The API route sends from:

```text
Jhoverne Morcilla <website@jhoverneportfolio.com>
```

Verify `jhoverneportfolio.com` in the Resend dashboard before expecting production messages to deliver. If Resend has not verified the domain, its API may reject the sender address.

## Resend DNS records

These are the DNS records supplied for `jhoverneportfolio.com`:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| TXT | `resend._domainkey` | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDSONZLuQ8W0LtaMDXFVIpNGZYyoGytRYBhF+vAW8CMSld7Mz8wCPimJkJL2or/nTIEjCYwuHppt6Zv08YSMsmcWOwPieqprveQYX/UimjDt67XesaEQlv6Edo2d4WYZq5SBrf1Vb29eH7sP1WHI9zK0C6afjX0I+4o3LoEnISAYQIDAQAB` | Auto |
| CNAME | `rsend` | `rsend-apne1.forge.rmta.net` | Auto |
| CNAME | `send` | `send.forge.rmta.net` | Auto |
| TXT | `_dmarc` | `v=DMARC1; p=none;` | Auto |

The four records were saved in the Vercel DNS zone for `jhoverneportfolio.com`. Vercel's domain configuration still reports that active nameserver delegation is pending. The domain must use Vercel's assigned nameservers at the registrar for the Vercel zone to be publicly authoritative:

```text
ns1.vercel-dns.com
ns2.vercel-dns.com
```

Before changing nameservers, make sure any existing website records and email records (especially MX and SPF) have been copied into the Vercel zone. Do not replace the zone or delete unrelated records.

## Local test

1. Set `RESEND_API_KEY` in `.env.local`.
2. Confirm the sender domain is verified in Resend.
3. Run `npm install` and `npm run dev`.
4. Submit the form in both Portfolio and Recruiter views.
5. Confirm the success message appears and the recipient inbox receives the email. Use Reply to check that the reply-to address is the visitor's email.

The form validates input on the server and includes a hidden honeypot field. Do not show a success message for a failed API request.
