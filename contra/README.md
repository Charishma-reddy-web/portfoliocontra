# Brand Identity Portfolio — Self-Initiated Concept Studies

A responsive, editorial creative-studio brand identity portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Featured Self-Initiated Concept Projects

All five projects are clearly labeled as independent, self-initiated concept studies—not commissioned client work:

1. **01 — LUMORA** (`#project-lumora`): Luxury Skincare Brand Identity (*Figma*)
2. **02 — AURELLE** (`#project-aurelle`): Luxury Jewellery Brand Identity (*Figma*)
3. **03 — KRYPTORA** (`#project-kryptora`): Premium Streetwear Brand Identity (*Figma*)
4. **04 — MAISON ÉLAN** (`#project-maison-elan`): Luxury Hospitality Brand Identity (*Figma*)
5. **05 — NEXORA** (`#project-nexora`): Premium Technology Brand Identity (*Figma*)

## Customizing & Replacing Brand Boards

- Edit `src/data/portfolio.ts` to update project metadata, studio identity, or `socialLinks`.
- Place custom board images in `public/media/` or click **Studio Editor** in the top navigation bar to replace any brand board live in the browser.

## Local Preview & Publishing

```bash
pnpm install
pnpm dev       # Start local preview at http://localhost:5173
pnpm build     # Outputs static deployable site to dist/
```

Upload `dist/` to **Netlify Drop**, **Vercel**, or **Cloudflare Pages** to publish a live shareable link.
