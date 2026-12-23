# Boundary & Beam

A responsive fencing and outdoor works website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting started

Use Node.js 22.12 or newer. From this directory run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build and preview it locally, run

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploying to Vercel

1. Push this directory to a GitHub repository.
2. Import the repository into Vercel and select the directory containing `package.json` as the root.
3. Choose the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory.
4. Deploy. This single-page site uses section anchors and needs no routing configuration.

## Customize before launch

- Edit `src/site.ts` for the company name, contact information, service area, services, project studies, and example testimonials.
- Replace the example testimonials and reference photography with approved customer feedback and actual project photos. The gallery and before/after comparison are labeled as illustrative examples.
- Edit `index.html` for the page title and search description. Styles and responsive layouts live in `src/styles.css`.
- Images are served locally from `public/images`. Update the asset IDs, credits, source links, and available widths in `src/site.ts` when replacing them.

## Estimate form

Without configuration, the form validates entries and displays a local summary. No request is sent. Copying the summary is available, and a configured company email enables an email link.

To connect an existing form service or Vercel endpoint, copy `.env.example` to `.env.local` and set `VITE_ESTIMATE_ENDPOINT` to a URL accepting a JSON POST. Set the same environment variable in Vercel for deployment and rebuild. The endpoint should return a 2xx response only after accepting the request. The JSON fields are `name`, `phone`, `email`, `service`, and `details`.

## Photography

The hero image is by [Gerritt Tisdale on Pexels](https://www.pexels.com/photo/photo-of-opened-brown-wooden-sliding-house-gate-922797/). Additional reference photographs are from Unsplash, with individual credits and source links in `src/site.ts`. Review the applicable image licenses and replace reference photos with your own approved work as needed.

