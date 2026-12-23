import { Icons } from "@/components/icons";
import { Docker } from "@/components/ui/svgs/docker";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Trần Viết Đức",
  initials: "TVĐ",
  url: "https://ductv.dev",
  hook: "Hire me. I build great products with Claude.",
  description:
    "AI-native Fullstack Developer. I pair my engineering fundamentals with Claude to ship scalable systems and pixel-perfect apps — faster, without cutting corners.",
  summary:
    "IT graduate from Duy Tan University. I build web apps with Next.js and NestJS and mobile apps with React Native, with hands-on experience in microservices, Docker, Redis and RabbitMQ. I care about clear system design and turning Figma designs into clean, maintainable code.",
  avatarUrl: "/avatar.jpg",
  ai: {
    intro:
      "AI doesn't replace engineering judgment — it multiplies it. I use Claude as a pair-programming teammate across the whole lifecycle, while I stay accountable for the architecture and every line that ships.",
    workflow: [
      {
        step: "01",
        title: "Plan before code",
        description:
          "Explore unfamiliar codebases with Claude Code, draft implementation plans and weigh trade-offs before writing a single line.",
      },
      {
        step: "02",
        title: "Ship faster",
        description:
          "Delegate scaffolding, boilerplate, migrations and refactors so my time goes into system design and product decisions.",
      },
      {
        step: "03",
        title: "Review & test",
        description:
          "AI-assisted code review, edge-case hunting and test generation before every PR — then I verify everything myself.",
      },
      {
        step: "04",
        title: "Document & learn",
        description:
          "Ramp up on new libraries in hours, not days, and keep READMEs, API docs and PR descriptions clear for the whole team.",
      },
    ],
    tools: [
      "Claude Code",
      "Claude API",
      "MCP",
      "Prompt Engineering",
      "Agentic Workflows",
      "Gemini API",
    ],
  },
  skills: [
    {
      group: "Frontend",
      items: [
        { name: "TypeScript", icon: Typescript },
        { name: "React.js", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "React Native", icon: ReactLight },
        { name: "TanStack Query" },
        { name: "Tailwind CSS" },
        { name: "Shadcn UI" },
      ],
    },
    {
      group: "Backend",
      items: [
        { name: "NestJS" },
        { name: "Node.js", icon: Nodejs },
        { name: "PostgreSQL", icon: Postgresql },
        { name: "MySQL" },
        { name: "Prisma ORM" },
        { name: "Redis" },
        { name: "RabbitMQ" },
        { name: "Socket.IO" },
      ],
    },
    {
      group: "Infra & Architecture",
      items: [
        { name: "Docker", icon: Docker },
        { name: "Microservices" },
        { name: "System Design" },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "ductvdev@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ductv-dev",
        icon: Icons.github,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:ductvdev@gmail.com?subject=Hello%20from%20Portfolio",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Freelance",
      href: undefined,
      badges: ["Freelance"],
      location: "Remote",
      title: "Fullstack Developer",
      logoUrl: "",
      start: "June 2026",
      end: undefined,
      highlights: [
        "Building a point-of-sale (POS) system for a Nepali client based in Japan.",
        "Backend API with NestJS and Prisma, documented with Swagger.",
        "Admin dashboard with React (Vite) and shadcn/ui.",
      ],
    },
    {
      company: "The Black Ants",
      href: "https://theblackants.com/",
      badges: [],
          title: "Fullstack Developer",
      logoUrl: "/the-black-ants.png",
      start: "April 2026",
      end: "June 2026",
      highlights: [
        "Built production applications on a microservice architecture during a fullstack internship.",
        "Containerized services with Docker; used Redis for caching and session management and RabbitMQ for asynchronous inter-service communication.",
        "Designed database schemas for scalable, maintainable backend systems.",
      ],
    },
    {
      company: "Weebuild Viet Nam",
      href: "https://weebuild.io/",
      badges: [],
      location: "Ha Noi, Viet Nam (Remote)",
      title: "Frontend Developer (React & React Native)",
      logoUrl: "/weebuild.svg",
      start: "Aug 2025",
      end: "Dec 2025",
      highlights: [
        "Built responsive web interfaces with React, Tailwind CSS and shadcn/ui, managing server state with TanStack Query.",
        "Translated Figma designs into a React Native mobile app, with a focus on smooth UI and performance.",
      ],
    },
  ],
  education: [
    {
      school: "Duy Tan University",
      href: "https://duytan.edu.vn/",
      degree: "Bachelor of Information Technology (Software Engineering)",
      logoUrl: "/dtu.jpg",
      start: "2021",
      end: "2025",
    },
  ],
  projects: [
    {
      title: "MeStay - Property Management System for Homestays",
      href: "https://mestay.io.vn",
      dates: "Dec 2026 - Present",
      active: true,
      description:
        "A multi-tenant property management system (PMS) for homestay and serviced-apartment owners, in production for an operator in Da Nang with 10 buildings and about 80 rooms. One room calendar holds nightly bookings from Airbnb, Booking.com and Agoda and monthly leases. A PostgreSQL exclusion constraint makes double booking impossible at the database level. It also handles monthly billing, deposits, partial payments, multilingual invoices, guest records with visa reminders, revenue reports, per-building access control and an audit log. It is a mobile-first PWA for front-desk staff, with an Astro landing page.",
      technologies: [
        "NestJS",
        "Drizzle ORM",
        "PostgreSQL",
        "React",
        "TanStack Query",
        "Zod",
        "Tailwind CSS",
        "shadcn/ui",
        "Astro",
        "Turborepo",
        "Railway",
        "Cloudflare",
      ],
      links: [
        {
          type: "Website",
          href: "https://mestay.io.vn",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ductv-dev/mestay",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/mestay.png",
      video: "",
    },
    {
      title: "TikDown - TikTok Video Downloader (No Watermark)",
      href: "https://tikdown-weld-zeta.vercel.app",
      dates: "Nov 2026",
      active: true,
      description:
        "A mobile-first web app that downloads TikTok videos without the watermark, in original quality. The NestJS API resolves links (including vm./vt. short links) with yt-dlp and streams the MP4 straight to the browser without saving it to disk. It caches results for 10 minutes and offers both HEVC 1080p and an H.264 version that plays on any device. It is a pnpm monorepo with shared API types, a React + Vite frontend on Vercel and a Dockerized backend on Render.",
      technologies: [
        "NestJS",
        "React",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "yt-dlp",
        "Docker",
        "Vercel",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "https://tikdown-weld-zeta.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ductv-dev/tikdown",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/tikdown.png",
      video: "",
    },
    {
      title: "NamiPOS - Restaurant Point-of-Sale System",
      href: undefined,
      dates: "Jun 2026 - Present",
      active: true,
      description:
        "A production POS system for a client in Japan, built by a 3-person team (team lead, designer and me as developer) in a Turborepo monorepo. I develop features across the NestJS + Prisma API and the React (Vite) apps for the manager dashboard, cashier register, handheld ordering and customer QR ordering: menus, tables, reservations, coupons and sales reports, with Socket.IO real-time updates, i18n and an OpenAPI-generated shared client.",
      technologies: [
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "React",
        "TanStack Router",
        "TanStack Query",
        "Zustand",
        "Socket.IO",
        "Swagger",
        "Turborepo",
      ],
      links: [
        {
          type: "Demo Video",
          href: "https://res.cloudinary.com/diu7vuhpk/video/upload/v1793159110/nami_tkzinx.mp4",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/nami-pos.png",
      video:
        "https://res.cloudinary.com/diu7vuhpk/video/upload/v1793159110/nami_tkzinx.mp4",
    },
    {
      title: "Uni Crypto - Token Trading Exchange",
      href: "https://github.com/ductv-dev/uni_crypto-monorepo",
      dates: "Apr 2026 - May 2026",
      active: true,
      description:
        "A full-stack cryptocurrency trading platform: Next.js client, Next.js admin dashboard and NestJS backend in one pnpm + Turbo monorepo with shared Zod schemas. An event-driven matching engine per trading pair uses RabbitMQ and the Outbox pattern for order processing, with Redis pub/sub and Socket.IO for real-time trade updates.",
      technologies: [
        "NestJS",
        "Microservices",
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "WebSocket",
        "Docker",
        "Prisma",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ductv-dev/uni_crypto-monorepo",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/uni-crypto.png",
      video: "",
    },
    {
      title: "TunerVN - Cross-Platform Mobile App",
      href: "https://res.cloudinary.com/diu7vuhpk/video/upload/v1767470222/ScreenRecording_02-27-2026_17-18-44_1_ano2b3.mp4",
      dates: "Nov 2025 - Present",
      active: true,
      description:
        "A cross-platform mobile app built with Expo and React Native, turning Figma designs into a pixel-perfect UI for iOS and Android. Uses Jotai for state management and mock JSON data in place of an API.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Jotai",
        "Figma",
        "JSON Mock Data",
      ],
      links: [
        {
          type: "Demo Video",
          href: "https://res.cloudinary.com/diu7vuhpk/video/upload/v1767470222/ScreenRecording_02-27-2026_17-18-44_1_ano2b3.mp4",
          icon: <Icons.youtube className="size-3" />,
        },
      ],
      image: "/chord.jpg",
      video: "",
    },
    {
      title: "Interactive Wedding Invitation",
      href: "https://nanhvduc.ductv.dev/",
      dates: "Oct 2025 - Nov 2025",
      active: true,
      description:
        "A personalized digital wedding invitation that maps guest names from a JSON dataset, with Framer Motion entrance animations and a background audio player.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      links: [
        {
          type: "Website",
          href: "https://nanhvduc.ductv.dev/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ductv-dev/nhagai-wedding",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/diu7vuhpk/video/upload/v1767468386/demo-iv_uydubr.mov",
    },
  ],
} as const;
