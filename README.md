
# DucTV Portfolio

Personal developer portfolio website built with **Next.js**, **Shadcn/UI**, and **Magic UI**.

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
* Cloudflare Pages (Deployment)

---

# Features

* Modern developer portfolio
* Responsive design (desktop, tablet, mobile)
* Blog system for sharing development knowledge
* Smooth animations using Framer Motion
* Easy configuration using a single config file
* Exported as static HTML and served from Cloudflare Pages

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

The site is exported as static HTML (`output: "export"`) and deployed on **Cloudflare Pages**, connected to this GitHub repository.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `pnpm build` |
| Build output directory | `out` |
| Environment variables | `NODE_VERSION=24`, `PNPM_VERSION=11.25.0` |

`public/_redirects` and `public/_headers` are copied into `out/` and read by Cloudflare Pages.

To check the static build locally:

```bash
pnpm build && npx wrangler pages dev out
```

---

# Contact

If you'd like to collaborate or connect:

* Website: https://ductv.dev
* GitHub: https://github.com/ductv-dev

---

# License

This project is licensed under the MIT License.
