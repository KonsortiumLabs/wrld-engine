# WRLD Engine Launch Brief

## Core Thesis

WRLD Engine is the white-label version of the Soire World premise: a configurable membership, quests, proof, rank, and event/community operating system that can be repackaged for brands, private communities, creators, clubs, venues, and cultural networks.

The immediate move is not to rebuild Soire World. The immediate move is to extract the reusable engine from Soire, keep Soire as the first proof-of-concept vertical, and sell WRLD Engine as the infrastructure behind it.

## Product Positioning

WRLD Engine helps organizations launch their own branded world: members, applications, proofs, ranks, drops, event access, notifications, and admin review workflows in one system.

Short version:

> Launch a branded member world in days, not months.

What buyers are really buying:

- A status and access layer for their community
- A lightweight CRM for applicants, members, and admins
- A proof and contribution system
- A branded hub that feels custom without requiring custom software
- Event, drop, and notification workflows
- An operating system for turning audience into participation

## Initial Buyer Profiles

1. Private member communities
2. Event brands and nightlife groups
3. Creator-led paid communities
4. Culture, fashion, music, and art collectives
5. Local clubs, pop-ups, and venue networks
6. Startup communities and accelerators

The first sales target should be buyers who already have demand but are managing access, applications, announcements, and status manually through forms, spreadsheets, Discord, email, or DMs.

## MVP Modules

The white-label MVP should expose these modules as configurable primitives:

- Brand shell: logo, domain, colors, copy, welcome flow
- Applications: custom intake fields, status tracking, admin review
- Member hub: profile, rank, status, active tasks, announcements
- Proof submissions: submit evidence, attach links/files, admin approve/reject
- Ranks and reputation: configurable levels, thresholds, labels, perks
- Notifications: admin alerts, member updates, email/event triggers
- Admin console: applicant queue, member list, proof review, rank controls
- Public/private pages: landing page, login, callback, member-only hub

Do not overbuild marketplace, payments, analytics, or no-code configuration yet. Those are second-wave modules after the first paid deployment proves what customers actually need.

## Packaging

### Starter

For small communities that want a branded hub quickly.

- Hosted branded web app
- Application form
- Member hub
- Manual admin approval
- Basic email notifications
- One custom domain

### Pro

For communities with real operations.

- Everything in Starter
- Proof submissions
- Ranks and perks
- Admin notification center
- Configurable copy and statuses
- Priority launch support

### Partner

For brands that want a more bespoke deployment.

- Everything in Pro
- Custom flows
- Data migration
- Advanced automations
- Dedicated environment if needed
- Retainer or annual contract

## Technical Direction

The important architectural split is:

- Soire World: one branded customer implementation
- WRLD Engine: reusable product core

Recommended extraction order:

1. Move brand-specific strings, colors, domains, ranks, and email copy into tenant config.
2. Rename internal generic concepts away from Soire-specific language where possible.
3. Add a tenant/project table or config layer before adding deep multi-tenancy.
4. Keep one deployment per early customer if that is faster and safer.
5. Only build full shared multi-tenant infrastructure after 2-3 paid deployments validate common requirements.

Early-stage white label can be operationally simple:

- One codebase
- One Supabase project per customer or environment
- One Vercel project per branded deployment
- Shared reusable modules
- Config file or database-backed tenant config

That is less elegant than full SaaS multi-tenancy, but it gets paid pilots live faster and reduces blast radius.

## Brand System

Domain:

- `wrldengine.com` should be the product/company domain.
- Customer worlds can live on customer domains or subdomains.
- Soire World stays a flagship example and case study.

Naming:

- Company/Product: WRLD Engine
- Customer instances: worlds
- Core concept: launch your world
- Admin concept: operate your world
- Member concept: enter the world

Suggested pages:

- `/` product landing page
- `/demo` interactive demo or Soire case-study walkthrough
- `/pricing` simple package framing
- `/start` lead capture form
- `/admin` internal/admin access

## Immediate Website Copy

Headline:

> Launch your own branded member world.

Subhead:

> WRLD Engine gives communities, brands, and event operators the software layer for applications, member access, proofs, ranks, drops, and admin workflows.

Primary CTA:

> Start a world

Secondary CTA:

> See the Soire World example

Proof line:

> Built from the engine behind Soire World.

## 7-Day Execution Plan

### Day 1: Product Decision

- Decide the first customer profile to sell to.
- Decide whether the first offer is Starter, Pro, or Partner.
- Pick the launch price and setup fee.
- Write the one-page product pitch.

### Day 2: Brand and Landing

- Put up `wrldengine.com`.
- Create a focused landing page with lead capture.
- Show Soire World as the working example.
- Add a short "built for" buyer list.

### Day 3: Codebase Audit

- Identify every Soire-specific constant, route, copy block, rank, and domain reference.
- Split brand config from engine logic.
- Mark what must be tenant-configurable for customer one.

### Day 4: White-Label Config

- Create a `worldConfig` or equivalent config layer.
- Move logo/name/colors/copy/ranks/emails/domains into config.
- Confirm Soire still works from config.

### Day 5: Demo Instance

- Create a neutral WRLD demo world.
- Seed it with sample applications, proofs, ranks, and announcements.
- Build a short admin walkthrough.

### Day 6: Sales Motion

- Build a list of 25 qualified prospects.
- Send direct outreach with the Soire example and WRLD framing.
- Offer a fast private pilot.

### Day 7: Pilot Close

- Convert one prospect into a paid implementation or signed pilot.
- Capture their required config.
- Launch them as a separate deployment before generalizing further.

## First Engineering Checklist

- Add a central brand/world config module.
- Replace hardcoded Soire labels with config references.
- Normalize rank definitions into config or database rows.
- Make email sender/copy configurable.
- Make redirect URLs and callback domains environment-driven.
- Confirm admin notification routes do not assume a single brand.
- Keep database migrations generic where possible.
- Add seed data for a WRLD demo world.
- Document the new deployment steps for a customer world.

## First Sales Checklist

- Landing page live
- Lead form connected
- Demo world available
- Soire World case study link
- One-page PDF or web pitch
- Pricing floor decided
- Pilot agreement template
- Outreach list
- Loom walkthrough

## Open Decisions

- Is WRLD Engine sold as setup-fee-plus-monthly, annual SaaS, or implementation retainer?
- Do early customers get separate Supabase/Vercel projects or shared tenancy?
- Does Soire World become a public case study immediately or stay semi-private?
- What is the first target vertical: nightlife/events, private communities, creators, or local clubs?
- What is the minimum price that makes support and customization worth it?

## Recommended Default Decisions

- Sell the first 3 customers as Partner pilots.
- Charge a setup fee plus monthly hosting/support.
- Use separate deployments per customer.
- Keep WRLD Engine product site simple and conversion-focused.
- Use Soire World as the flagship proof.
- Defer full multi-tenant SaaS until customer patterns repeat.

