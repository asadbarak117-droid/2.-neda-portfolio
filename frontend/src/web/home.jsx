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
} from "lucide-react";

import { apiRequest } from "../lib/api";

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
};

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
    name: "MongoDB",
    category: "Database",
    description: "Working with document-based database systems.",
  },
  {
    icon: "Database",
    name: "MySQL",
    category: "Database",
    description: "Working with relational databases and SQL.",
  },
];

const DEFAULT_SERVICES = [
  {
    icon: "Layout",
    title: "Frontend Development",
    number: "01",
    description:
      "Responsive, clean and user-friendly interfaces using React and modern styling tools.",
  },
  {
    icon: "Server",
    title: "Backend Development",
    number: "02",
    description:
      "Server-side application development and backend functionality using Node.js and Express.",
  },
  {
    icon: "Database",
    title: "Database Integration",
    number: "03",
    description:
      "Working with databases to support application data and storage requirements.",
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
    accent: "#F4BAA3",
    number: "01",
    linkText: "Explore Live Project",
    background: "#F9E5DC",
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
];

const DEFAULT_APPROACH = [
  { icon: "Palette", label: "Visual Design", background: "#F4BAA3" },
  { icon: "Smartphone", label: "Responsive UI", background: "#A6C8E2" },
  { icon: "Code", label: "Clean Code", background: "#A6C8E2" },
  { icon: "Globe", label: "Web Solutions", background: "#F4BAA3" },
];

const ICONS = {
  Code,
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
};

function Icon({ name, size = 24, className = "" }) {
  const Component = ICONS[name] || Code;
  return <Component size={size} className={className} />;
}

function getResponsePage(response) {
  return response?.data?.page || response?.page || null;
}

function parseContent(content) {
  if (!content) return {};

  if (typeof content === "string") {
    try {
      return JSON.parse(content);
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
  if (typeof item === "string") {
    return { label: item };
  }

  return item || {};
}

function isVisible(section) {
  if (!section) return true;

  const value = section.is_visible ?? section.isVisible;

  // The public API currently does not return is_visible.
  // Missing visibility must therefore mean visible.
  if (value === undefined || value === null) return true;

  return !(
    value === false ||
    value === 0 ||
    value === "0" ||
    value === "false"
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
          setApiError(true);
        }
      } finally {
        if (active) setLoading(false);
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
      map[section.section_key] = section;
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

  const skills = skillsData.items?.length ? skillsData.items : DEFAULT_SKILLS;

  const services = servicesData.items?.length
    ? servicesData.items
    : DEFAULT_SERVICES;

  const projects = projectsData.items?.length
    ? projectsData.items
    : DEFAULT_PROJECTS;

  const approachItems = approach.items?.length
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
            size={40}
            className="mx-auto animate-spin"
            style={{ color: C.blue }}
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
            style={{ backgroundColor: "#A6C8E255" }}
          />

          <div
            className="pointer-events-none absolute -bottom-20 -left-40 h-96 w-96 rounded-full blur-3xl"
            style={{ backgroundColor: "#F4BAA355" }}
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
                  backgroundColor: "#FFFFFF80",
                  borderColor: C.lightBlue,
                  color: C.blue,
                }}
              >
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: C.blue }}
                />
                {hero.badge}
              </div>

              <p className="mb-3 text-lg font-medium text-[#657786]">
                {hero.greeting}
              </p>

              <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                {hero.firstName}
                <span className="block" style={{ color: C.blue }}>
                  {hero.lastName}.
                </span>
              </h1>

              <div className="mt-7 flex flex-wrap gap-3">
                {(hero.roles || []).map((role, index) => (
                  <span
                    key={`${role}-${index}`}
                    className="rounded-lg px-3 py-2 text-sm font-bold"
                    style={{
                      backgroundColor: index % 2 === 0 ? C.peach : C.lightBlue,
                    }}
                  >
                    {role}
                  </span>
                ))}
              </div>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#657786] sm:text-lg">
                {hero.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={hero.primaryButtonLink || "#projects"}
                  className="inline-flex items-center gap-3 rounded-xl px-7 py-4 font-bold text-[#263746] shadow-lg transition hover:-translate-y-1"
                  style={{ backgroundColor: C.peach }}
                >
                  {hero.primaryButton || "Explore My Work"}
                  <ArrowUpRight size={19} />
                </a>

                <Link
                  to={hero.secondaryButtonLink || "/contact"}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#263746]/20 bg-white/70 px-7 py-4 font-bold transition hover:-translate-y-1"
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
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] hover:text-[#619DC6]"
                  >
                    GH GitHub
                  </a>
                )}

                {hero.linkedin && (
                  <a
                    href={hero.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] hover:text-[#619DC6]"
                  >
                    in LinkedIn
                  </a>
                )}

                {hero.email && (
                  <a
                    href={`mailto:${hero.email}`}
                    className="flex items-center gap-2 text-sm font-bold text-[#657786] hover:text-[#619DC6]"
                  >
                    <Mail size={18} />
                    Email
                  </a>
                )}
              </div>
            </motion.div>

            {/* HERO PROFILE CARD */}

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div
                className="absolute -inset-5 rounded-[3rem] blur-2xl"
                style={{ backgroundColor: "#A6C8E255" }}
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-2xl sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p
                      className="text-xs font-black uppercase tracking-[0.2em]"
                      style={{ color: C.blue }}
                    >
                      {hero.profileLabel}
                    </p>
                    <h2 className="mt-2 text-2xl font-black">
                      {hero.profileTitle}
                    </h2>
                  </div>

                  <div
                    className="rounded-2xl p-4"
                    style={{ backgroundColor: C.cream, color: C.blue }}
                  >
                    <Code size={30} />
                  </div>
                </div>

                <div
                  className="relative overflow-hidden rounded-2xl p-7"
                  style={{ backgroundColor: C.cream }}
                >
                  <div
                    className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-50"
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
                      {(hero.approachItems || []).map((raw, index) => {
                        const item = normalizeItem(raw);

                        return (
                          <div
                            key={index}
                            className="flex items-center gap-4 rounded-xl border border-white/70 bg-white/75 p-4"
                          >
                            <span
                              className="font-black"
                              style={{ color: C.blue }}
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
                              style={{ color: C.blue }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {(hero.expertise || []).slice(0, 3).map((raw, index) => {
                    const item = normalizeItem(raw);

                    return (
                      <div
                        key={index}
                        className="rounded-xl border border-[#263746]/10 p-4 text-center transition hover:-translate-y-1 hover:bg-[#F4F0E2]"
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

              {(hero.floatingCards || []).map((raw, index) => {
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
                    } hidden rounded-2xl bg-white p-4 shadow-xl sm:block`}
                  >
                    <Icon name={item.icon} size={25} />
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
                style={{ color: C.blue }}
              >
                {about.eyebrow}
              </p>

              <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                {about.heading}
              </h2>

              <div
                className="mt-7 h-1.5 w-24 rounded-full"
                style={{ backgroundColor: C.peach }}
              />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#657786]">
              {(about.paragraphs || []).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SKILLS */}

      {visible("skills") && (
        <section id="skills" className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p
                className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.blue }}
              >
                {skillsData.eyebrow}
              </p>

              <h2 className="text-4xl font-black sm:text-5xl">
                {skillsData.heading}
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-[#657786]">
                {skillsData.description}
              </p>
            </div>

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
                      backgroundColor: index % 2 === 0 ? C.cream : "#E7F0F6",
                      color: C.blue,
                    }}
                  >
                    <Icon name={skill.icon} size={27} />
                  </div>

                  <p
                    className="mb-2 text-xs font-black uppercase tracking-wider"
                    style={{ color: C.blue }}
                  >
                    {skill.category}
                  </p>

                  <h3 className="mb-3 text-xl font-black">{skill.name}</h3>

                  <p className="text-sm leading-7 text-[#657786]">
                    {skill.description}
                  </p>

                  <div
                    className="mt-6 h-1 w-10 rounded-full transition-all group-hover:w-full"
                    style={{ backgroundColor: C.peach }}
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
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p
                  className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                  style={{ color: C.blue }}
                >
                  {servicesData.eyebrow}
                </p>

                <h2 className="text-4xl font-black sm:text-5xl">
                  {servicesData.heading}
                </h2>
              </div>

              <p className="max-w-md leading-7 text-[#657786]">
                {servicesData.description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service, index) => (
                <motion.div
                  key={`${service.title}-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-3xl border border-[#263746]/10 p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  style={{
                    backgroundColor: index === 1 ? C.cream : "#FFFFFF",
                  }}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className="rounded-2xl p-4"
                      style={{
                        backgroundColor: index === 1 ? C.peach : C.cream,
                        color: C.blue,
                      }}
                    >
                      <Icon name={service.icon} size={29} />
                    </div>

                    <span className="text-sm font-black text-[#AAB5BC]">
                      {service.number || String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-black">{service.title}</h3>

                  <p className="leading-7 text-[#657786]">
                    {service.description}
                  </p>

                  <div
                    className="mt-8 flex items-center gap-2 text-sm font-bold"
                    style={{ color: C.blue }}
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
                  style={{ color: C.blue }}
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
                    className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#A6C8E2]"
                  >
                    <ArrowLeft size={21} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#F4BAA3]"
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

                      <div className="relative w-full max-w-md">
                        <div className="mb-4 flex items-center justify-between rounded-t-2xl bg-white px-5 py-3 shadow-sm">
                          <div className="flex gap-2">
                            <span className="h-3 w-3 rounded-full bg-[#F4BAA3]" />
                            <span className="h-3 w-3 rounded-full bg-[#A6C8E2]" />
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
                                color: C.blue,
                              }}
                            >
                              <Icon name={currentProject.icon} size={40} />
                            </div>

                            <Sparkles size={22} style={{ color: C.blue }} />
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
                            {(currentProject.tech || []).map((tech, index) => (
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
                        style={{ color: C.blue }}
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
                        {(currentProject.tech || []).map((tech, index) => (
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
                          className="mt-9 inline-flex w-fit items-center gap-3 rounded-xl px-6 py-4 font-bold text-[#263746] shadow-md transition hover:-translate-y-1"
                          style={{ backgroundColor: C.peach }}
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
                          currentIndex === index ? C.blue : "#C9D5DC",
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
                style={{ color: C.blue }}
              >
                {approach.eyebrow}
              </p>

              <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                {approach.heading}
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-[#657786]">
                {approach.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {approachItems.map((raw, index) => {
                const item = normalizeItem(raw);

                return (
                  <div
                    key={index}
                    className="rounded-3xl p-7 transition hover:-translate-y-2 hover:shadow-lg"
                    style={{
                      backgroundColor:
                        item.background ||
                        (index % 2 === 0 ? C.peach : C.lightBlue),
                    }}
                  >
                    <Icon name={item.icon} size={30} />

                    <h3 className="mt-8 text-sm font-black sm:text-base">
                      {item.label || item.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CUSTOM SECTIONS FROM DASHBOARD */}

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
                  style={{ color: C.blue }}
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
                      <div
                        key={index}
                        className="rounded-2xl border border-[#263746]/10 bg-[#F4F0E2] p-6"
                      >
                        {normalized.icon && (
                          <div className="mb-4" style={{ color: C.blue }}>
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
                      </div>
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
            className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-7 py-16 text-center sm:px-16 sm:py-20"
            style={{ backgroundColor: C.dark }}
          >
            <div
              className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: "#619DC655" }}
            />

            <div
              className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: "#F4BAA344" }}
            />

            <div className="relative">
              <p
                className="mb-5 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.lightBlue }}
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
                className="mt-9 inline-flex items-center gap-3 rounded-xl px-8 py-4 font-black text-[#263746] shadow-lg transition hover:-translate-y-1"
                style={{ backgroundColor: C.peach }}
              >
                {contact.buttonText}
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
              {footer.brand || "NEDA.DEV"}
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
                  className="text-sm font-bold transition hover:-translate-y-1"
                  style={{ color: C.blue }}
                >
                  GH
                </a>
              )}

              {footer.linkedin && (
                <a
                  href={footer.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-sm font-bold transition hover:-translate-y-1"
                  style={{ color: C.blue }}
                >
                  in
                </a>
              )}
            </div>
          </div>
        </footer>
      )}

      {apiError && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-[#F4BAA3] bg-white px-4 py-3 text-xs font-semibold text-[#657786] shadow-lg">
          Could not load saved homepage content. Default content is displayed.
        </div>
      )}
    </main>
  );
}

export default Home;
