# Spikeora — Website

Where Creativity Meets Technology.

A fast static website (HTML, CSS, JavaScript), set up for deployment on **Vercel**.
No frameworks and no packages to install. You only need Node.js 18 or newer (https://nodejs.org).

## Commands

| Command | What it does |
|---|---|
| `npm start` | Runs the site locally from `public/` at http://localhost:3000 and opens your browser. Use this while editing. |
| `npm run build` | Builds the production version into `dist/` and lists anything still to do before launch. |
| `npm run preview` | Builds, then serves `dist/`: exactly what Vercel will publish. |

Press **Ctrl+C** to stop the server. If port 3000 is busy, the next free port is used. To pick a port: `PORT=4000 npm start`.

## Folder structure

```
agency-website/
├── public/                 THE WEBSITE: everything in here is published
│   ├── index.html          Home
│   ├── about.html          About: story, mission, vision, values, team
│   ├── services.html       All services: grouped, filterable, searchable
│   ├── service.html        One category with every service in it   (/service?id=ui-ux-design)
│   ├── portfolio.html      Work, with category filters
│   ├── case-study.html     One project                             (/case-study?id=carevia-clinic-app)
│   ├── pricing.html        Packages + "build your own package" enquiry
│   ├── team.html, careers.html, ceo-message.html, contact.html
│   ├── blog.html, post.html   (Blog appears in the menu once you add a post)
│   ├── 404.html
│   └── assets/
│       ├── css/style.css       All styles (brand colours at the top in :root)
│       ├── js/data.js          SITE CONTENT: contact details, team, portfolio, FAQ, blog…
│       ├── js/services.js      SERVICES CATALOGUE: groups → categories → services
│       ├── js/main.js          Header, footer, page rendering, forms
│       ├── js/effects.js       Animations
│       └── images/             team/, portfolio/, clients/, illustrations/, og-image.png, favicon.svg
├── scripts/
│   ├── build.js            Production build (run by Vercel)
│   └── dev-server.js       Local server for npm start / preview
├── design/original-photos/ Full-size original photos (kept, never published)
├── vercel.json             Vercel settings: clean URLs, caching, security headers
├── package.json
└── README.md
```

Links use clean URLs: `/about`, not `/about.html`.

## Deploying to Vercel

### Option A: through GitHub (recommended: every push goes live automatically)
1. Create an empty repository on GitHub (private is fine).
2. In this folder run:
   ```
   git add -A
   git commit -m "Spikeora website"
   git remote add origin https://github.com/<your-account>/<repo-name>.git
   git push -u origin main
   ```
3. Go to https://vercel.com/new, choose **Import Git Repository** and pick the repo.
4. Leave every setting as it is. `vercel.json` already sets the build command (`npm run build`) and output folder (`dist`). Click **Deploy**.

### Option B: from this computer, without GitHub
```
npx vercel          # first time: log in, accept the defaults → preview link
npx vercel --prod   # publish to the live site
```

### After the first deploy
- **Custom domain:** in Vercel go to Project → Settings → Domains, add your domain and follow the DNS steps.
- **Set the domain for SEO and share previews:** in Project → Settings → Environment Variables add
  `SITE_URL` = `https://yourdomain.com`, then redeploy. This sets canonical links and link previews for WhatsApp, LinkedIn and Facebook, and creates `sitemap.xml`.
  Without it, the build uses the Vercel production address automatically.
- **Google Search Console:** submit `https://yourdomain.com/sitemap.xml`.

### Launch checklist
The build log (`npm run build`) prints these warnings until each one is fixed:
- [ ] `showSamples: false` in `public/assets/js/data.js` (removes the demo clients and case studies)
- [ ] `formEndpoint` set (create a free form at formspree.io), so contact, quote and job forms send emails
- [ ] Contact email, phone/WhatsApp and social links filled in `data.js`
- [ ] `SITE_URL` set in Vercel

## Updating content
Almost everything is in `public/assets/js/data.js`. Edit it, save, and refresh the page (or push to GitHub to update the live site).
- **Team photos:** put them in `public/assets/images/team/` and set `photo` on each person. Use a square head-and-shoulders crop, about 600×600 px, as a JPG under 150 KB. Keep large originals in `design/`.
- **Portfolio:** add projects to `portfolio` (each one gets its own case-study page) and images to `public/assets/images/portfolio/`.
- **Blog:** add posts to `blog`. The Blog menu item appears automatically.
- **Careers:** add roles to `careers.jobs` and set `acceptingApplications: true` to show the application form.
- **Home page photos:** the service tiles and process steps use photos in `public/assets/images/home/` (free Unsplash photos, listed in `design/photo-credits.md`). To use your own, save a photo with the same file name, ideally as `.webp` around 1200 px wide.
- **Service bucket (the falling tags on Home and Portfolio):** edit `serviceBucket` in `data.js`. Each entry is `["Tag text", "service-id"]`; tapping a tag opens that service. The physics engine (Matter.js, MIT licence) lives in `public/assets/vendor/` and only loads when the bucket scrolls into view.
- **Colours:** change the variables at the top of `public/assets/css/style.css`.

## Managing services
All services live in `public/assets/js/services.js`, organised as **Group → Category → Items**:

| To… | Do this |
|---|---|
| Add a service | Add its name to the right category's `items` list |
| Add a category | Copy a category block and give it a new unique `id` |
| Hide a category or a whole group | Add `hidden: true` |
| Show on home carousel / footer | Add `featured: true` |
| Rename a category id | Add the old id to `serviceAliases` so old links keep working |

Useful links: `/services#design` opens one group, `/services?q=logo` opens a search, `/service?id=graphic-design-branding#i-logo-redesign` jumps to one service.

## Sample (concept) content: turn off before launch
The demo clients (Crumbly Oven, Carevia, Ledgerloop) and the four case studies are **fictional**.
Each is marked `sample: true` and shows a "Concept" badge. Set `showSamples: false` in `data.js` to remove them all at once; empty sections hide themselves. Add real work as new entries without `sample: true`.

## Animations
All motion lives in `public/assets/js/effects.js` (styles at the end of `style.css`): intro loader, scroll progress bar, auto-hiding header, custom cursor (desktop), word-by-word headlines, 3D tilt cards, magnetic buttons, hero parallax and orbits, image reveals and marquees.
Everything switches off automatically for visitors who turn on "reduce motion" on their device.
# A-and-U-agency-website-
