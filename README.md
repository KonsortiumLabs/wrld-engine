# WRLD Engine Website

Production-ready website for `wrldengine.com`, built with Next.js, TypeScript, and a configurable content layer.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy To Vercel

1. Create or open a GitHub repo for this project.
2. Push this code to GitHub.
3. Go to [vercel.com](https://vercel.com), choose **Add New Project**, and import the repo.
4. Use the default settings. Vercel should detect Next.js automatically.
5. Click **Deploy**.

## Connect `wrldengine.com`

1. In Vercel, open the WRLD Engine project.
2. Go to **Settings → Domains**.
3. Add `wrldengine.com`.
4. Also add `www.wrldengine.com` if you want the www version to work.
5. Vercel will show DNS records to add at the place where you bought the domain.

Typical DNS records:

```text
A      @      76.76.21.21
CNAME  www    cname.vercel-dns.com
```

Add those records inside your domain registrar's DNS settings. The registrar is the company where you bought `wrldengine.com`.

## Test The Domain

After saving DNS records, wait a few minutes. Sometimes it can take a few hours.

Then test:

```text
https://wrldengine.com
https://www.wrldengine.com
```

In Vercel, the domain should eventually show as valid with HTTPS enabled.

## Form Setup

The inquiry form works without setup by logging submissions in Vercel function logs. For real email delivery, use Resend:

1. Create a Resend account.
2. Verify a sending domain or sender email.
3. Add these environment variables in Vercel under **Settings → Environment Variables**:

```text
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=hello@wrldengine.com
CONTACT_FROM_EMAIL=WRLD Engine <hello@wrldengine.com>
```

Redeploy after adding environment variables.

## Update Payment Links

Open [src/config/site.ts](/src/config/site.ts) and update:

```ts
payments: {
  starterDepositUrl: "",
  activationDepositUrl: "",
  customWrldInquiryUrl: "",
  discoveryCallUrl: "",
}
```

If a URL is empty, that button routes to the inquiry form. If a URL is filled, the button uses that link.

## Update Copy, Pricing, Links

Most business content lives in [src/config/site.ts](/src/config/site.ts).

Page section copy lives in [app/components](/app/components).

The visual style lives in [app/globals.css](/app/globals.css).

## Optional Analytics

Add these in Vercel environment variables if you want tracking:

```text
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=000000000000000
```

The form fires:

- Google Analytics event: `generate_lead`
- Meta Pixel event: `Lead`

## QA Commands

```bash
npm run lint
npm run typecheck
npm run build
```
