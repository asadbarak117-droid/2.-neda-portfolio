import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  Layers,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { apiRequest } from "../lib/api";

/* =========================================
   RESPONSE HELPERS
========================================= */

function getResponseData(response) {
  const body = response?.data ?? response;
  return body?.data ?? body ?? {};
}

function parseContent(content) {
  if (!content) return {};

  if (typeof content === "object") {
    return content;
  }

  try {
    return JSON.parse(content);
  } catch {
    return {};
  }
}

/* =========================================
   PROJECT LINKS
========================================= */

function getProjectLinks(project) {
  const liveUrl =
    project.liveUrl ||
    project.live_url ||
    project.demoUrl ||
    project.demo_url ||
    project.link ||
    "";

  const githubUrl =
    project.repositoryUrl ||
    project.repository_url ||
    project.githubUrl ||
    project.github_url ||
    project.github ||
    "";

  return {
    liveUrl: typeof liveUrl === "string" ? liveUrl.trim() : "",
    githubUrl: typeof githubUrl === "string" ? githubUrl.trim() : "",
  };
}

/* =========================================
   GITHUB ICON
========================================= */

function GithubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.28-2.61 5.22-5.1 5.5.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

/* =========================================
   MAIN PROJECTS PAGE
========================================= */

export default function Projects() {
  const [page, setPage] = useState(null);
  const [projects, setProjects] = useState([]);

  const [websiteServices, setWebsiteServices] = useState([]);
  const [pricingLoading, setPricingLoading] = useState(true);
  const [pricingError, setPricingError] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =========================================
     FETCH PROJECTS AND WEBSITE PRICING
  ========================================= */

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        setLoading(true);
        setError("");

        const [pageResponse, projectsResponse] = await Promise.all([
          apiRequest("/public/pages/projects"),
          apiRequest("/public/projects"),
        ]);

        if (!active) return;

        const pageData = getResponseData(pageResponse);
        const projectsData = getResponseData(projectsResponse);

        const currentPage = pageData.page;

        if (!currentPage || !Array.isArray(currentPage.sections)) {
          throw new Error("Invalid Projects page response.");
        }

        const sections = currentPage.sections.map((section) => ({
          ...section,
          content: parseContent(section.content),
        }));

        const projectSection = sections.find(
          (section) =>
            section.section_key === "projects" ||
            section.section_key === "project_list",
        );

        const pageProjects = Array.isArray(projectSection?.content?.items)
          ? projectSection.content.items
          : [];

        const apiProjects = Array.isArray(projectsData.projects)
          ? projectsData.projects
          : [];

        setPage({
          ...currentPage,
          sections,
        });

        setProjects(apiProjects.length ? apiProjects : pageProjects);
      } catch (err) {
        console.error("Projects page error:", err);

        if (active) {
          setError(
            err?.message || "Unable to load projects. Please try again.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    async function loadWebsitePricing() {
      try {
        setPricingLoading(true);
        setPricingError("");

        const response = await apiRequest("/public/projects/pricing");

        if (!active) return;

        const data = getResponseData(response);
        const designs = Array.isArray(data.designs) ? data.designs : [];

        setWebsiteServices(designs);
      } catch (err) {
        console.error("Website pricing error:", err);

        if (active) {
          setPricingError(
            err?.message || "Unable to load website designs. Please try again.",
          );
        }
      } finally {
        if (active) {
          setPricingLoading(false);
        }
      }
    }

    loadProjects();
    loadWebsitePricing();

    return () => {
      active = false;
    };
  }, []);

  /* =========================================
     PAGE DATA
  ========================================= */

  const sections = page?.sections || [];

  const heroSection = sections.find(
    (section) => section.section_key === "hero",
  );

  const hero = heroSection?.content || {};

  /* =========================================
     LOADING
  ========================================= */

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <LoaderCircle className="w-9 h-9 animate-spin text-blue-500" />
        <p className="text-sm text-gray-500">Loading projects...</p>
      </div>
    );
  }

  /* =========================================
     ERROR
  ========================================= */

  if (error && !page) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-6">
        <AlertCircle className="w-10 h-10 text-red-500" />

        <h2 className="text-xl font-semibold text-gray-800">
          Could not load Projects
        </h2>

        <p className="text-sm text-gray-500 text-center">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-full bg-slate-900 px-6 py-3 text-white hover:bg-slate-700 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  /* =========================================
     MAIN PAGE
  ========================================= */

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#202938]">
      {/* HERO SECTION */}

      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-orange-100/60 blur-3xl" />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700 mb-7">
              <Sparkles size={15} />
              My Creative Work
            </div>

            <h1 className="max-w-4xl text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              {hero.heading || hero.title || page?.title || "My Projects"}
              <span className="text-blue-500">.</span>
            </h1>

            <p className="max-w-2xl mt-7 text-lg md:text-xl leading-8 text-gray-500">
              {hero.description ||
                hero.subtitle ||
                "A collection of projects where creativity meets technology."}
            </p>

            <div className="flex flex-wrap gap-3 mt-9">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#202938] px-7 py-3.5 text-white hover:bg-blue-600 transition"
              >
                Explore Projects
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-3.5 hover:border-blue-500 transition"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}

      <section id="projects" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <div className="flex items-center gap-2 text-blue-600 mb-3">
                <Layers size={18} />

                <span className="text-sm font-semibold uppercase tracking-widest">
                  Portfolio
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold">
                Featured Projects
              </h2>

              <p className="mt-4 text-gray-500">
                Some of the things I have designed and developed.
              </p>
            </div>

            <div className="text-sm text-gray-500">
              {projects.length} Projects
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-16 text-center">
              <FolderGit2 className="w-12 h-12 mx-auto text-gray-400 mb-5" />

              <h3 className="text-xl font-semibold">No Projects Yet</h3>

              <p className="mt-2 text-gray-500">
                Projects will appear here when they are published.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => {
                const technologies = Array.isArray(project.technologies)
                  ? project.technologies
                  : typeof project.technologies === "string"
                    ? project.technologies.split(",").map((item) => item.trim())
                    : [];

                const { liveUrl: liveLink, githubUrl: githubLink } =
                  getProjectLinks(project);

                return (
                  <motion.article
                    key={project.id || project.slug || index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group rounded-3xl border border-gray-200 bg-white hover:shadow-xl transition duration-300"
                  >
                    <div className="p-7 md:p-9">
                      {project.is_featured && (
                        <div className="mb-5">
                          <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                            Featured
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs uppercase tracking-widest font-semibold text-blue-600">
                          {project.category || "Development"}
                        </span>

                        <span className="text-xs text-gray-400">
                          Project {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-5 text-2xl md:text-3xl font-bold">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-gray-500 leading-7">
                        {project.summary ||
                          project.description ||
                          "Explore this project and its features."}
                      </p>

                      {technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-6">
                          {technologies.map((technology, techIndex) => (
                            <span
                              key={`${technology}-${techIndex}`}
                              className="rounded-full bg-[#F1F4F7] px-3 py-1.5 text-xs text-gray-600"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}

                      {(liveLink || githubLink) && (
                        <div className="flex flex-wrap items-center gap-5 mt-7 pt-6 border-t border-gray-100">
                          {liveLink && (
                            <a
                              href={liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[#202938] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
                            >
                              <ExternalLink size={16} />
                              Live Demo
                            </a>
                          )}

                          {githubLink && (
                            <a
                              href={githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-[#202938] hover:border-blue-500 hover:text-blue-600 transition"
                            >
                              <GithubIcon size={17} />
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* WEBSITE DESIGNS & PRICING */}

      <section id="website-services" className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex items-center gap-2 text-blue-600 mb-4">
              <Globe size={19} />

              <span className="text-sm font-bold uppercase tracking-[0.2em]">
                What I Create
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-[#202938]">
              Website Designs
              <span className="text-blue-500"> & Pricing.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-gray-500 text-lg leading-8">
              Creative, professional and responsive websites designed to help
              businesses grow, connect with customers and build their online
              presence.
            </p>
          </motion.div>

          {pricingLoading && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <LoaderCircle className="w-9 h-9 animate-spin text-blue-500" />

              <p className="text-sm text-gray-500">
                Loading website designs...
              </p>
            </div>
          )}

          {!pricingLoading && pricingError && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
              <AlertCircle className="w-10 h-10 mx-auto text-red-500 mb-4" />

              <h3 className="text-xl font-semibold text-red-700">
                Could not load website designs
              </h3>

              <p className="mt-3 text-sm text-red-600">{pricingError}</p>

              <button
                onClick={() => window.location.reload()}
                className="mt-6 rounded-full bg-[#202938] px-6 py-3 text-white hover:bg-blue-600 transition"
              >
                Try Again
              </button>
            </div>
          )}

          {!pricingLoading && !pricingError && websiteServices.length === 0 && (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-[#F8F8F6] p-16 text-center">
              <Globe className="w-12 h-12 mx-auto text-gray-400 mb-5" />

              <h3 className="text-xl font-semibold">No Website Designs Yet</h3>

              <p className="mt-2 text-gray-500">
                Website designs will appear here when they are published.
              </p>
            </div>
          )}

          {!pricingLoading && !pricingError && websiteServices.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {websiteServices.map((service, index) => (
                <motion.article
                  key={service.id || service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-3xl border border-gray-200 bg-[#F8F8F6] hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E9EFF5]">
                    {service.image || service.imageUrl || service.image_url ? (
                      <img
                        src={
                          service.image || service.imageUrl || service.image_url
                        }
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Globe className="w-16 h-16 text-blue-300" />
                      </div>
                    )}

                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-blue-700">
                      {service.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-bold text-[#202938]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-gray-500 leading-7 text-sm">
                      {service.description}
                    </p>

                    <div className="mt-5 space-y-2">
                      {(Array.isArray(service.features)
                        ? service.features
                        : []
                      ).map((feature, featureIndex) => (
                        <div
                          key={`${feature}-${featureIndex}`}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-blue-500 shrink-0"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 pt-6 border-t border-gray-200 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">
                          Starting from
                        </p>

                        <p className="mt-1 text-3xl font-bold text-blue-600">
                          {new Intl.NumberFormat("en-US", {
                            maximumFractionDigits: 2,
                          }).format(Number(service.price))}{" "}
                          {service.currency || "USD"}
                        </p>
                      </div>

                      <a
                        href="/contact"
                        className="rounded-full bg-[#202938] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
                      >
                        Get Started
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-3xl bg-[#202938] px-8 py-14 md:px-14 text-center text-white">
            <Sparkles className="w-9 h-9 mx-auto text-blue-300 mb-6" />

            <h3 className="text-3xl md:text-4xl font-bold">
              Need Something Unique?
            </h3>

            <p className="mt-4 max-w-xl mx-auto text-gray-300 leading-7">
              Every business is different. Let's discuss your requirements and
              build a website that matches your vision.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 rounded-full bg-white px-8 py-4 font-semibold text-[#202938] hover:bg-blue-100 transition"
            >
              Request a Custom Website
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-6 pb-24 pt-16 bg-[#F8F8F6]">
        <div className="max-w-6xl mx-auto rounded-[2rem] bg-[#202938] px-8 py-16 md:px-16 text-center text-white">
          <Sparkles className="w-8 h-8 mx-auto text-blue-300 mb-6" />

          <h2 className="text-3xl md:text-5xl font-bold">
            Have a project in mind?
          </h2>

          <p className="max-w-xl mx-auto mt-5 text-gray-300 leading-7">
            Let's work together and turn your ideas into something meaningful.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 rounded-full bg-white px-7 py-3.5 font-semibold text-[#202938] hover:bg-blue-100 transition"
          >
            Let's Talk
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
