import { motion } from "framer-motion";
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
  Star,
  Layers,
  Heart,
  Zap,
} from "lucide-react";

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
  white: "#FFFFFF",
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.22-5.09 5.5.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.45 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.05 10.8h-2.94v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.32V9h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.54 1.96 3.54 4.5v5.22Z" />
    </svg>
  );
}

const education = [
  {
    date: "CURRENT",
    title: "Computer Science",
    place: "University Education",
    description:
      "Currently studying Computer Science and developing knowledge in programming, databases, software development, and computer systems.",
    status: "4th Semester",
    icon: GraduationCap,
    number: "01",
  },
  {
    date: "PREVIOUS",
    title: "High School",
    place: "Secondary Education",
    description:
      "Completed secondary education and developed the academic foundation for further studies in technology.",
    status: "Completed",
    icon: BookOpen,
    number: "02",
  },
];

const journey = [
  {
    title: "Web Fundamentals",
    technologies: "HTML, CSS, JavaScript",
    description:
      "Started learning the fundamentals of web development and building interactive websites.",
    icon: Globe,
    color: "#F4BAA3",
    number: "01",
  },
  {
    title: "Frontend Development",
    technologies: "React, Tailwind CSS",
    description:
      "Learning component-based development and creating responsive user interfaces.",
    icon: Monitor,
    color: "#A6C8E2",
    number: "02",
  },
  {
    title: "Backend Development",
    technologies: "Node.js, Express.js",
    description:
      "Developing backend knowledge, server-side applications, and application logic.",
    icon: Server,
    color: "#D8C6EB",
    number: "03",
  },
  {
    title: "Database Development",
    technologies: "MongoDB, MySQL, SQL",
    description:
      "Learning how to design, organize, manage, and work with databases.",
    icon: Database,
    color: "#F4D9B8",
    number: "04",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    number: "01",
    color: "#F4BAA3",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    number: "02",
    color: "#A6C8E2",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: Database,
    number: "03",
    color: "#D8C6EB",
    skills: ["MongoDB", "MySQL", "SQL"],
  },
  {
    title: "Tools & Technologies",
    icon: Terminal,
    number: "04",
    color: "#F4D9B8",
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

const projects = [
  {
    title: "Beauty Online Shop",
    category: "FULL-STACK WEB PROJECT",
    description:
      "A beauty and fashion e-commerce project focused on product presentation, shopping experiences, and website management.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://beautyonlineshop.vercel.app/",
    number: "01",
    icon: BriefcaseBusiness,
    color: "#F4BAA3",
  },
  {
    title: "Developer Portfolio",
    category: "PERSONAL PORTFOLIO",
    description:
      "A personal portfolio project designed to present my technical skills, development journey, and projects.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    link: null,
    number: "02",
    icon: Layers,
    color: "#A6C8E2",
  },
];

const interests = [
  { title: "Artificial Intelligence", icon: BrainCircuit },
  { title: "Data Science", icon: Database },
  { title: "Software Engineering", icon: Code2 },
  { title: "Entrepreneurship", icon: Rocket },
  { title: "Creative Technology", icon: Lightbulb },
  { title: "Continuous Learning", icon: BookOpen },
];

const goals = [
  {
    icon: Code2,
    title: "Become a Full-Stack Developer",
    description:
      "Strengthen my frontend and backend skills and build complete, reliable web applications.",
    number: "01",
  },
  {
    icon: BrainCircuit,
    title: "Explore Data & AI",
    description:
      "Expand my knowledge in Data Science, Data Analytics, and Artificial Intelligence.",
    number: "02",
  },
  {
    icon: Rocket,
    title: "Build Meaningful Products",
    description:
      "Gain practical experience, collaborate with others, and eventually build innovative technology products.",
    number: "03",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div variants={reveal} className="mb-14 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#619DC6]/20 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6] shadow-sm">
        <Sparkles size={14} />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
        {title}
        <span className="text-[#619DC6]">.</span>
      </h2>
      <p className="mt-5 max-w-xl text-base leading-8 text-[#657786]">
        {description}
      </p>
      <div className="mt-7 flex items-center gap-2">
        <span className="h-1.5 w-12 rounded-full bg-[#F4BAA3]" />
        <span className="h-1.5 w-5 rounded-full bg-[#A6C8E2]" />
        <span className="h-1.5 w-2 rounded-full bg-[#619DC6]" />
      </div>
    </motion.div>
  );
}

function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="https://github.com/asadbarak117-droid"
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-2 rounded-xl bg-[#263746] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#263746]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#619DC6]"
      >
        <GithubIcon size={18} /> GitHub
        <ArrowUpRight
          size={16}
          className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>
      <a
        href="https://www.linkedin.com/in/neda-barakzai-3697353a0"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-[#263746]/15 bg-white px-6 py-3.5 font-bold text-[#263746] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#619DC6] hover:text-[#619DC6]"
      >
        <LinkedinIcon size={18} /> LinkedIn
      </a>
    </div>
  );
}

function About() {
  return (
    <main className="overflow-hidden bg-[#F4F0E2] text-[#263746]">
      {/* HERO */}
      <section className="relative px-5 pb-28 pt-36 sm:px-8 sm:pt-40 lg:px-12">
        <div className="pointer-events-none absolute -right-32 top-16 h-[450px] w-[450px] rounded-full bg-[#A6C8E2]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-0 h-80 w-80 rounded-full bg-[#F4BAA3]/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#619DC6]/20 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6]">
              <Sparkles size={15} /> Get to know me
            </div>

            <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-8xl">
              About
              <span className="block text-[#619DC6]">
                Me<span className="text-[#F4BAA3]">.</span>
              </span>
            </h1>

            <h2 className="mt-8 max-w-xl text-xl font-bold leading-relaxed sm:text-2xl">
              Computer Science Student
              <span className="text-[#619DC6]"> & </span>
              Aspiring Full-Stack Developer
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#657786]">
              Hello! I'm passionate about technology, programming, and building
              digital experiences. I enjoy learning new technologies, solving
              problems, and turning creative ideas into practical applications.
            </p>

            <div className="mt-9">
              <SocialLinks />
            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-[#263746]/10 pt-7">
              <div>
                <p className="text-2xl font-black">CS</p>
                <p className="mt-1 text-xs font-semibold text-[#657786]">
                  My Field
                </p>
              </div>
              <div className="h-10 w-px bg-[#263746]/15" />
              <div>
                <p className="text-2xl font-black">Web</p>
                <p className="mt-1 text-xs font-semibold text-[#657786]">
                  My Focus
                </p>
              </div>
              <div className="h-10 w-px bg-[#263746]/15" />
              <div>
                <p className="text-2xl font-black">∞</p>
                <p className="mt-1 text-xs font-semibold text-[#657786]">
                  Learning
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-[#A6C8E2]/60 via-[#F4BAA3]/30 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-8 shadow-[0_25px_80px_-25px_rgba(38,55,70,0.25)] sm:p-10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A6C8E2]/40" />
              <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#F4BAA3]/40" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F4F0E2] text-[#619DC6] shadow-inner">
                    <UserRound size={43} />
                  </div>
                  <span className="rounded-full bg-[#E7F0F6] px-4 py-2 text-xs font-black text-[#619DC6]">
                    DEVELOPER PROFILE
                  </span>
                </div>

                <p className="mt-9 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6]">
                  Hello, I'm
                </p>
                <h3 className="mt-2 text-3xl font-black sm:text-4xl">
                  Neda Barakzai
                </h3>
                <p className="mt-3 max-w-xs leading-7 text-[#657786]">
                  Computer Science Student & Aspiring Full-Stack Developer
                </p>

                <div className="mt-8 space-y-4 rounded-2xl bg-[#F4F0E2] p-5">
                  {[
                    [GraduationCap, "Computer Science"],
                    [Code2, "Web Development"],
                    [Globe, "Kabul, Afghanistan"],
                  ].map(([Icon, label]) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 text-sm font-bold"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#619DC6]">
                        <Icon size={18} />
                      </span>
                      {label}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#657786]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#619DC6]" />
                  Always learning. Always building.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="My Academic Background"
            title="Education"
            description="My academic journey and educational background."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {education.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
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
                      <span className="rounded-full bg-white px-4 py-2 text-xs font-black tracking-widest text-[#619DC6]">
                        {item.date}
                      </span>
                      <span className="rounded-full bg-[#F4BAA3]/50 px-4 py-2 text-xs font-black">
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#619DC6] shadow-md transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={30} />
                    </div>

                    <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
                    <p className="mt-2 font-bold text-[#619DC6]">
                      {item.place}
                    </p>
                    <p className="mt-4 leading-8 text-[#657786]">
                      {item.description}
                    </p>
                    <div className="mt-7 h-1 w-16 rounded-full bg-[#F4BAA3] transition-all duration-500 group-hover:w-28" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="My Learning Path"
            title="Development Journey"
            description="The technologies and development areas I have been exploring throughout my programming journey."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {journey.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 bg-white p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                >
                  <div
                    className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl transition duration-500 group-hover:scale-150"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="relative flex items-start gap-5">
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                      style={{ backgroundColor: item.color, color: C.dark }}
                    >
                      <Icon size={29} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-black">{item.title}</h3>
                        <span className="text-sm font-black text-[#263746]/20">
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
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What I Work With"
            title="Technical Skills"
            description="Technologies and tools I use or am currently learning as part of my development journey."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                  style={{
                    background: `linear-gradient(135deg, ${group.color}55, #FFFFFF 75%)`,
                  }}
                >
                  <div
                    className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-40 blur-2xl transition duration-500 group-hover:scale-150"
                    style={{ backgroundColor: group.color }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md"
                          style={{ color: C.blue }}
                        >
                          <Icon size={26} />
                        </div>
                        <h3 className="text-lg font-black sm:text-xl">
                          {group.title}
                        </h3>
                      </div>
                      <span className="text-3xl font-black text-[#263746]/10">
                        {group.number}
                      </span>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-white bg-white/90 px-4 py-2.5 text-sm font-bold text-[#263746] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#619DC6]/40 hover:text-[#619DC6]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-xs font-bold text-[#657786]">
                      <CheckCircle2 size={15} className="text-[#619DC6]" />
                      Part of my technical learning journey
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What I Have Built"
            title="Projects & Experience"
            description="Some of the projects that represent my practical learning and development experience."
          />

          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -9 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#263746]/10 bg-white shadow-sm transition duration-500 hover:shadow-2xl"
                >
                  <div
                    className="relative h-3"
                    style={{
                      background: `linear-gradient(90deg, ${project.color}, #A6C8E2)`,
                    }}
                  />
                  <div className="absolute right-6 top-8 text-6xl font-black text-[#263746]/5">
                    {project.number}
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-9">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                      style={{ backgroundColor: project.color, color: C.dark }}
                    >
                      <Icon size={29} />
                    </div>

                    <p className="mt-7 text-xs font-black tracking-[0.18em] text-[#619DC6]">
                      {project.category}
                    </p>
                    <h3 className="mt-3 text-2xl font-black">
                      {project.title}
                    </h3>
                    <p className="mt-4 flex-1 leading-8 text-[#657786]">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg bg-[#F4F0E2] px-3 py-2 text-xs font-bold text-[#263746]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#263746] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#619DC6]"
                      >
                        View Live Project <ExternalLink size={16} />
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

          <p className="mt-7 text-sm leading-7 text-[#657786]">
            These are personal learning and development projects, not claims of
            professional employment experience.
          </p>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Communication & Growth"
            title="Languages & Learning"
            description="Communication skills and my commitment to continuous learning."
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
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#619DC6] shadow-sm">
                  <Languages size={28} />
                </div>
                <h3 className="mt-6 text-2xl font-black">Languages</h3>
                <div className="mt-7 space-y-5">
                  {[
                    ["Pashto", "Native"],
                    ["English", "Improving"],
                  ].map(([language, level]) => (
                    <div
                      key={language}
                      className="flex items-center justify-between rounded-xl bg-white p-4"
                    >
                      <span className="font-bold">{language}</span>
                      <span className="rounded-full bg-[#E7F0F6] px-4 py-2 text-xs font-black text-[#619DC6]">
                        {level}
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
              className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 bg-white p-8 shadow-sm"
            >
              <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-[#F4BAA3]/30 blur-2xl transition group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4BAA3] text-[#263746] shadow-sm">
                  <BookOpen size={28} />
                </div>
                <h3 className="mt-6 text-2xl font-black">
                  Continuous Learning
                </h3>
                <p className="mt-5 leading-8 text-[#657786]">
                  I believe that continuous learning is essential in technology.
                  I regularly work on improving my programming knowledge,
                  exploring new tools, and strengthening my problem-solving
                  skills.
                </p>
                <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F4F0E2] px-4 py-2 text-xs font-bold text-[#619DC6]">
                  <Zap size={14} /> Always growing
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERESTS */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Beyond Coding"
            title="My Interests"
            description="Technology and ideas that inspire me to explore, create, and think differently."
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              const backgrounds = [
                "#F4BAA3",
                "#A6C8E2",
                "#E5D8F0",
                "#F4D9B8",
                "#DCEBEF",
                "#F4BAA3",
              ];
              return (
                <motion.div
                  key={interest.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -7, scale: 1.025 }}
                  className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl border border-[#263746]/10 bg-white p-5 shadow-sm transition duration-300 hover:shadow-xl sm:p-7"
                >
                  <div
                    className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-40 blur-xl transition group-hover:scale-150"
                    style={{ backgroundColor: backgrounds[index] }}
                  />
                  <div
                    className="relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm"
                    style={{ backgroundColor: backgrounds[index] }}
                  >
                    <Icon size={25} />
                  </div>
                  <div className="relative mt-7 flex items-end justify-between gap-2">
                    <h3 className="text-sm font-black leading-6 sm:text-base">
                      {interest.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#619DC6] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER GOALS */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Where I Am Going"
            title="Career Goals & Future Vision"
            description="My vision is to grow as a developer while exploring the future of technology."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {goals.map((goal, index) => {
              const Icon = goal.icon;
              const colors = ["#F4BAA3", "#A6C8E2", "#E5D8F0"];
              return (
                <motion.div
                  key={goal.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-3xl border border-[#263746]/10 p-7 shadow-sm transition duration-500 hover:shadow-xl sm:p-8"
                  style={{
                    background: `linear-gradient(145deg, ${colors[index]}55, #FFFFFF 80%)`,
                  }}
                >
                  <span className="absolute right-6 top-4 text-6xl font-black text-[#263746]/5">
                    {goal.number}
                  </span>
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#619DC6] shadow-md transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={30} />
                  </div>
                  <h3 className="relative mt-7 text-xl font-black leading-snug">
                    {goal.title}
                  </h3>
                  <p className="relative mt-4 leading-7 text-[#657786]">
                    {goal.description}
                  </p>
                  <div className="relative mt-7 h-1 w-12 rounded-full bg-[#619DC6] transition-all duration-500 group-hover:w-24" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-[#263746] p-8 text-center shadow-2xl sm:p-16"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#619DC6]/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F4BAA3]/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4BAA3] text-[#263746] shadow-lg">
              <Mail size={30} />
            </div>
            <p className="mt-7 text-xs font-black uppercase tracking-[0.25em] text-[#A6C8E2]">
              Let's Connect
            </p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
              Let's Create Something
              <span className="block text-[#F4BAA3]">Meaningful Together.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
              I'm open to learning opportunities, meaningful collaborations, and
              connecting with people who are passionate about technology.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/asadbarak117-droid"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F4BAA3] px-6 py-3.5 font-bold text-[#263746] transition hover:-translate-y-1 hover:bg-white"
              >
                <GithubIcon size={18} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/neda-barakzai-3697353a0"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#263746]/10 bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-medium text-[#657786]">
            © {new Date().getFullYear()} Neda Barakzai. All rights reserved.
          </p>
          <p className="text-sm font-bold text-[#619DC6]">
            Designed & Developed with passion.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default About;
