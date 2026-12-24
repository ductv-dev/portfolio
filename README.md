
# DucTV Portfolio

Personal developer portfolio website built with **Next.js**, **Tailwind CSS** and **Motion**.

🌐 Live Website: **https://ductv.dev**

This portfolio showcases my projects, technical skills, and development experience.

---

# Tech Stack

* Next.js 14
* React
* Typescript
* TailwindCSS
* Shadcn/UI
* Framer Motion
* Magic UI
* Cloudflare Workers (Deployment)

---

# Features

* Modern developer portfolio
* Responsive design (desktop, tablet, mobile)
* Blog system for sharing development knowledge
* Interactive canvas, architecture diagram and scroll animations (with reduced-motion support)
* Easy configuration using a single config file
* Exported as static HTML and served from Cloudflare Workers

---

# Project Structure

```
src
 ├ components
 ├ app
 ├ data
 │   └ resume.tsx
 ├ lib
```

You can customize your personal information inside:

```
src/data/resume.tsx
```

---

# Getting Started Locally

### 1. Clone repository

```bash
git clone https://github.com/ductv-dev/portfolio.git
```

### 2. Navigate to project folder

```bash
cd portfolio
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Run development server

```bash
pnpm dev
```

### 5. Open in browser

```
http://localhost:3000
```

Then edit the configuration file:

```
src/data/resume.tsx
```

---

# Deployment

The site is exported as static HTML (`output: "export"`) and deployed on **Cloudflare Workers** as static assets, with Workers Builds connected to this GitHub repository. `wrangler.jsonc` tells Wrangler to upload the `out/` folder.

| Setting | Value |
| --- | --- |
| Build command | `pnpm build` |
| Deploy command | `npx wrangler deploy` |
| Build variables | `NODE_VERSION=24`, `PNPM_VERSION=11.25.0` |

The Worker name on Cloudflare must match `name` in `wrangler.jsonc`. `public/_redirects` and `public/_headers` are copied into `out/` and read by Cloudflare.

To check the static build locally:

```bash
pnpm build && npx wrangler dev
```

---

# Contact

If you'd like to collaborate or connect:

* Website: https://ductv.dev
* GitHub: https://github.com/ductv-dev

---

# License

This project is licensed under the MIT License.
