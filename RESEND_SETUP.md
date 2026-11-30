# Resend contact form setup

This repository's contact form uses the Next.js server route at `app/api/contact/route.ts`. The browser posts the visitor's name, email, and message to `/api/contact`; the server sends the email through Resend. The recipient is `vhaniemorcilla4785@gmail.com`, and replies go to the visitor's email address.

## Install Resend through Vercel Marketplace

1. Open the [Resend Vercel Marketplace integration](https://vercel.com/marketplace/resend).
2. Install it for the `Jhoverne` Vercel team and select the `jhoverne-portfolio` project (the project connected to `vernecles12/jhoverne-portfolio`).
3. When prompted, connect `jhoverneportfolio.com`, choose a plan, and authorize the integration.
4. The integration should create a Resend API key and add it to the selected Vercel project's environment variables as `RESEND_API_KEY`.
5. Open the Resend dashboard and wait until `jhoverneportfolio.com` shows **Verified**.
6. Redeploy the Vercel project after the integration adds the environment variable so the running deployment receives it.

The repository's primary Vercel project ID is `prj_Puoe8ReKikVZDpu9ixT1wCMdd2Ah`. There are other Vercel projects linked to the same GitHub repository; use the project named `jhoverne-portfolio`, not the similarly named `jhoverne-portfolio-ugn4` or `push-deploy`.

### Marketplace/domain prerequisite warning

The official Resend Marketplace setup guide lists a Vercel account/project and a domain purchased through Vercel as prerequisites. In the connected Vercel team, `jhoverneportfolio.com` has been added as a domain with a DNS zone, but its domain metadata currently reports `boughtAt: null`. It appears to be added to Vercel rather than purchased through Vercel. If the Marketplace flow refuses to use it, stop and review the domain's registrar/ownership situation. Do not purchase, transfer, or renew the domain just to get past the setup prompt without explicit approval.

## Environment variable and local development

After the Marketplace install provisions the key, keep it in Vercel's encrypted environment-variable store. Do not paste it into source code, a `NEXT_PUBLIC_*` variable, screenshots, commits, or chat.

For local development, authenticate the Vercel CLI and link this folder to the `jhoverne-portfolio` project, then pull the already-provisioned variables:

```bash
vercel link
vercel env pull .env.local
```

The local `.env.local` file is ignored by Git. Restart `npm run dev` after pulling/changing environment variables. `.env.example` contains only a placeholder and is not a working API key.

## Sender domain

The API route sends from:

```text
Jhoverne Morcilla <website@jhoverneportfolio.com>
```

The domain must show **Verified** in Resend before expecting production delivery. The server uses `RESEND_API_KEY` only; it does not expose the key to browser code.

## Resend DNS records

These are the records supplied for `jhoverneportfolio.com` and saved in the Vercel DNS zone:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| TXT | `resend._domainkey` | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDSONZLuQ8W0LtaMDXFVIpNGZYyoGytRYBhF+vAW8CMSld7Mz8wCPimJkJL2or/nTIEjCYwuHppt6Zv08YSMsmcWOwPieqprveQYX/UimjDt67XesaEQlv6Edo2d4WYZq5SBrf1Vb29eH7sP1WHI9zK0C6afjX0I+4o3LoEnISAYQIDAQAB` | Auto |
| CNAME | `rsend` | `rsend-apne1.forge.rmta.net` | Auto |
| CNAME | `send` | `send.forge.rmta.net` | Auto |
| TXT | `_dmarc` | `v=DMARC1; p=none;` | Auto |

Vercel currently reports no active nameservers for this domain, while its intended nameservers are:

```text
ns1.vercel-dns.com
ns2.vercel-dns.com
```

Set these nameservers at the domain's registrar/current DNS authority if Vercel is to be the authoritative DNS provider. Before changing nameservers, make sure existing website and email records (especially MX and SPF) are also copied into the Vercel zone. Do not replace the zone or delete unrelated records.

## Test the contact form

After the Marketplace integration is installed, the API key is present in Vercel, and Resend shows the domain as **Verified**:

1. Confirm `RESEND_API_KEY` is present in the `jhoverne-portfolio` project's intended Vercel environments (do not reveal its value).
2. Redeploy so the active deployment receives the variable.
3. For local testing, run `vercel env pull .env.local`, then `npm run dev`.
4. Submit the form in both Portfolio and Recruiter views.
5. Confirm the UI shows success only after Resend accepts the message and that the recipient inbox receives it. Use Reply to check that the reply-to address is the visitor's email.

The form validates input on the server and includes a hidden honeypot field. Do not show a success message for a failed API request.
