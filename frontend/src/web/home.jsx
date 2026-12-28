import { useState } from "react";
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
} from "lucide-react";

// COLOR PALETTE
const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
  white: "#FFFFFF",
};

const skills = [
  {
    name: "HTML & CSS",
    category: "Frontend",
    icon: Code,
    description: "Building clean, accessible and responsive interfaces.",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: Braces,
    description: "Creating interactive and dynamic web experiences.",
  },
  {
    name: "React.js",
    category: "Frontend",
    icon: Layers,
    description: "Developing reusable components and modern web apps.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: Monitor,
    description: "Creating polished layouts with responsive styling.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: Server,
    description: "Building server-side applications with JavaScript.",
  },
  {
    name: "Express.js",
    category: "Backend",
    icon: Terminal,
    description: "Developing backend services and application routes.",
  },
  {
    name: "MongoDB",
    category: "Database",
    icon: Database,
    description: "Working with document-based database systems.",
  },
  {
    name: "MySQL",
    category: "Database",
    icon: Database,
    description: "Working with relational databases and SQL.",
  },
];

const projects = [
  {
    number: "01",
    title: "Beauty Online Shop",
    type: "E-commerce Web Application",
    description:
      "A beauty and fashion shopping application with product management and a modern shopping experience.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://beautyonlineshop.vercel.app/",
    linkText: "Explore Live Project",
    icon: ShoppingBag,
    accent: "#F4BAA3",
    background: "#F9E5DC",
    label: "E-COMMERCE",
  },
  {
    number: "02",
    title: "Developer Portfolio",
    type: "Personal Website",
    description:
      "A personal portfolio designed to present development skills, selected projects and professional information.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    link: null,
    linkText: "Personal Project",
    icon: Monitor,
    accent: "#619DC6",
    background: "#E2EFF7",
    label: "WEB DESIGN",
  },
];

const services = [
  {
    icon: Layout,
    title: "Frontend Development",
    description:
      "Responsive, clean and user-friendly interfaces using React and modern styling tools.",
    number: "01",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Server-side application development and backend functionality using Node.js and Express.",
    number: "02",
  },
  {
    icon: Database,
    title: "Database Integration",
    description:
      "Working with databases to support application data and storage requirements.",
    number: "03",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % projects.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + projects.length) % projects.length,
    );
  };

  const currentProject = projects[activeSlide];
  const ProjectIcon = currentProject.icon;

  return (
    <main
      className="min-h-screen overflow-hidden text-[#263746]"
      style={{ backgroundColor: C.cream }}
    >
      {/* HERO */}
      <section
        id="home"
        className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
      >
        <div
          className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: "#A6C8E2" + "55" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-40 h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: "#F4BAA3" + "55" }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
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
              Computer Science Student & Web Developer
            </div>

            <p className="mb-3 text-lg font-medium text-[#657786]">
              Hello, I'm
            </p>

            <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Neda
              <span
                className="block"
                style={{
                  color: C.blue,
                }}
              >
                Barakzai.
              </span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span
                className="rounded-lg px-3 py-2 text-sm font-bold"
                style={{ backgroundColor: C.peach }}
              >
                Full-Stack
              </span>
              <span
                className="rounded-lg px-3 py-2 text-sm font-bold"
                style={{ backgroundColor: C.lightBlue }}
              >
                Web Developer
              </span>
            </div>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#657786] sm:text-lg">
              I build modern, responsive and user-friendly web applications. I
              enjoy turning ideas into practical digital experiences through
              clean interfaces and reliable application development.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 rounded-xl px-7 py-4 font-bold text-[#263746] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                style={{ backgroundColor: C.peach }}
              >
                Explore My Work <ArrowUpRight size={19} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-xl border border-[#263746]/20 bg-white/70 px-7 py-4 font-bold transition hover:-translate-y-1 hover:border-[#619DC6]"
              >
                Contact Me <Mail size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="https://github.com/asadbarak117-droid"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#619DC6]"
              >
                <span className="font-bold text-sm">GH</span> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/neda-barakzai-3697353a0"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#619DC6]"
              >
                <span className="font-bold text-sm">in</span> LinkedIn
              </a>

              <a
                href="mailto:YOUR_EMAIL@example.com"
                className="flex items-center gap-2 text-sm font-bold text-[#657786] transition hover:text-[#619DC6]"
              >
                <Mail size={19} /> Email
              </a>
            </div>
          </motion.div>

          {/* PROFILE VISUAL */}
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
                    Developer Profile
                  </p>
                  <h2 className="mt-2 text-2xl font-black">
                    Building with purpose.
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
                    My development approach
                  </p>

                  <div className="mt-6 space-y-4">
                    {[
                      ["01", "Thoughtful UI design"],
                      ["02", "Responsive development"],
                      ["03", "Functional applications"],
                      ["04", "Continuous improvement"],
                    ].map(([number, label]) => (
                      <div
                        key={number}
                        className="flex items-center gap-4 rounded-xl border border-white/70 bg-white/75 p-4"
                      >
                        <span className="font-black" style={{ color: C.blue }}>
                          {number}
                        </span>
                        <span className="text-sm font-bold">{label}</span>
                        <CheckCircle2
                          className="ml-auto"
                          size={17}
                          style={{ color: C.blue }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: Monitor, label: "Frontend" },
                  { icon: Server, label: "Backend" },
                  { icon: Database, label: "Database" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#263746]/10 p-4 text-center transition hover:-translate-y-1 hover:bg-[#F4F0E2]"
                  >
                    <item.icon
                      className="mx-auto mb-2"
                      size={23}
                      style={{ color: C.blue }}
                    />
                    <span className="text-xs font-bold text-[#657786]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: C.peach }}
                />
                <div
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: C.lightBlue }}
                />
                <div
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: C.blue }}
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-8 top-20 hidden rounded-2xl bg-white p-4 shadow-xl sm:block"
            >
              <Palette size={25} style={{ color: C.blue }} />
              <p className="mt-2 text-xs font-bold">Creative UI</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-7 bottom-24 hidden rounded-2xl bg-white p-4 shadow-xl sm:block"
            >
              <Braces size={25} style={{ color: C.blue }} />
              <p className="mt-2 text-xs font-bold">Clean Code</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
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
              About Me
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Turning ideas into
              <span className="block" style={{ color: C.blue }}>
                digital experiences.
              </span>
            </h2>

            <div
              className="mt-7 h-1.5 w-24 rounded-full"
              style={{ backgroundColor: C.peach }}
            />
          </div>

          <div className="space-y-5 text-base leading-8 text-[#657786]">
            <p>
              I'm a Computer Science student and web developer interested in
              creating practical web applications that solve real problems.
            </p>
            <p>
              I work with frontend and backend technologies to build responsive
              interfaces and application functionality. I value clear
              communication, continuous learning and attention to detail.
            </p>
            <p>
              My goal is to create digital products that combine thoughtful
              design with useful functionality.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p
              className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
              style={{ color: C.blue }}
            >
              My Expertise
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Technical Skills<span style={{ color: C.blue }}>.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#657786]">
              Technologies I use to develop modern, functional and responsive
              web applications.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group rounded-2xl border border-[#263746]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-110"
                    style={{
                      backgroundColor: index % 2 === 0 ? C.cream : "#E7F0F6",
                      color: C.blue,
                    }}
                  >
                    <Icon size={27} />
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
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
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
                What I Can Help With
              </p>

              <h2 className="text-4xl font-black sm:text-5xl">
                Development Services
                <span style={{ color: C.blue }}>.</span>
              </h2>
            </div>

            <p className="max-w-md leading-7 text-[#657786]">
              From interactive interfaces to backend functionality, I focus on
              building practical web solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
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
                    <service.icon size={29} />
                  </div>

                  <span className="text-sm font-black text-[#AAB5BC]">
                    {service.number}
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
                  Development Focus <ArrowUpRight size={17} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT SLIDESHOW */}
      <section id="projects" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p
                className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
                style={{ color: C.blue }}
              >
                Selected Work
              </p>

              <h2 className="text-4xl font-black sm:text-5xl">
                Featured Projects<span style={{ color: C.blue }}>.</span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[#657786]">
                Explore selected projects that demonstrate my development skills
                and practical experience.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={previousSlide}
                aria-label="Previous project"
                className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#A6C8E2]"
              >
                <ArrowLeft size={21} />
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next project"
                className="rounded-xl border border-[#263746]/15 bg-white p-3 transition hover:bg-[#F4BAA3]"
              >
                <ArrowRight size={21} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-[#263746]/10 bg-white shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.number}
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -45 }}
                transition={{ duration: 0.35 }}
                className="grid lg:grid-cols-2"
              >
                {/* SLIDE VISUAL */}
                <div
                  className="relative flex min-h-[320px] items-center justify-center overflow-hidden p-8 sm:min-h-[430px] sm:p-12"
                  style={{ backgroundColor: currentProject.background }}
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
                        {currentProject.label}
                      </span>
                    </div>

                    <div className="rounded-b-2xl bg-white p-7 shadow-2xl sm:p-10">
                      <div className="mb-7 flex items-center justify-between">
                        <div
                          className="rounded-2xl p-4"
                          style={{
                            backgroundColor: currentProject.background,
                            color: C.blue,
                          }}
                        >
                          <ProjectIcon size={40} />
                        </div>

                        <Sparkles size={22} style={{ color: C.blue }} />
                      </div>

                      <p className="mb-3 text-xs font-black tracking-widest text-[#A0ADB7]">
                        PROJECT {currentProject.number}
                      </p>

                      <h3 className="text-3xl font-black">
                        {currentProject.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#657786]">
                        {currentProject.type}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {currentProject.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg px-3 py-2 text-xs font-bold"
                            style={{
                              backgroundColor: currentProject.background,
                              color: C.dark,
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SLIDE CONTENT */}
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                  <p
                    className="mb-5 text-xs font-black uppercase tracking-[0.25em]"
                    style={{ color: C.blue }}
                  >
                    Project {currentProject.number} / 0{projects.length}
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
                    {currentProject.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full px-4 py-2 text-xs font-bold"
                        style={{
                          backgroundColor: C.cream,
                          color: C.dark,
                        }}
                      >
                        {item}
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
                      {currentProject.linkText}
                      <ExternalLink size={18} />
                    </a>
                  ) : (
                    <span className="mt-9 inline-flex w-fit items-center gap-2 rounded-xl bg-[#F4F0E2] px-6 py-4 text-sm font-bold">
                      <CheckCircle2 size={18} style={{ color: C.blue }} />
                      Personal Project
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* SLIDE INDICATORS */}
          <div className="mt-7 flex items-center justify-center gap-3">
            {projects.map((project, index) => (
              <button
                key={project.number}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                className="h-2.5 rounded-full transition-all"
                style={{
                  width: activeSlide === index ? "42px" : "12px",
                  backgroundColor: activeSlide === index ? C.blue : "#C9D5DC",
                }}
              />
            ))}
          </div>

          <p className="mt-3 text-center text-xs font-semibold text-[#87949D]">
            {String(activeSlide + 1).padStart(2, "0")} —{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </div>
      </section>

      {/* DESIGN APPROACH */}
      <section className="border-y border-[#263746]/10 bg-white px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p
              className="mb-4 text-xs font-black uppercase tracking-[0.25em]"
              style={{ color: C.blue }}
            >
              My Approach
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Good design.
              <span className="block" style={{ color: C.blue }}>
                Thoughtful code.
              </span>
              Useful results.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-[#657786]">
              I believe a great web application should be visually clear, easy
              to use, responsive across devices and supported by reliable
              functionality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Palette, label: "Visual Design", bg: C.peach },
              { icon: Smartphone, label: "Responsive UI", bg: C.lightBlue },
              { icon: Code, label: "Clean Code", bg: C.lightBlue },
              { icon: Globe, label: "Web Solutions", bg: C.peach },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl p-7 transition hover:-translate-y-2 hover:shadow-lg"
                style={{ backgroundColor: item.bg }}
              >
                <item.icon size={30} />
                <h3 className="mt-8 text-sm font-black sm:text-base">
                  {item.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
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
              Have a Project in Mind?
            </p>

            <h2 className="text-4xl font-black leading-tight text-white sm:text-6xl">
              Let's Build Something
              <span className="mt-3 block" style={{ color: C.peach }}>
                Great Together.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl leading-8 text-white/70">
              I'm open to freelance projects, collaboration and opportunities to
              build useful digital products. Let's discuss your next idea.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-xl px-8 py-4 font-black text-[#263746] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              style={{ backgroundColor: C.peach }}
            >
              Start a Conversation <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#263746]/10 bg-white px-5 py-9 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a href="#home" className="text-xl font-black">
            NEDA<span style={{ color: C.blue }}>.DEV</span>
          </a>

          <p className="text-center text-xs font-medium text-[#87949D]">
            © {new Date().getFullYear()} Neda Barakzai. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a
              href="https://github.com/asadbarak117-droid"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:-translate-y-1"
              style={{ color: C.blue }}
            >
              <span className="font-bold text-sm">GH</span>
            </a>

            <a
              href="https://www.linkedin.com/in/neda-barakzai-3697353a0"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:-translate-y-1"
              style={{ color: C.blue }}
            >
              <span className="font-bold text-sm">in</span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
