# Prince Hazarika — Portfolio Website

Personal engineering portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, grounded strictly in `PRINCE_HAZARIKA_PORTFOLIO_WEBSITE_BRIEF.md`.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties (dark-first theme with persistent light/dark toggle)
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
npm run type-check
npm run lint
npm run build
```

## Updating Contact Links & Resume

Edit `src/config/siteConfig.ts`:

```ts
export const contactConfig: ContactConfig = {
  email: "your-email@example.com",
  linkedinUrl: "https://www.linkedin.com/in/your-handle",
  githubUrl: "https://github.com/your-handle",
  resumePath: "/resume.pdf",
};
```

- Leave any field as `null` until you are ready to display it—null values are omitted automatically so broken links never appear.
- To enable resume download, place your PDF at `public/resume.pdf` and set `resumePath: "/resume.pdf"`.

## Configuring Client & Product Name Disclosure

`AutoNgage`, `AskAI`, `Airtel IQ`, `Route Mobile (RML)`, and `Auto Insights` are enabled directly, while automotive OEM and retail channel brand names remain kept private. If you ever need neutral names for all remaining products/providers as well, set `anonymizeClientNames: true` in `src/config/siteConfig.ts`:

```ts
export const disclosureConfig: DisclosureConfig = {
  anonymizeClientNames: true,
};
```

This switches all project titles, descriptions, highlights, skills, and conceptual architecture diagrams to neutral descriptions via `src/data/disclosure.ts`.

## Updating Project Content

All project descriptions, contributions, attribution boundaries, engineering highlights, skills, and conceptual architecture diagrams live separately from UI components in `src/data/portfolioData.ts`.

Each featured project follows the structured schema:

- `id`, `orderLabel`, `title`, `subtitle`, `category`, `filterCategory`
- `summary`, `businessContext`, `overview`
- `contributions`, `engineeringChallenges`
- `architectureDiagramId`, `secondaryDiagramId`
- `technologyBuiltWith`, `technologyIntegrated`
- `attributionNote`, `metrics`, `metricCaveats`
- `confidentialityLevel`, `featured`, `displayOrder`

## Pre-Publication Verification Checklist

Before publishing publicly, confirm:

1. Whether client/company and product names may be disclosed publicly (otherwise set `anonymizeClientNames: true`).
2. Your real Email, LinkedIn, GitHub, and Resume PDF in `src/config/siteConfig.ts`.
3. That employment details in `experienceData` (`src/data/portfolioData.ts`) remain current.
4. That any benchmark numbers retain their mocked/warm-cache caveat labels unless replaced by verified production measurements.




