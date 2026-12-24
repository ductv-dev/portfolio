import { Icons } from "@/components/icons";
import { Docker } from "@/components/ui/svgs/docker";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";

export const DATA = {
  name: "Trần Viết Đức",
  initials: "TVĐ",
  url: "https://ductv.dev",
  role: "Software Engineer",
  location: "Da Nang, Vietnam",
  hook: "I engineer web products, from landing page to SaaS.",
  description:
    "I design the data model, build the API and craft the interface, then deploy it and keep it running. One engineer for the whole product.",
  summary:
    "I'm a software engineer with an IT degree from Duy Tan University. Most of my work is web: landing pages, internal tools and multi-tenant SaaS built with Next.js, React and NestJS. I start from the business rule, model it properly in the database, and keep the interface simple for the people who use it every day.",
  avatarUrl: "/avatar.jpg",
  services: [
    {
      id: "landing",
      title: "Landing pages",
      description:
        "Fast, search-friendly pages that explain a product clearly and turn visitors into enquiries. Built as static HTML and served from the edge.",
      stack: ["Astro", "Next.js", "Tailwind CSS", "Cloudflare"],
      example: "Seen in: the MeStay landing page",
    },
    {
      id: "webapp",
      title: "Web applications",
      description:
        "Dashboards, booking tools and point-of-sale systems with typed APIs, real-time updates and interfaces that hold up through a full working day.",
      stack: ["React", "NestJS", "PostgreSQL", "Socket.IO"],
      example: "Seen in: NamiPOS",
    },
    {
      id: "saas",
      title: "SaaS platforms",
      description:
        "Multi-tenant systems with access control, billing and audit logs. Slow work moves to a queue, and the database enforces the rules that must never break.",
      stack: ["NestJS", "PostgreSQL", "Redis", "RabbitMQ", "Docker"],
      example: "Seen in: MeStay, with queues and caching in Uni Crypto",
    },
  ],
  skills: [
    {
      group: "Frontend",
      items: [
        { name: "TypeScript", icon: Typescript },
        { name: "React.js", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "Astro" },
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
        { name: "Drizzle ORM" },
        { name: "Redis" },
        { name: "RabbitMQ" },
        { name: "Socket.IO" },
      ],
    },
    {
      group: "Architecture and delivery",
      items: [
        { name: "Docker", icon: Docker },
        { name: "Microservices" },
        { name: "System Design" },
        { name: "Turborepo" },
        { name: "Cloudflare" },
      ],
    },
  ],
  navbar: [
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#work", label: "Experience" },
    { href: "#skills", label: "Stack" },
    { href: "#contact", label: "Contact" },
  ],
  contact: {
    email: "ductvdev@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ductv-dev",
        icon: Icons.github,
      },
      Email: {
        name: "Send Email",
        url: "mailto:ductvdev@gmail.com?subject=Hello%20from%20Portfolio",
        icon: Icons.email,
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
      title: "MeStay",
      tagline: "Property management SaaS for homestays",
      href: "https://mestay.io.vn",
      dates: "Dec 2026 - Present",
      active: true,
      description:
        "A multi-tenant SaaS for homestay and serviced-apartment owners, in production for an operator in Da Nang with 10 buildings and about 80 rooms. One room calendar holds nightly bookings from Airbnb, Booking.com and Agoda alongside monthly leases.",
      highlights: [
        "A PostgreSQL exclusion constraint makes double booking impossible at the database level.",
        "Monthly billing, deposits, partial payments and multilingual invoices.",
        "Per-building access control, audit log and revenue reports in a mobile-first PWA.",
      ],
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
      title: "TikDown",
      tagline: "TikTok video downloader",
      href: "https://tikdown-weld-zeta.vercel.app",
      dates: "Nov 2026",
      active: true,
      description:
        "A mobile-first web app that saves TikTok videos in original quality without the watermark. The NestJS API resolves links with yt-dlp and streams the MP4 straight to the browser, with nothing written to disk.",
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
      title: "NamiPOS",
      tagline: "Restaurant point-of-sale system",
      href: undefined,
      dates: "Jun 2026 - Present",
      active: true,
      description:
        "A production POS for a client in Japan, built by a team of three with me as the developer. It covers the manager dashboard, cashier register, handheld ordering and customer QR ordering, all kept in sync in real time.",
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
      title: "Uni Crypto",
      tagline: "Token trading exchange",
      href: "https://github.com/ductv-dev/uni_crypto-monorepo",
      dates: "Apr 2026 - May 2026",
      active: true,
      description:
        "A trading platform with an event-driven matching engine for each pair. RabbitMQ and the Outbox pattern process orders reliably, while Redis pub/sub and Socket.IO push live trade updates.",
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
      title: "TunerVN",
      tagline: "Cross-platform music app",
      href: "https://res.cloudinary.com/diu7vuhpk/video/upload/v1767470222/ScreenRecording_02-27-2026_17-18-44_1_ano2b3.mp4",
      dates: "Nov 2025 - Present",
      active: true,
      description:
        "An Expo and React Native app that turns Figma designs into a pixel-perfect interface for iOS and Android. State runs on Jotai, with mock JSON data in place of an API.",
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
      title: "Wedding Invitation",
      tagline: "Interactive event landing page",
      href: "https://nanhvduc.ductv.dev/",
      dates: "Oct 2025 - Nov 2025",
      active: true,
      description:
        "A personalised invitation that greets each guest by name, with entrance animations in Framer Motion and a background audio player.",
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
      image:
        "https://res.cloudinary.com/diu7vuhpk/video/upload/so_3,w_1200/c_crop,w_1200,h_632,x_0,y_96/v1767468386/demo-iv_uydubr.jpg",
      video: "",
    },
  ],
} as const;
