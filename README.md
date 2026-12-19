# Likhita — Personal Portfolio

A responsive React 19 + Vite portfolio with a soft lavender and powder-blue editorial design.

## Run locally on Windows

1. Extract the ZIP into a new folder, for example `E:\Likhita-Portfolio`.
2. Open the extracted `likhita-portfolio` folder (the one containing package.json) in VS Code.
3. Open a terminal, run `npm install`, and then `npm run dev`.
4. Open the local URL shown in the terminal (normally http://localhost:5173).

Node.js 20.19+ or 22.12+ is required by Vite 7.

## Content changes

All content is in `src/data.js`. Prepora, ANITS Connect and EcoEssence are featured in the `projects` array with live URLs, working-flow diagrams, and expandable case studies. Add future projects using the same data shape; the navigation updates automatically. Store project screenshots in `public/projects/` and use their paths in project entries. LinkedIn, GitHub, LeetCode and HackerRank are external links. The professional email address is visible and clickable in Contact. The hero and contact section provide a downloadable public résumé at public/resume.pdf. Update that PDF whenever the master résumé changes; review its personal contact details before deployment. Do not include a private API key or password in public code.

Courses and training are described as learning credentials, not professional vendor certifications unless explicitly earned. Personal credential links are included where supplied (IBM, Anthropic, and Udemy). Add the remaining individual verification links when confirmed.

## Production

Run `npm run build` to produce `dist/`. Run `npm run preview` to preview that production build. Deploy on Vercel or another static hosting service with framework Vite, build command `npm run build`, output directory `dist`. No server, database or environment variables are required for this first version. You can connect a new GitHub repository when ready.

The three featured projects use workflow diagrams, not fabricated screenshots. Replace those with real anonymized screenshots by setting image and imageAlt when available. The Udemy Cloud Practitioner course is training, not an official AWS certification.

EcoEssence is presented as a frontend implementation and adaptation of a credited theme. Its public repository contains a project overview; the implementation stack is based on the supplied résumé. The portfolio does not claim working checkout, vendor onboarding or account services without verification.
