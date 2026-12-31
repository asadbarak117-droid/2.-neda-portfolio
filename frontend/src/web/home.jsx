import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Database,
  Globe,
  Terminal,
  Code,
  Server,
  Layers,
  Monitor,
  Braces,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Palette,
  Layout,
  Smartphone,
  ShoppingBag,
  LoaderCircle,
  BriefcaseBusiness,
  Rocket,
  ShieldCheck,
  Code2,
  Heart,
  BookOpen,
} from "lucide-react";

import { apiRequest } from "../lib/api";

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
  red: "#C94B50",
  softRed: "#FCE9E7",
  white: "#FFFFFF",
};

function GithubIcon({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.2 3.4 1.54.1-.73.4-1.22.7-1.5-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.63 5.23-5.13 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.46H4.97V9h2.96v9.46ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.01 10.75H15.5v-4.6c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.68H9.2V9h2.85v1.29h.04c.4-.74 1.37-1.53 2.82-1.53 3.02 0 3.57 1.98 3.57 4.55v5.15Z" />
    </svg>
  );
}

const DEFAULTS = {
  hero: {
    badge: "Computer Science Student & Web Developer",
    greeting: "Hello, I'm",
    firstName: "Neda",
    lastName: "Barakzai",
    roles: ["Full-Stack", "Web Developer"],
    description:
      "I build modern, responsive and user-friendly web applications. I enjoy turning ideas into practical digital experiences through clean interfaces and reliable application development.",
    primaryButton: "Explore My Work",
    primaryButtonLink: "#projects",
    secondaryButton: "Contact Me",
    secondaryButtonLink: "/contact",
    github: "https://github.com/asadbarak117-droid",
    linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    email: "YOUR_EMAIL@example.com",
    profileTitle: "Building with purpose.",
    profileLabel: "Developer Profile",
    profileApproachTitle: "My development approach",
    approachItems: [
      { number: "01", label: "Thoughtful UI design" },
      { number: "02", label: "Responsive development" },
      { number: "03", label: "Functional applications" },
      { number: "04", label: "Continuous improvement" },
    ],
    expertise: [
      { icon: "Monitor", label: "Frontend" },
      { icon: "Server", label: "Backend" },
      { icon: "Database", label: "Database" },
    ],
    floatingCards: [
      { icon: "Palette", label: "Creative UI" },
      { icon: "Braces", label: "Clean Code" },
    ],
  },

  about: {
    eyebrow: "About Me",
    heading: "Turning ideas into digital experiences.",
    paragraphs: [
      "I'm a Computer Science student and web developer interested in creating practical web applications that solve real problems.",
      "I work with frontend and backend technologies to build responsive interfaces and application functionality. I value clear communication, continuous learning and attention to detail.",
      "My goal is to create digital products that combine thoughtful design with useful functionality.",
    ],
  },

  skills: {
    eyebrow: "My Expertise",
    heading: "Technical Skills.",
    description:
      "Technologies I use to develop modern, functional and responsive web applications.",
    items: [],
  },

  services: {
    eyebrow: "What I Can Help With",
    heading: "Development Services.",
    description:
      "From interactive interfaces to backend functionality, I focus on building practical web solutions.",
    itemFooter: "Development Focus",
    items: [],
  },

  projects: {
    eyebrow: "Selected Work",
    heading: "Featured Projects.",
    description:
      "Explore selected projects that demonstrate my development skills and practical experience.",
    items: [],
  },

  approach: {
    eyebrow: "My Approach",
    heading: "Good design. Thoughtful code. Useful results.",
    description:
      "I believe a great web application should be visually clear, easy to use, responsive across devices and supported by reliable functionality.",
    items: [],
  },

  contact: {
    eyebrow: "Have a Project in Mind?",
    heading: "Let's Build Something Great Together.",
    buttonText: "Start a Conversation",
    buttonLink: "/contact",
    description:
      "I'm open to freelance projects, collaboration and opportunities to build useful digital products. Let's discuss your next idea.",
  },

  footer: {
    brand: "NEDA.DEV",
    github: "https://github.com/asadbarak117-droid",
    linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    copyright: "Neda Barakzai. All rights reserved.",
  },
};

const DEFAULT_SKILLS = [
  {
    icon: "Code",
    name: "HTML & CSS",
    category: "Frontend",
    description: "Building clean, accessible and responsive interfaces.",
  },
  {
    icon: "Braces",
    name: "JavaScript",
    category: "Frontend",
    description: "Creating interactive and dynamic web experiences.",
  },
  {
    icon: "Layers",
    name: "React.js",
    category: "Frontend",
    description: "Developing reusable components and modern web apps.",
  },
  {
    icon: "Monitor",
    name: "Tailwind CSS",
    category: "Frontend",
    description: "Creating polished layouts with responsive styling.",
  },
  {
    icon: "Server",
    name: "Node.js",
    category: "Backend",
    description: "Building server-side applications with JavaScript.",
  },
  {
    icon: "Terminal",
    name: "Express.js",
    category: "Backend",
    description: "Developing backend services and application routes.",
  },
  {
    icon: "Database",
    name: "PostgreSQL",
    category: "Database",
    description: "Managing relational data and structured databases.",
  },
  {
    icon: "Database",
    name: "MySQL",
    category: "Database",
    description: "Working with relational databases and SQL.",
  },
  {
    icon: "Braces",
    name: "TypeScript",
    category: "Frontend",
    description: "Writing maintainable applications with type safety.",
  },
  {
    icon: "Layers",
    name: "Prisma ORM",
    category: "Backend",
    description: "Working with database models and queries.",
  },
  {
    icon: "Terminal",
    name: "Docker",
    category: "Tools",
    description: "Containerizing applications and development environments.",
  },
  {
    icon: "Palette",
    name: "Figma",
    category: "Design",
    description: "Planning layouts and designing user interfaces.",
  },
];

const DEFAULT_SERVICES = [
  {
    icon: "Layout",
    title: "Frontend Development",
    number: "01",
    description:
      "Beautiful, responsive and user-friendly interfaces using React and modern frontend technologies.",
  },
  {
    icon: "Server",
    title: "Backend Development",
    number: "02",
    description:
      "Reliable server-side applications, authentication and backend functionality using Node.js and Express.",
  },
  {
    icon: "Database",
    title: "Database Design",
    number: "03",
    description:
      "Structured database solutions, data management and integration with PostgreSQL and MySQL.",
  },
  {
    icon: "Globe",
    title: "Full-Stack Applications",
    number: "04",
    description:
      "Complete web applications connecting modern interfaces, backend services and databases.",
  },
];

const DEFAULT_PROJECTS = [
  {
    icon: "ShoppingBag",
    link: "https://beautyonlineshop.vercel.app/",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    type: "E-commerce Web Application",
    label: "E-COMMERCE",
    title: "Beauty Online Shop",
    accent: "#C94B50",
    number: "01",
    linkText: "Explore Live Project",
    background: "#FCE9E7",
    description:
      "A beauty and fashion shopping application with product management and a modern shopping experience.",
  },
  {
    icon: "Monitor",
    link: "",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    type: "Personal Website",
    label: "WEB DESIGN",
    title: "Developer Portfolio",
    accent: "#619DC6",
    number: "02",
    linkText: "Personal Project",
    background: "#E2EFF7",
    description:
      "A personal portfolio designed to present development skills, selected projects and professional information.",
  },
  {
    icon: "BookOpen",
    link: "https://booksocail-l6mh.vercel.app/",
    tech: ["React", "TypeScript", "Express", "Prisma"],
    type: "Book Sharing Platform",
    label: "WEB APPLICATION",
    title: "BOOKSCIAL",
    accent: "#619DC6",
    number: "03",
    linkText: "Explore Live Project",
    background: "#E8F1F6",
    description:
      "A book sharing platform designed to help readers discover, organize and share books through a modern web experience.",
  },
];

const DEFAULT_APPROACH = [
  { icon: "Palette", label: "Visual Design", background: "#FCE9E7" },
  { icon: "Smartphone", label: "Responsive UI", background: "#E2EFF7" },
  { icon: "Code", label: "Clean Code", background: "#F4F0E2" },
  { icon: "Globe", label: "Web Solutions", background: "#F9E5DC" },
];

const ICONS = {
  Code,
  Code2,
  Braces,
  Layers,
  Monitor,
  Server,
  Terminal,
  Database,
  Layout,
  Palette,
  Smartphone,
  Globe,
  ShoppingBag,
  Mail,
  Sparkles,
  CheckCircle2,
  BriefcaseBusiness,
  Rocket,
  ShieldCheck,
  Heart,
  BookOpen,
};

function Icon({ name, size = 24, className = "" }) {
  const Component = ICONS[name] || Code;
  return <Component size={size} className={className} />;
}

function getResponsePage(response) {
  const page =
    response?.data?.page ??
    response?.data?.data?.page ??
    response?.page ??
    null;

  if (!page || typeof page !== "object") {
    throw new Error("Homepage page was not found in the API response.");
  }

  if (!Array.isArray(page.sections)) {
    throw new Error("Homepage sections are missing or invalid.");
  }

  return page;
}

function parseContent(content) {
  if (!content) return {};

  if (typeof content === "string") {
    try {
      const parsed = JSON.parse(content);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  }

  return typeof content === "object" && !Array.isArray(content) ? content : {};
}

function mergeContent(defaultContent, savedContent) {
  return {
    ...defaultContent,
    ...parseContent(savedContent),
  };
}

function normalizeItem(item) {
  if (typeof item === "string") return { label: item };
  return item && typeof item === "object" ? item : {};
}

function isVisible(section) {
  if (!section) return true;

  const value = section.is_visible ?? section.isVisible;

  if (value === undefined || value === null) return true;

  return !(
    value === false ||
    value === 0 ||
    value === "0" ||
    value === "false"
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      <p
        className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
        style={{ color: C.red }}
      >
        {eyebrow}
      </p>

      <h2 className="text-4xl font-black leading-tight sm:text-5xl">{title}</h2>

      {description && (
        <p
          className={`mt-5 leading-7 ${
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
          style={{ color: C.muted }}
        >
          {description}
        </p>
      )}

      <div
        className={`mt-6 h-1.5 w-20 rounded-full ${centered ? "mx-auto" : ""}`}
        style={{
          background: `linear-gradient(90deg, ${C.red}, ${C.peach})`,
        }}
      />
    </div>
  );
}

function Home() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadPage() {
      try {
        const response = await apiRequest("/public/pages/home");
        const result = getResponsePage(response);

        if (active) {
          setPage(result);
          setApiError(false);
        }
      } catch (error) {
        console.error("Homepage API error:", error);

        if (active) {
          setPage(null);
          setApiError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPage();

    return () => {
      active = false;
    };
  }, []);

  const sectionMap = useMemo(() => {
    const map = {};
    const savedSections = Array.isArray(page?.sections)
      ? [...page.sections]
      : [];

    savedSections.sort(
      (a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0),
    );

    savedSections.forEach((section) => {
      if (section?.section_key) {
        map[section.section_key] = section;
      }
    });

    return map;
  }, [page]);

  const hero = mergeContent(DEFAULTS.hero, sectionMap.hero?.content);
  const about = mergeContent(DEFAULTS.about, sectionMap.about?.content);
  const skillsData = mergeContent(DEFAULTS.skills, sectionMap.skills?.content);
  const servicesData = mergeContent(
    DEFAULTS.services,
    sectionMap.services?.content,
  );
  const projectsData = mergeContent(
    DEFAULTS.projects,
    sectionMap.projects?.content,
  );
  const approach = mergeContent(
    DEFAULTS.approach,
    sectionMap.approach?.content,
  );
  const contact = mergeContent(DEFAULTS.contact, sectionMap.contact?.content);
  const footer = mergeContent(DEFAULTS.footer, sectionMap.footer?.content);

  const skills =
    Array.isArray(skillsData.items) && skillsData.items.length
      ? skillsData.items
      : DEFAULT_SKILLS;

  const services =
    Array.isArray(servicesData.items) && servicesData.items.length
      ? servicesData.items
      : DEFAULT_SERVICES;

  const projects =
    Array.isArray(projectsData.items) && projectsData.items.length
      ? projectsData.items
      : DEFAULT_PROJECTS;

  const approachItems =
    Array.isArray(approach.items) && approach.items.length
      ? approach.items
      : DEFAULT_APPROACH;

  const visible = (key) => isVisible(sectionMap[key]);

  const customSections = (page?.sections || []).filter(
    (section) =>
      section.section_key?.startsWith("custom-") && isVisible(section),
  );

  const currentIndex =
    projects.length > 0 ? Math.min(activeSlide, projects.length - 1) : 0;

  const currentProject = projects[currentIndex];

  const nextSlide = () => {
    if (projects.length > 1) {
      setActiveSlide((current) => (current + 1) % projects.length);
    }
  };

  const previousSlide = () => {
    if (projects.length > 1) {
      setActiveSlide(
        (current) => (current - 1 + projects.length) % projects.length,
      );
    }
  };

  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={{ backgroundColor: C.cream }}
      >
        <div className="text-center">
          <LoaderCircle
            size={42}
            className="mx-auto animate-spin"
            style={{ color: C.red }}
          />
          <p className="mt-4 text-sm font-bold" style={{ color: C.muted }}>
            Loading portfolio...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main
      className="min-h-screen overflow-hidden text-[#263746]"
      style={{ backgroundColor: C.cream }}
    >
      {/* HERO */}
      {visible("hero") && (
        <section
          id="home"
          className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
        >
          <div
            className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full blur-3xl"
            style={{ backgroundColor: "#A6C8E277" }}
          />

          <div
            className="pointer-events-none absolute -bottom-20 -left-40 h-96 w-96 rounded-full blur-3xl"
            style={{ backgroundColor: "#F4BAA377" }}
          />

          <div
            className="pointer-events-none absolute right-[12%] top-28 h-20 w-20 rounded-full border-[12px] opacity-30"
            style={{ borderColor: C.red }}
          />

          <div
            className="pointer-events-none absolute bottom-20 right-[42%] h-5 w-5 rounded-full"
            style={{ backgroundColor: C.red }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div
                className="mb-8 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: "#FFFFFFB5",
                  borderColor: C.peach,
                  color: C.red,
                }}
              >
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: C.red }}
                />
                {hero.badge}
              </div>

              <p className="mb-3 text-lg font-medium text-[#657786]">
                {hero.greeting}
              </p>

              <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                {hero.firstName}
                <span className="block" style={{ color: C.blue }}>
                  {hero.lastName}
                  <span style={{ color: C.red }}>.</span>
                </span>
              </h1>

              <div className="mt-7 flex flex-wrap gap-3">
                {(Array.isArray(hero.roles) ? hero.roles : []).map(
                  (role, index) => (
                    <span
                      key={`${role}-${index}`}
                      className="rounded-lg px-4 py-2 text-sm font-bold"
                      style={{
                        backgroundColor:
                          index % 2 === 0 ? C.softRed : "#E2EFF7",
                        color: index % 2 === 0 ? C.red : C.blue,
                      }}
                    >
                      {role}
                    </span>
                  ),
                )}
              </div>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#657786] sm:text-lg">
                {hero.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={hero.primaryButtonLink || "#projects"}
                  className="inline-flex items-center gap-3 rounded-xl px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: `linear-gradient(135deg, ${C.red}, #D87579)`,
                  }}
                >
                  {hero.primaryButton || "Explore My Work"}
                  <ArrowUpRight size={19} />
                </a>

                <Link
                  to={hero.secondaryButtonLink || "/contact"}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#263746]/15 bg-white/80 px-7 py-4 font-bold transition hover:-translate-y-1 hover:border-[#F4BAA3]"
                >
                  {hero.secondaryButton || "Contact Me"}
                  <Mail size={18} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                {hero.github && (
                  <a
                    href={hero.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#C94B50]"
                  >
                    <GithubIcon size={18} />
                    GitHub
                  </a>
                )}

                {hero.linkedin && (
                  <a
                    href={hero.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#619DC6]"
                  >
                    <LinkedinIcon size={18} />
                    LinkedIn
                  </a>
                )}

                {hero.email && (
                  <a
                    href={`mailto:${hero.email}`}
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#C94B50]"
                  >
                    <Mail size={18} />
                    Email
                  </a>
                )}
              </div>
            </motion.div>

            {/* PROFILE CARD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div
                className="absolute -inset-5 rounded-[3rem] blur-2xl"
                style={{ backgroundColor: "#A6C8E277" }}
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-6 shadow-[0_25px_80px_rgba(38,55,70,0.13)] sm:p-8">
                <div
                  className="absolute left-0 top-0 h-2 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${C.peach}, ${C.red}, ${C.blue})`,
                  }}
                />

                <div className="mb-8 flex items-center justify-between pt-2">
                  <div>
                    <p
                      className="text-xs font-black uppercase tracking-[0.2em]"
                      style={{ color: C.red }}
                    >
                      {hero.profileLabel}
                    </p>

                    <h2 className="mt-2 text-2xl font-black">
                      {hero.profileTitle}
                    </h2>
                  </div>

                  <div
                    className="rounded-2xl p-4"
                    style={{ backgroundColor: C.softRed, color: C.red }}
                  >
                    <Code size={30} />
                  </div>
                </div>

                <div
                  className="relative overflow-hidden rounded-2xl p-7"
                  style={{ backgroundColor: C.cream }}
                >
                  <div
                    className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-60"
                    style={{ backgroundColor: C.peach }}
                  />

                  <div
                    className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full opacity-50"
                    style={{ backgroundColor: C.lightBlue }}
                  />

                  <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#657786]">
                      {hero.profileApproachTitle}
                    </p>

                    <div className="mt-6 space-y-4">
                      {(Array.isArray(hero.approachItems)
                        ? hero.approachItems
                        : []
                      ).map((raw, index) => {
                        const item = normalizeItem(raw);

                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 15 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="flex items-center gap-4 rounded-xl border border-white/70 bg-white/85 p-4"
                          >
                            <span
                              className="font-black"
                              style={{
                                color: index === 0 ? C.red : C.blue,
                              }}
                            >
                              {item.number ||
                                String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="text-sm font-bold">
                              {item.label || item.title || ""}
                            </span>

                            <CheckCircle2
                              className="ml-auto"
                              size={17}
                              style={{ color: C.red }}
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {(Array.isArray(hero.expertise) ? hero.expertise : [])
                    .slice(0, 3)
                    .map((raw, index) => {
                      const item = normalizeItem(raw);

                      return (
                        <div
                          key={index}
                          className="rounded-xl border border-[#263746]/10 p-4 text-center transition hover:-translate-y-1"
                          style={{
                            backgroundColor:
                              index === 1 ? C.softRed : "#FFFFFF",
                          }}
                        >
                          <Icon
                            name={item.icon}
                            size={23}
                            className="mx-auto mb-2"
                          />

                          <span className="text-xs font-bold text-[#657786]">
                            {item.label || item.name}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>

              {(Array.isArray(hero.floatingCards)
                ? hero.floatingCards
                : []
              ).map((raw, index) => {
                const item = normalizeItem(raw);

                return (
                  <motion.div
                    key={index}
                    animate={{ y: index === 0 ? [0, -10, 0] : [0, 10, 0] }}
                    transition={{
                      duration: index === 0 ? 4 : 5,
                      repeat: Infinity,
                    }}
                    className={`absolute ${
                      index === 0 ? "-left-8 top-20" : "-right-7 bottom-24"
                    } hidden rounded-2xl border border-white bg-white p-4 shadow-xl sm:block`}
                  >
                    <Icon
                      name={item.icon}
                      size={25}
                      className={
                        index === 0 ? "text-[#C94B50]" : "text-[#619DC6]"
                      }
                    />
                    <p className="mt-2 text-xs font-bold">{item.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* ABOUT */}
      {visible("about") && (
        <section
          id="about"
          className="border-y border-[#263746]/10 bg-white px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p
                className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.red }}
              >
                {about.eyebrow}
              </p>

              <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                {about.heading}
              </h2>

              <div
                className="mt-7 h-1.5 w-24 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${C.red}, ${C.peach})`,
                }}
              />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#657786]">
              {(Array.isArray(about.paragraphs) ? about.paragraphs : []).map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {/* SKILLS */}
      {visible("skills") && (
        <section id="skills" className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={skillsData.eyebrow}
              title={skillsData.heading}
              description={skillsData.description}
              centered
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={`${skill.name}-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group rounded-2xl border border-[#263746]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor:
                        index % 3 === 0
                          ? C.softRed
                          : index % 3 === 1
                            ? "#E7F0F6"
                            : C.cream,
                      color: index % 3 === 0 ? C.red : C.blue,
                    }}
                  >
                    <Icon name={skill.icon} size={27} />
                  </div>

                  <p
                    className="mb-2 text-xs font-black uppercase tracking-wider"
                    style={{ color: C.red }}
                  >
                    {skill.category}
                  </p>

                  <h3 className="mb-3 text-xl font-black">{skill.name}</h3>

                  <p className="text-sm leading-7 text-[#657786]">
                    {skill.description}
                  </p>

                  <div
                    className="mt-6 h-1 w-10 rounded-full transition-all duration-500 group-hover:w-full"
                    style={{
                      backgroundColor: index % 3 === 0 ? C.red : C.peach,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SERVICES */}
      {visible("services") && (
        <section
          id="services"
          className="border-y border-[#263746]/10 bg-white px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={servicesData.eyebrow}
              title={servicesData.heading}
              description={servicesData.description}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <motion.div
                  key={`${service.title}-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-3xl border border-[#263746]/10 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  style={{
                    backgroundColor:
                      index % 3 === 1
                        ? C.softRed
                        : index % 3 === 2
                          ? C.cream
                          : "#FFFFFF",
                  }}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className="rounded-2xl p-4"
                      style={{
                        backgroundColor:
                          index % 2 === 0 ? C.softRed : "#E2EFF7",
                        color: index % 2 === 0 ? C.red : C.blue,
                      }}
                    >
                      <Icon name={service.icon} size={29} />
                    </div>

                    <span className="text-sm font-black text-[#AAB5BC]">
                      {service.number || String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-black">{service.title}</h3>

                  <p className="text-sm leading-7 text-[#657786]">
                    {service.description}
                  </p>

                  <div
                    className="mt-8 flex items-center gap-2 text-sm font-bold"
                    style={{ color: C.red }}
                  >
                    {servicesData.itemFooter}
                    <ArrowUpRight size={17} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {visible("projects") && (
        <section id="projects" className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p
                  className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                  style={{ color: C.red }}
                >
                  {projectsData.eyebrow}
                </p>

                <h2 className="text-4xl font-black sm:text-5xl">
                  {projectsData.heading}
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-[#657786]">
                  {projectsData.description}
                </p>
              </div>

              {projects.length > 1 && (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous project"
                    className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#FCE9E7] hover:text-[#C94B50]"
                  >
                    <ArrowLeft size={21} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#E2EFF7] hover:text-[#619DC6]"
                  >
                    <ArrowRight size={21} />
                  </button>
                </div>
              )}
            </div>

            {currentProject && (
              <div className="overflow-hidden rounded-[2rem] border border-[#263746]/10 bg-white shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentProject.number}-${currentIndex}`}
                    initial={{ opacity: 0, x: 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -35 }}
                    transition={{ duration: 0.3 }}
                    className="grid lg:grid-cols-2"
                  >
                    <div
                      className="relative flex min-h-[320px] items-center justify-center overflow-hidden p-8 sm:min-h-[430px] sm:p-12"
                      style={{
                        backgroundColor: currentProject.background || "#E2EFF7",
                      }}
                    >
                      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/30" />

                      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[35px] border-white/30" />

                      <div
                        className="absolute right-10 top-10 h-5 w-5 rounded-full"
                        style={{ backgroundColor: C.red }}
                      />

                      <div className="relative w-full max-w-md">
                        <div className="mb-4 flex items-center justify-between rounded-t-2xl bg-white px-5 py-3 shadow-sm">
                          <div className="flex gap-2">
                            <span className="h-3 w-3 rounded-full bg-[#C94B50]" />
                            <span className="h-3 w-3 rounded-full bg-[#F4BAA3]" />
                            <span className="h-3 w-3 rounded-full bg-[#619DC6]" />
                          </div>

                          <span className="text-[10px] font-bold tracking-widest text-[#657786]">
                            {currentProject.label || "PROJECT"}
                          </span>
                        </div>

                        <div className="rounded-b-2xl bg-white p-7 shadow-2xl sm:p-10">
                          <div className="mb-7 flex items-center justify-between">
                            <div
                              className="rounded-2xl p-4"
                              style={{
                                backgroundColor:
                                  currentProject.background || C.cream,
                                color: currentProject.accent || C.blue,
                              }}
                            >
                              <Icon name={currentProject.icon} size={40} />
                            </div>

                            <Sparkles size={22} style={{ color: C.red }} />
                          </div>

                          <p className="mb-3 text-xs font-black tracking-widest text-[#A0ADB7]">
                            PROJECT {currentProject.number || "01"}
                          </p>

                          <h3 className="text-3xl font-black">
                            {currentProject.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-[#657786]">
                            {currentProject.type}
                          </p>

                          <div className="mt-7 flex flex-wrap gap-2">
                            {(Array.isArray(currentProject.tech)
                              ? currentProject.tech
                              : []
                            ).map((tech, index) => (
                              <span
                                key={`${tech}-${index}`}
                                className="rounded-lg px-3 py-2 text-xs font-bold"
                                style={{
                                  backgroundColor:
                                    currentProject.background || C.cream,
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                      <p
                        className="mb-5 text-xs font-black uppercase tracking-[0.25em]"
                        style={{ color: C.red }}
                      >
                        Project {currentProject.number || "01"} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </p>

                      <h3 className="text-3xl font-black sm:text-4xl">
                        {currentProject.title}
                      </h3>

                      <p className="mt-5 leading-8 text-[#657786]">
                        {currentProject.description}
                      </p>

                      <h4 className="mb-4 mt-8 text-sm font-black">
                        Technologies Used
                      </h4>

                      <div className="flex flex-wrap gap-2">
                        {(Array.isArray(currentProject.tech)
                          ? currentProject.tech
                          : []
                        ).map((tech, index) => (
                          <span
                            key={`${tech}-${index}`}
                            className="rounded-full px-4 py-2 text-xs font-bold"
                            style={{
                              backgroundColor: C.cream,
                              color: C.dark,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {currentProject.link ? (
                        <a
                          href={currentProject.link}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-9 inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 font-bold text-white shadow-md transition hover:-translate-y-1"
                          style={{
                            background: `linear-gradient(135deg, ${C.red}, #D87579)`,
                          }}
                        >
                          {currentProject.linkText || "Explore Project"}
                          <ExternalLink size={18} />
                        </a>
                      ) : (
                        <span className="mt-9 inline-flex w-fit items-center gap-2 rounded-xl bg-[#F4F0E2] px-6 py-4 text-sm font-bold">
                          <CheckCircle2 size={18} />
                          {currentProject.linkText || "Personal Project"}
                        </span>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {projects.length > 1 && (
              <>
                <div className="mt-7 flex items-center justify-center gap-3">
                  {projects.map((project, index) => (
                    <button
                      key={`${project.number}-${index}`}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Go to project ${index + 1}`}
                      className="h-2.5 rounded-full transition-all"
                      style={{
                        width: currentIndex === index ? "42px" : "12px",
                        backgroundColor:
                          currentIndex === index ? C.red : "#C9D5DC",
                      }}
                    />
                  ))}
                </div>

                <p className="mt-3 text-center text-xs font-semibold text-[#87949D]">
                  {String(currentIndex + 1).padStart(2, "0")} —{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>
              </>
            )}
          </div>
        </section>
      )}

      {/* APPROACH */}
      {visible("approach") && (
        <section className="border-y border-[#263746]/10 bg-white px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <p
                className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.red }}
              >
                {approach.eyebrow}
              </p>

              <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                {approach.heading}
              </h2>

              <div
                className="mt-6 h-1.5 w-20 rounded-full"
                style={{ backgroundColor: C.peach }}
              />

              <p className="mt-6 max-w-lg leading-8 text-[#657786]">
                {approach.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {approachItems.map((raw, index) => {
                const item = normalizeItem(raw);

                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -7 }}
                    className="rounded-3xl p-7 shadow-sm transition hover:shadow-lg"
                    style={{
                      backgroundColor:
                        item.background ||
                        (index % 2 === 0 ? C.softRed : "#E2EFF7"),
                    }}
                  >
                    <Icon
                      name={item.icon}
                      size={30}
                      className={
                        index % 2 === 0 ? "text-[#C94B50]" : "text-[#619DC6]"
                      }
                    />

                    <h3 className="mt-8 text-sm font-black sm:text-base">
                      {item.label || item.title}
                    </h3>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CUSTOM DASHBOARD SECTIONS */}
      {customSections.map((section) => {
        const content = parseContent(section.content);

        return (
          <section
            key={section.id || section.section_key}
            id={section.section_key}
            className="border-b border-[#263746]/10 bg-white px-5 py-20 sm:px-8 lg:px-12"
          >
            <div className="mx-auto max-w-7xl">
              {content.eyebrow && (
                <p
                  className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                  style={{ color: C.red }}
                >
                  {content.eyebrow}
                </p>
              )}

              <h2 className="text-4xl font-black">
                {content.heading || section.title}
              </h2>

              {content.subtitle && (
                <p className="mt-4 text-lg font-bold text-[#657786]">
                  {content.subtitle}
                </p>
              )}

              {content.description && (
                <p className="mt-5 max-w-3xl leading-8 text-[#657786]">
                  {content.description}
                </p>
              )}

              {Array.isArray(content.paragraphs) && (
                <div className="mt-6 space-y-4 text-[#657786]">
                  {content.paragraphs.map((paragraph, index) => (
                    <p key={index} className="leading-8">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {Array.isArray(content.items) && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {content.items.map((item, index) => {
                    const normalized = normalizeItem(item);

                    return (
                      <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        className="rounded-2xl border border-[#263746]/10 p-6"
                        style={{
                          backgroundColor:
                            index % 2 === 0 ? C.softRed : "#E7F0F6",
                        }}
                      >
                        {normalized.icon && (
                          <div
                            className="mb-4"
                            style={{
                              color: index % 2 === 0 ? C.red : C.blue,
                            }}
                          >
                            <Icon name={normalized.icon} size={25} />
                          </div>
                        )}

                        <h3 className="font-black">
                          {normalized.title ||
                            normalized.label ||
                            `Item ${index + 1}`}
                        </h3>

                        {normalized.description && (
                          <p className="mt-3 text-sm leading-7 text-[#657786]">
                            {normalized.description}
                          </p>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* CONTACT */}
      {visible("contact") && (
        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <div
            className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-7 py-16 text-center shadow-2xl sm:px-16 sm:py-20"
            style={{
              background: `linear-gradient(135deg, ${C.dark}, #344D62)`,
            }}
          >
            <div
              className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: "#619DC677" }}
            />

            <div
              className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: "#C94B5066" }}
            />

            <div className="absolute right-12 top-12 hidden h-12 w-12 rounded-full border-8 border-white/10 sm:block" />

            <div className="relative">
              <div
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{ backgroundColor: "#FFFFFF18", color: C.peach }}
              >
                <Mail size={30} />
              </div>

              <p
                className="mb-5 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.peach }}
              >
                {contact.eyebrow}
              </p>

              <h2 className="text-4xl font-black leading-tight text-white sm:text-6xl">
                {contact.heading}
              </h2>

              <p className="mx-auto mt-7 max-w-xl leading-8 text-white/70">
                {contact.description}
              </p>

              <Link
                to={contact.buttonLink || "/contact"}
                className="mt-9 inline-flex items-center gap-3 rounded-xl px-8 py-4 font-black text-white shadow-lg transition hover:-translate-y-1"
                style={{
                  background: `linear-gradient(135deg, ${C.red}, #D87579)`,
                }}
              >
                {contact.buttonText || "Start a Conversation"}
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      {visible("footer") && (
        <footer className="border-t border-[#263746]/10 bg-white px-5 py-9 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
            <a href="#home" className="text-xl font-black">
              <span style={{ color: C.dark }}>{footer.brand || "NEDA"}</span>
              <span style={{ color: C.red }}>.</span>
            </a>

            <p className="text-center text-xs font-medium text-[#87949D]">
              © {new Date().getFullYear()} {footer.copyright}
            </p>

            <div className="flex gap-5">
              {footer.github && (
                <a
                  href={footer.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="transition hover:-translate-y-1"
                  style={{ color: C.blue }}
                >
                  <GithubIcon size={20} />
                </a>
              )}

              {footer.linkedin && (
                <a
                  href={footer.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="transition hover:-translate-y-1"
                  style={{ color: C.blue }}
                >
                  <LinkedinIcon size={20} />
                </a>
              )}
            </div>
          </div>
        </footer>
      )}

      {/* API WARNING */}
      {apiError && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-[#F4BAA3] bg-white px-4 py-3 text-xs font-semibold text-[#657786] shadow-lg">
          Could not load saved homepage content. Default content is displayed.
        </div>
      )}
    </main>
  );
}

export default Home;
