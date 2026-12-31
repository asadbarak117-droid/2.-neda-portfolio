import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { apiRequest } from "../lib/api";
import "./About.css";

import {
  UserRound,
  GraduationCap,
  Code2,
  Database,
  Server,
  Globe,
  Lightbulb,
  Mail,
  ArrowUpRight,
  BriefcaseBusiness,
  BookOpen,
  BrainCircuit,
  Rocket,
  Monitor,
  Languages,
  Terminal,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Layers,
  Zap,
  Heart,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

// ------------------------------------------------------
// COLORS
// Original colors preserved + red and snow white accents
// ------------------------------------------------------

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
  white: "#FFFFFF",
  red: "#D95757",
  snow: "#FFFAFA",
};

// ------------------------------------------------------
// ICONS
// ------------------------------------------------------

const ICONS = {
  UserRound,
  GraduationCap,
  Code2,
  Database,
  Server,
  Globe,
  Lightbulb,
  Mail,
  BriefcaseBusiness,
  BookOpen,
  BrainCircuit,
  Rocket,
  Monitor,
  Languages,
  Terminal,
  Sparkles,
  Layers,
  Heart,
  Zap,
  CheckCircle2,
};

function getIcon(name, fallback = Code2) {
  if (!name || typeof name !== "string") return fallback;

  const normalized = name
    .trim()
    .replace(/[-_\s]/g, "")
    .toLowerCase();

  const matchedKey = Object.keys(ICONS).find(
    (key) => key.toLowerCase() === normalized,
  );

  return matchedKey ? ICONS[matchedKey] : fallback;
}

// ------------------------------------------------------
// HELPERS
// ------------------------------------------------------

function getResponseData(response) {
  const body = response?.data ?? response;
  return body?.data ?? body ?? {};
}

function parseContent(value) {
  if (!value) return {};

  if (typeof value === "object" && !Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  return {};
}

function isVisible(section) {
  const value = section?.is_visible;

  if (value === undefined || value === null) return true;

  return value === true || value === 1 || value === "1" || value === "true";
}

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

// ------------------------------------------------------
// SOCIAL ICONS
// ------------------------------------------------------

function GithubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.22-5.09 5.5.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.45 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.05 10.8h-2.94v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.32V9h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.54 1.96 3.54 4.5v5.22Z" />
    </svg>
  );
}

// ------------------------------------------------------
// WINTER SANTA DECORATION
// ------------------------------------------------------

function WinterSanta() {
  return (
    <div className="winter-santa" aria-label="Santa and snow decoration">
      <div className="snow-ring">
        <span>❄</span>
        <span>❄</span>
        <span>❄</span>
        <span>❄</span>
      </div>

      <div className="santa-icon">🎅</div>

      <span className="winter-snow snow-one">❄</span>
      <span className="winter-snow snow-two">❄</span>
    </div>
  );
}

// ------------------------------------------------------
// SOCIAL LINKS
// ------------------------------------------------------

function SocialLinks({ github, linkedin }) {
  return (
    <div className="flex flex-wrap gap-3">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-xl bg-[#263746] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#263746]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#619DC6]"
        >
          <GithubIcon size={18} />
          GitHub
          <ArrowUpRight
            size={16}
            className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      )}

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[#263746]/15 bg-white px-6 py-3.5 font-bold text-[#263746] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#619DC6] hover:text-[#619DC6]"
        >
          <LinkedinIcon size={18} />
          LinkedIn
        </a>
      )}
    </div>
  );
}

// ------------------------------------------------------
// SECTION HEADING
// ------------------------------------------------------

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div variants={reveal} className="mb-14 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#619DC6]/20 bg-[#FFFAFA] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6] shadow-sm">
        <Sparkles size={14} className="text-[#D95757]" />
        {eyebrow}
      </div>

      <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
        {title}
        <span className="text-[#D95757]">.</span>
      </h2>

      <p className="mt-5 max-w-xl text-base leading-8 text-[#657786]">
        {description}
      </p>

      <div className="mt-7 flex items-center gap-2">
        <span className="h-1.5 w-12 rounded-full bg-[#F4BAA3]" />
        <span className="h-1.5 w-5 rounded-full bg-[#A6C8E2]" />
        <span className="h-1.5 w-2 rounded-full bg-[#D95757]" />
      </div>
    </motion.div>
  );
}

// ------------------------------------------------------
// ABOUT PAGE
// ------------------------------------------------------

export default function About() {
  const [sections, setSections] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ----------------------------------------------------
  // LOAD ABOUT PAGE FROM BACKEND
  // ----------------------------------------------------

  useEffect(() => {
    let active = true;

    async function loadAboutPage() {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest("/public/pages/about");
        const data = getResponseData(response);

        const page = data.page;

        if (!page || !Array.isArray(page.sections)) {
          throw new Error(
            "The backend response does not contain valid About page sections.",
          );
        }

        const mapped = {};

        const sortedSections = [...page.sections].sort(
          (a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0),
        );

        sortedSections.forEach((section) => {
          if (!section.section_key || !isVisible(section)) return;

          mapped[section.section_key] = {
            ...parseContent(section.content),
            id: section.id,
            title: section.title,
            sortOrder: Number(section.sort_order || 0),
          };
        });

        if (active) {
          setSections(mapped);
        }
      } catch (err) {
        console.error("About page API error:", err);

        if (active) {
          setError(err?.message || "Unable to load About page content.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAboutPage();

    return () => {
      active = false;
    };
  }, []);

  // ----------------------------------------------------
  // GET SECTION DATA
  // ----------------------------------------------------

  const hero = sections.hero;
  const education = sections.education;
  const journey = sections.journey;
  const skills = sections.skills;
  const projects = sections.projects;
  const languages = sections.languages;
  const interests = sections.interests;
  const goals = sections.goals;
  const contact = sections.contact;
  const footer = sections.footer;

  // ----------------------------------------------------
  // LOADING
  // ----------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#F4F0E2]">
        <LoaderCircle size={40} className="animate-spin text-[#619DC6]" />
        <p className="text-sm font-bold text-[#657786]">
          Loading About page...
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // ERROR
  // ----------------------------------------------------

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F4F0E2] px-5 text-center">
        <AlertCircle size={42} className="text-[#D95757]" />

        <h2 className="mt-5 text-2xl font-black text-[#263746]">
          Could not load About page
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#657786]">
          {error}
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-xl bg-[#263746] px-6 py-3 font-bold text-white transition hover:bg-[#619DC6]"
        >
          Try Again
        </button>
      </div>
    );
  }

  // ----------------------------------------------------
  // PAGE
  // ----------------------------------------------------

  return (
    <main className="overflow-hidden bg-[#F4F0E2] text-[#263746]">
      {/* HERO */}

      {hero && (
        <section className="relative px-5 pb-28 pt-36 sm:px-8 sm:pt-40">
          <div className="pointer-events-none absolute -right-32 top-16 h-[450px] w-[450px] rounded-full bg-[#A6C8E2]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-0 h-80 w-80 rounded-full bg-[#F4BAA3]/30 blur-3xl" />
          <div className="pointer-events-none absolute left-1/2 top-20 h-36 w-36 rounded-full bg-[#D95757]/[0.06] blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#619DC6]/20 bg-[#FFFAFA] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6] shadow-sm">
                <Sparkles size={15} className="text-[#D95757]" />
                {hero.eyebrow}
              </div>

              <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-8xl">
                {hero.heading?.split(" ")[0] || "About"}
                <span className="block text-[#619DC6]">
                  {hero.heading?.split(" ").slice(1).join(" ") || "Me"}
                  <span className="text-[#D95757]">.</span>
                </span>
              </h1>

              <h2 className="mt-8 max-w-xl text-xl font-bold leading-relaxed sm:text-2xl">
                {hero.role}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#657786]">
                {hero.description}
              </p>

              <div className="mt-9">
                <SocialLinks github={hero.github} linkedin={hero.linkedin} />
              </div>

              {hero.stats?.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-7 border-t border-[#263746]/10 pt-7">
                  {hero.stats.map((stat, index) => (
                    <div
                      key={`${stat.label}-${index}`}
                      className="flex items-center gap-7"
                    >
                      {index > 0 && (
                        <div className="h-10 w-px bg-[#263746]/15" />
                      )}

                      <div>
                        <p className="text-2xl font-black">
                          {stat.value}
                          <span className="text-[#D95757]">+</span>
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#657786]">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* PROFILE CARD */}

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-md"
            >
              {/* SANTA DECORATION */}
              <div className="absolute -right-5 -top-12 z-20">
                <WinterSanta />
              </div>

              <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-[#A6C8E2]/60 via-[#F4BAA3]/30 to-[#D95757]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-[#FFFAFA] p-8 shadow-[0_25px_80px_-25px_rgba(38,55,70,0.25)] sm:p-10">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A6C8E2]/40" />
                <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#F4BAA3]/40" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F4F0E2] text-[#619DC6] shadow-inner">
                      <UserRound size={43} />
                    </div>

                    <span className="rounded-full border border-[#D95757]/15 bg-[#D95757]/10 px-4 py-2 text-xs font-black text-[#D95757]">
                      {hero.profileLabel}
                    </span>
                  </div>

                  <p className="mt-9 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6]">
                    Hello, I'm
                  </p>

                  <h3 className="mt-2 text-3xl font-black sm:text-4xl">
                    {hero.firstName} {hero.lastName}
                  </h3>

                  <p className="mt-3 max-w-xs leading-7 text-[#657786]">
                    {hero.profileTitle}
                  </p>

                  <div className="mt-8 space-y-4 rounded-2xl bg-[#F4F0E2] p-5">
                    {[
                      [GraduationCap, hero.field],
                      [Code2, hero.focus],
                      [Globe, hero.location],
                    ]
                      .filter((item) => item[1])
                      .map(([Icon, label], index) => (
                        <div
                          key={`${label}-${index}`}
                          className="flex items-center gap-3 text-sm font-bold"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFAFA] text-[#619DC6]">
                            <Icon size={18} />
                          </span>
                          {label}
                        </div>
                      ))}
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#657786]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D95757]" />
                    {hero.learning}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* EDUCATION */}

      {education && (
        <section className="bg-[#FFFAFA] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={education.eyebrow}
              title={education.heading}
              description={education.description}
            />

            <div className="grid gap-6 md:grid-cols-2">
              {(education.items || []).map((item, index) => {
                const Icon = getIcon(item.icon, GraduationCap);

                return (
                  <motion.div
                    key={`${item.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -8 }}
                    className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 bg-[#F4F0E2] p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-9"
                  >
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A6C8E2]/30 transition duration-500 group-hover:scale-150" />

                    <span className="absolute right-7 top-6 text-6xl font-black text-[#263746]/5">
                      {item.number}
                    </span>

                    <div className="relative">
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-[#FFFAFA] px-4 py-2 text-xs font-black tracking-widest text-[#619DC6]">
                          {item.date}
                        </span>

                        <span className="rounded-full border border-[#D95757]/15 bg-[#D95757]/10 px-4 py-2 text-xs font-black text-[#D95757]">
                          {item.status}
                        </span>
                      </div>

                      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFFAFA] text-[#619DC6] shadow-md transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={30} />
                      </div>

                      <h3 className="mt-6 text-2xl font-black">{item.title}</h3>

                      <p className="mt-2 font-bold text-[#619DC6]">
                        {item.place}
                      </p>

                      <p className="mt-4 leading-8 text-[#657786]">
                        {item.description}
                      </p>

                      <div className="mt-7 h-1 w-16 rounded-full bg-[#D95757] transition-all duration-500 group-hover:w-28" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* DEVELOPMENT JOURNEY */}

      {journey && (
        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={journey.eyebrow}
              title={journey.heading}
              description={journey.description}
            />

            <div className="grid gap-6 md:grid-cols-2">
              {(journey.items || []).map((item, index) => {
                const Icon = getIcon(item.icon, Code2);

                return (
                  <motion.div
                    key={`${item.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -7 }}
                    className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 bg-[#FFFAFA] p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                  >
                    <div
                      className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl transition duration-500 group-hover:scale-150"
                      style={{ backgroundColor: item.color || C.lightBlue }}
                    />

                    <div className="relative flex items-start gap-5">
                      <div
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                        style={{
                          backgroundColor: item.color || C.lightBlue,
                          color: C.dark,
                        }}
                      >
                        <Icon size={29} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-xl font-black">{item.title}</h3>

                          <span className="text-sm font-black text-[#D95757]/60">
                            {item.number}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-black text-[#619DC6]">
                          {item.technologies}
                        </p>

                        <p className="mt-4 leading-7 text-[#657786]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative mt-7 h-1 overflow-hidden rounded-full bg-[#F4F0E2]">
                      <div
                        className="h-full w-1/3 rounded-full transition-all duration-700 group-hover:w-full"
                        style={{ backgroundColor: item.color || C.blue }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TECHNICAL SKILLS */}

      {skills && (
        <section className="bg-[#FFFAFA] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={skills.eyebrow}
              title={skills.heading}
              description={skills.description}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              {(skills.groups || []).map((group, index) => {
                const Icon = getIcon(group.icon, Monitor);

                return (
                  <motion.div
                    key={`${group.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -7 }}
                    className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                    style={{
                      background: `linear-gradient(135deg, ${group.color || C.lightBlue}55, #FFFAFA 75%)`,
                    }}
                  >
                    <div
                      className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-40 blur-2xl transition duration-500 group-hover:scale-150"
                      style={{ backgroundColor: group.color || C.lightBlue }}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFAFA] shadow-md"
                            style={{ color: C.blue }}
                          >
                            <Icon size={26} />
                          </div>

                          <h3 className="text-lg font-black sm:text-xl">
                            {group.title}
                          </h3>
                        </div>

                        <span className="text-3xl font-black text-[#D95757]/30">
                          {group.number}
                        </span>
                      </div>

                      <div className="mt-8 flex flex-wrap gap-2.5">
                        {(group.skills || []).map((skill, skillIndex) => (
                          <span
                            key={`${skill}-${skillIndex}`}
                            className="rounded-xl border border-white bg-[#FFFAFA]/95 px-4 py-2.5 text-sm font-bold text-[#263746] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D95757]/40 hover:text-[#D95757]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 flex items-center gap-2 text-xs font-bold text-[#657786]">
                        <CheckCircle2 size={15} className="text-[#D95757]" />
                        Part of my technical learning journey
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* PROJECTS */}

      {projects && (
        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={projects.eyebrow}
              title={projects.heading}
              description={projects.description}
            />

            <div className="grid gap-7 md:grid-cols-2">
              {(projects.items || []).map((project, index) => {
                const Icon = getIcon(project.icon, BriefcaseBusiness);

                return (
                  <motion.div
                    key={`${project.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -9 }}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#263746]/10 bg-[#FFFAFA] shadow-sm transition duration-500 hover:shadow-2xl"
                  >
                    <div
                      className="relative h-3"
                      style={{
                        background: `linear-gradient(90deg, ${project.color || C.peach}, #A6C8E2, #D95757)`,
                      }}
                    />

                    <div className="absolute right-6 top-8 text-6xl font-black text-[#263746]/5">
                      {project.number}
                    </div>

                    <div className="flex flex-1 flex-col p-7 sm:p-9">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                        style={{
                          backgroundColor: project.color || C.peach,
                          color: C.dark,
                        }}
                      >
                        <Icon size={29} />
                      </div>

                      <p className="mt-7 text-xs font-black tracking-[0.18em] text-[#D95757]">
                        {project.category}
                      </p>

                      <h3 className="mt-3 text-2xl font-black">
                        {project.title}
                      </h3>

                      <p className="mt-4 flex-1 leading-8 text-[#657786]">
                        {project.description}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {(project.technologies || []).map(
                          (technology, technologyIndex) => (
                            <span
                              key={`${technology}-${technologyIndex}`}
                              className="rounded-lg bg-[#F4F0E2] px-3 py-2 text-xs font-bold text-[#263746]"
                            >
                              {technology}
                            </span>
                          ),
                        )}
                      </div>

                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#263746] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D95757]"
                        >
                          View Live Project
                          <ExternalLink size={16} />
                        </a>
                      ) : (
                        <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#F4F0E2] px-5 py-3 text-sm font-bold text-[#657786]">
                          Personal project
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {projects.note && (
              <p className="mt-7 text-sm leading-7 text-[#657786]">
                {projects.note}
              </p>
            )}
          </div>
        </section>
      )}

      {/* LANGUAGES & LEARNING */}

      {languages && (
        <section className="bg-[#FFFAFA] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={languages.eyebrow}
              title={languages.heading}
              description={languages.description}
            />

            <div className="grid gap-6 md:grid-cols-2">
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-3xl bg-[#F4F0E2] p-8"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A6C8E2]/30 blur-xl" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFAFA] text-[#619DC6] shadow-sm">
                    <Languages size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black">Languages</h3>

                  <div className="mt-7 space-y-5">
                    {(languages.languages || []).map((item, index) => (
                      <div
                        key={`${item.language}-${index}`}
                        className="flex items-center justify-between rounded-xl bg-[#FFFAFA] p-4"
                      >
                        <span className="font-bold">{item.language}</span>

                        <span className="rounded-full bg-[#E7F0F6] px-4 py-2 text-xs font-black text-[#619DC6]">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 bg-[#FFFAFA] p-8 shadow-sm"
              >
                <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-[#F4BAA3]/30 blur-2xl transition group-hover:scale-150" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4BAA3] text-[#263746] shadow-sm">
                    <BookOpen size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black">
                    {languages.learningTitle}
                  </h3>

                  <p className="mt-5 leading-8 text-[#657786]">
                    {languages.learningDescription}
                  </p>

                  <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#D95757]/15 bg-[#D95757]/10 px-4 py-2 text-xs font-bold text-[#D95757]">
                    <Zap size={14} />
                    {languages.learningLabel}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* INTERESTS */}

      {interests && (
        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={interests.eyebrow}
              title={interests.heading}
              description={interests.description}
            />

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {(interests.items || []).map((interest, index) => {
                const Icon = getIcon(interest.icon, Lightbulb);

                const backgrounds = [
                  "#F4BAA3",
                  "#A6C8E2",
                  "#E5D8F0",
                  "#F4D9B8",
                  "#DCEBEF",
                  "#D95757",
                ];

                const background = backgrounds[index % backgrounds.length];

                return (
                  <motion.div
                    key={`${interest.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -7, scale: 1.025 }}
                    className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl border border-[#263746]/10 bg-[#FFFAFA] p-5 shadow-sm transition duration-300 hover:shadow-xl sm:p-7"
                  >
                    <div
                      className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-40 blur-xl transition group-hover:scale-150"
                      style={{ backgroundColor: background }}
                    />

                    <div
                      className="relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm"
                      style={{ backgroundColor: background }}
                    >
                      <Icon size={25} />
                    </div>

                    <div className="relative mt-7 flex items-end justify-between gap-2">
                      <h3 className="text-sm font-black leading-6 sm:text-base">
                        {interest.title}
                      </h3>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-[#D95757] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CAREER GOALS */}

      {goals && (
        <section className="bg-[#FFFAFA] px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={goals.eyebrow}
              title={goals.heading}
              description={goals.description}
            />

            <div className="grid gap-6 md:grid-cols-3">
              {(goals.items || []).map((goal, index) => {
                const Icon = getIcon(goal.icon, Rocket);
                const colors = ["#F4BAA3", "#A6C8E2", "#E5D8F0"];
                const background = colors[index % colors.length];

                return (
                  <motion.div
                    key={`${goal.title}-${index}`}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -8 }}
                    className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                    style={{
                      background: `linear-gradient(145deg, ${background}55, #FFFAFA 80%)`,
                    }}
                  >
                    <span className="absolute right-6 top-4 text-6xl font-black text-[#D95757]/15">
                      {goal.number}
                    </span>

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFFAFA] text-[#619DC6] shadow-md transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={30} />
                    </div>

                    <h3 className="relative mt-7 text-xl font-black leading-snug">
                      {goal.title}
                    </h3>

                    <p className="relative mt-4 leading-7 text-[#657786]">
                      {goal.description}
                    </p>

                    <div className="relative mt-7 h-1 w-12 rounded-full bg-[#D95757] transition-all duration-500 group-hover:w-24" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}

      {contact && (
        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-[#263746] p-8 text-center shadow-2xl sm:p-16"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#619DC6]/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F4BAA3]/20 blur-3xl" />
            <div className="absolute right-1/3 top-0 h-40 w-40 rounded-full bg-[#D95757]/10 blur-3xl" />

            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4BAA3] text-[#263746] shadow-lg">
                <Mail size={30} />
              </div>

              <p className="mt-7 text-xs font-black uppercase tracking-[0.25em] text-[#A6C8E2]">
                {contact.eyebrow}
              </p>

              <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
                {contact.heading}
                <span className="text-[#D95757]">.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
                {contact.description}
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                {contact.github && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F4BAA3] px-6 py-3.5 font-bold text-[#263746] transition hover:-translate-y-1 hover:bg-[#FFFAFA]"
                  >
                    <GithubIcon size={18} />
                    GitHub
                  </a>
                )}

                {contact.linkedin && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:border-[#D95757] hover:bg-[#D95757]"
                  >
                    <LinkedinIcon size={18} />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* FOOTER */}

      {footer && (
        <footer className="border-t border-[#263746]/10 bg-[#FFFAFA] px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm font-medium text-[#657786]">
              © {new Date().getFullYear()} {footer.copyright}
            </p>

            <p className="text-sm font-bold text-[#619DC6]">
              {footer.credit}
              <span className="ml-1 text-[#D95757]">♥</span>
            </p>
          </div>
        </footer>
      )}
    </main>
  );
}
