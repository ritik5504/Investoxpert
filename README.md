# InvestoXpert

A responsive real-estate website prototype built with Next.js App Router, React, and TypeScript. It includes a landing page, a local sample-property search, market and office sections, and contact links.

## Requirements

- Node.js 20.9 or newer
- npm (the repository includes `package-lock.json`)

## Run locally

From the project root:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To stop the development server, press `Ctrl+C` in the terminal where it is running.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run typecheck` | Run TypeScript with `tsc --noEmit`. |
| `npm run build` | Create a production build; Next.js also runs TypeScript validation. |
| `npm run start` | Serve the production build. Run `npm run build` first. |

There is currently no test, lint, or format script in `package.json`.

## How the site is organized

```text
app/
  layout.tsx              Shared HTML shell, Poppins font, metadata, and footer
  page.tsx                Homepage and its content sections
  globals.css             Site-wide styles, grids, and responsive breakpoints
  properties/
    page.tsx              Search-results route
components/
  BrandLogo.tsx           Shared InvestoXpert logo
  FeaturedProjects.tsx    Homepage property cards and client-side filters
  Scroller.tsx            Horizontal event gallery and scroll controls
  SearchPanel.tsx         Buy/Rent/AI search controls
  SectionIcon.tsx         Inline SVG icons used in feature and value sections
  ui.tsx                  Shared image and section-heading components
lib/
  data.ts                 Sample projects and homepage copy/data
public/
  img/                    Logo and local image assets
```

### Homepage (`/`)

The homepage is implemented in `app/page.tsx`. In order, it contains:

1. Hero image, logo, headline, and contact link
2. Property search panel
3. Developer-name strip
4. Filterable featured-project cards
5. City market cards
6. Market insight and award/recognition cards
7. Consultation banner and reasons to choose InvestoXpert
8. Office cards, statistics, and testimonial section
9. Past-event image carousel
10. Property journey steps, company values, and contact/FAQ sections

The homepage is prerendered and revalidated hourly (`export const revalidate = 3600`). Interactive parts are client components: the search tabs, project filters, and event scroller.

### Property search (`/properties`)

The search form in `components/SearchPanel.tsx` submits a GET request to `/properties`. For example:

```text
/properties?mode=Buy&type=Residential&q=gurgaon
```

The route reads its query parameters on the server and filters the sample projects in `lib/data.ts`. The keyword search is a case-insensitive substring match against the project name, location, and developer. The default selection is residential properties for sale.

- **Buy / Residential:** Searches the current sample listings.
- **Rent:** Shows a message that online rental listings are not available.
- **Commercial:** Shows a message that online commercial listings are not available.
- **AI ✦:** Clearly reports that AI-assisted search is not connected.
- **No matches:** Shows an empty state with a link to contact an advisor.

Search data is local and hard-coded. This route is not connected to an inventory system, API, CMS, or database.

## Components and content

- `components/FeaturedProjects.tsx` filters and renders featured cards. Its available categories depend on the tags and dates assigned to each item in `lib/data.ts`; categories with no matching sample listing show an empty message.
- `components/Scroller.tsx` scrolls the event gallery horizontally. Its Previous/Next buttons scroll by one gallery width.
- `components/SectionIcon.tsx` provides decorative vector icons; the SVGs are hidden from assistive technology because they do not convey additional text.
- `components/ui.tsx` provides the shared `Img` helper (local Next.js image) and `Heading` component.
- `lib/data.ts` contains editable arrays for projects, cities, market insights, awards, reasons, offices, statistics, journey steps, company values, and FAQ questions. Most of the homepage is populated from these arrays.
- `app/layout.tsx` sets the document language, shared Poppins font, site metadata, and footer. Update its contact details and footer content if the business information changes.

## Images and logos

The supplied vector brand mark is stored at `public/img/investoxpert-logo.svg` and is displayed by `components/BrandLogo.tsx` in the header and footer. Keep this file's white wordmark on a dark background so it remains legible.

The homepage photos use local assets with a `-clear.jpg` suffix. The names correspond to their usage:

| Filename pattern | Section |
| --- | --- |
| `hero-clear.jpg` | Homepage hero |
| `project1-clear.jpg` … `project4-clear.jpg` | Featured property cards; mapped in `lib/data.ts` |
| `city1-clear.jpg` … `city5-clear.jpg` | City market cards |
| `insight1-clear.jpg` … `insight4-clear.jpg` | Market insight cards |
| `award1-clear.jpg` … `award4-clear.jpg` | Award/recognition cards |
| `consult-clear.jpg` | Consultation banner background (referenced in CSS) |
| `office1-clear.jpg` … `office8-clear.jpg` | Office cards |
| `story1-clear.jpg` … `story4-clear.jpg` | Testimonial section |
| `event1-clear.jpg` … `event4-clear.jpg` | Event carousel |
| `dream-clear.jpg`, `family-clear.jpg`, `team-clear.jpg`, `faq-clear.jpg` | Journey, connection, values, and contact sections |
| `stepA1-clear.jpg` … `stepA3-clear.jpg`, `stepB1-clear.jpg` … `stepB3-clear.jpg` | Journey-step cards |

Use the `Img` helper for content images; use `next/image` directly for specialized cards. When replacing an asset, preserve its filename or update every corresponding reference. The helper expects a name without an extension and resolves it under `/public/img`.

**Prototype content warning:** The replacement photos are stock/representative images, not verified photos of InvestoXpert offices, clients, events, awards, or properties. Confirm rights and replace them with approved, genuine business assets before publishing. Likewise, verify all project prices, dates, developer relationships, award claims, testimonials, addresses, and company statistics against current approved sources. Some older prototype JPGs remain in `public/img`; check that they are unused before removing them.

## Responsive layout

Responsive styles live in `app/globals.css`. The main layout changes at 900px and 700px. Check both breakpoints when editing grids, cards, the search form, or the event scroller. The website has been manually checked at desktop and narrow mobile widths.

## Current prototype limitations

- Property inventory consists of four static residential-sale examples. Search only filters those examples.
- There is no real rental or commercial inventory, AI search integration, account system, backend, database, or CMS.
- The homepage project filters can show no matches when sample data has no corresponding tag/category.
- “View Details,” city exploration, and several contact calls-to-action lead to the contact section; individual project detail pages are not implemented.
- FAQ answers are generic contact prompts, not detailed responses.
- The testimonial area is not connected to video playback. Names, quotations, awards, and business claims should be validated before public use.
- Developer names are displayed as text, not official developer logo files.

## Before launch

1. Replace prototype photos and sample content with approved, current assets and verified information.
2. Connect property search and category filters to a maintained inventory source.
3. Implement the advertised rental, commercial, and AI-search experiences—or remove/disable those options.
4. Add real FAQ answers and working destinations for project details and footer links.
5. Run `npm run typecheck` and `npm run build`, then test the production build on desktop and mobile.

