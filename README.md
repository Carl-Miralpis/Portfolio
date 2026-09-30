# Carl Von Alexi B. Miralpis: Portfolio

Next.js (App Router) + Tailwind CSS + Framer Motion. All content lives in `/data`; components only render it.

```bash
npm install && cp .env.example .env.local && npm run dev
```

## How to update my portfolio
Lists sort newest first by `date`. Put images in `/public/images/` (certificates in `/public/images/certs/`), PDFs in `/public/resumes/`.

**New project**: add an object to `data/projects.ts`. `slug` becomes the page URL (`/projects/<slug>`); the list, the page and the sitemap all appear automatically. Each screenshot has a desktop image and an optional `mobile` image (leave it out for web-only projects).
```ts
{ slug: "my-app", title: "Name", tagline: "One line", description: "What it is.", role: "Lead Developer",
  highlights: ["What you built."], tech: ["React", "Firebase"],
  screenshots: [{ id: "home", label: "Home", alt: "Describe the screen",
    desktop: { file: "my-app-home-desktop.png", w: 1150, h: 545 },
    mobile: { file: "my-app-home-mobile.jpg", w: 369, h: 820 } }],
  github: "https://github.com/Carl-Miralpis/repo", featured: false, date: "2026-09" },
```
**New certification**: `data/certifications.ts`. Add `image` to make the card open the full-size viewer.
```ts
{ name: "Course", issuer: "Issuer", date: "2026-09-01", link: "", image: { file: "certs/course.jpg", w: 800, h: 566 } },
```
**New tech (with logo)**: add `{ name: "Docker", icon: "docker" }` to a group in `data/tech.ts`. If the logo isn't set up yet, import it in `data/logos.tsx` and add one line with its brand color. Unknown icons show a generic code icon.
**New skill**: add a string to a group in `data/skills.ts`.
**Resume**: there is one button. Put your PDF at `public/resume/Carl-Miralpis-Resume.pdf`. To use another name, change `resumeFile` in `data/profile.ts`.

Push live (Vercel redeploys automatically):
```bash
git add . && git commit -m "Add <what>" && git push
```

The contact section is a simple "email me" message. Change the address in `data/profile.ts`.
Placeholders to fill: search for `TODO`.
