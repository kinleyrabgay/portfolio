# Portfolio

A minimal, editorial portfolio built with Next.js 16 (App Router), Tailwind CSS v4,
shadcn/ui and Sanity as the CMS.

## Structure

```
src/
  app/            routes - /, /projects, /experience, /stack, /blog, /blog/[slug],
                  /api/revalidate, sitemap.xml, robots.txt, opengraph-image
  components/     layout primitives, sections and UI
  content/
    api.ts        the only module pages read content from
    site.ts       placeholder content + shared types
  sanity/         read-side client, queries and fetch helper
studio/           Sanity Studio - schemas and desk structure
```

Content flows one way: **Studio → Sanity → `content/api.ts` → pages**.
Anything not yet authored in Sanity falls back to the placeholders in
`content/site.ts`, so the site always renders.

## Running it

```bash
npm run dev        # the site, on http://localhost:3000
npm run studio     # the Studio, on http://localhost:3333
```

The Studio is a separate workspace on purpose: Sanity ships raw TypeScript under
its `development` export condition, which Turbopack will not compile out of
`node_modules`. Keeping it out of the Next app also keeps the Studio bundle off
the public site.

## Environment

`.env.local` (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project id |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name |
| `NEXT_PUBLIC_SANITY_API_VERSION` | API date pin |
| `SANITY_REVALIDATE_SECRET` | Shared secret for the publish webhook |

## Publishing changes instantly

Pages revalidate every 60s. For instant updates, add a webhook at
**sanity.io/manage → API → Webhooks**:

- URL: `https://<your-domain>/api/revalidate`
- Trigger on: create, update, delete
- Secret: the value of `SANITY_REVALIDATE_SECRET`

Each publish revalidates only the tag for that document type.

## Design system

- Measure: `max-w-3xl`, generous vertical rhythm (`py-14`/`py-16` per section)
- Headings: `text-title`, light weight, tight tracking
- Motif: 1px dashed hairlines on chips, cards and dividers
- Theme: light/dark via `next-themes`, swapped with a View Transition sweep
- Tokens: `--ink`, `--surface`, `--hairline` alongside the shadcn palette

## Sites for sale and subdomains

Every listing under **Studio > Sites for Sale** gets its own address:
`<slug>.kinleyrabgay.com`. `src/proxy.ts` rewrites any subdomain to
`/preview/<slug>`, which shows that site's live demo (its `Demo URL`) full
screen with a buy bar. `www.` redirects to the bare domain.

Buying uses the listing's `Checkout URL` (Gumroad, Lemon Squeezy, Stripe
Payment Link...). Leave it empty and the button opens an email enquiry.

Setup on Vercel:

1. Add `kinleyrabgay.com` and `*.kinleyrabgay.com` to the project's domains.
   Wildcard domains need the domain's nameservers pointed at Vercel
   (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
2. Set `NEXT_PUBLIC_ROOT_DOMAIN=kinleyrabgay.com` (it is also the default).
3. Deploy each site you sell separately and paste its URL into `Demo URL`.
   The demo must allow being framed (no `X-Frame-Options: DENY` on it).

Locally, `http://lumen.localhost:3000` previews the `lumen` listing.

## Seeding content

`studio/seed/*.ndjson` holds real documents ready to import, for example:

```bash
cd studio && npx sanity dataset import seed/drinlen.ndjson --dataset production --replace
```

Image paths in seed files are absolute `file://` paths from the machine that
wrote them; regenerate them if you import from elsewhere.

## Blueprint mode

Press `B` (or the nav button) to outline every component marked with
`data-bp="Name"`. Add the attribute to new components to include them.
