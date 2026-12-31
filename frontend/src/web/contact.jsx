import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function GithubIcon({ size = 21 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.22-5.09 5.5.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 21 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.45 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.05 10.8h-2.94v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.32V9h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.54 1.96 3.54 4.5v5.22Z" />
    </svg>
  );
}

const DEFAULT_SECTIONS = {
  hero: {
    badge: "GET IN TOUCH",
    heading: "Let's Talk",
    description:
      "Have a project idea, collaboration opportunity, or just want to connect? I'd love to hear from you.",
  },

  intro: {
    heading: "Let's Build Something Meaningful.",
    description:
      "I'm interested in connecting with developers, learning from others, and exploring meaningful technology projects.",
  },

  contact_info: {
    email: "your-email@example.com",
    emailText: "Let's talk about your idea",
    github: "https://github.com/asadbarak117-droid",
    githubText: "Explore my projects",
    linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    linkedinText: "Connect professionally",
    location: "Kabul, Afghanistan",
  },

  opportunities: {
    heading: "Open to Opportunities",
    description:
      "Interested in collaboration, internships, learning opportunities, and creative development projects.",
    status: "Available for meaningful projects",
  },

  form: {
    badge: "PROJECT REQUEST",
    heading: "Tell Me About Your Idea",
    description:
      "Share a few details about your project or opportunity. I'll be happy to hear from you.",
    nameLabel: "Your Name",
    emailLabel: "Email Address",
    subjectLabel: "Subject",
    serviceLabel: "Request Type",
    budgetLabel: "Budget (Optional)",
    messageLabel: "Project Details",
    submitText: "Send Request",
    successMessage:
      "Your message has been sent successfully! Thank you for contacting me. I'll get back to you soon.",
    privacyText: "Your information will be used to respond to your request.",
    serviceOptions: [
      "Website Development",
      "Frontend Development",
      "Backend Development",
      "Full-Stack Project",
      "Collaboration",
      "Internship Opportunity",
      "Other",
    ],
    budgetOptions: [
      "Not decided",
      "Under $100",
      "$100 - $500",
      "$500 - $1000",
      "$1000+",
      "Unpaid Collaboration",
    ],
  },

  footer: {
    text: "Have a great idea?",
    highlight: "Let's make it happen.",
  },
};

function getSections(result) {
  const candidates = [
    result?.data?.sections,
    result?.sections,
    result?.data?.page?.sections,
    result?.page?.sections,
    result?.data?.data?.sections,
  ];

  return candidates.find(Array.isArray) || [];
}

function parseContent(content) {
  if (!content) return {};

  if (typeof content === "object" && !Array.isArray(content)) {
    return content;
  }

  if (typeof content === "string") {
    try {
      const parsed = JSON.parse(content);
      return typeof parsed === "object" && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  }

  return {};
}

function Contact() {
  const [sections, setSections] = useState(DEFAULT_SECTIONS);
  const [pageLoading, setPageLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadContactPage() {
      try {
        const response = await fetch("/api/public/pages/contact");

        if (!response.ok) {
          throw new Error("Could not load Contact page.");
        }

        const result = await response.json();
        const savedSections = getSections(result);

        const updatedSections = { ...DEFAULT_SECTIONS };

        savedSections.forEach((section) => {
          if (!section?.section_key) return;

          const key = section.section_key;

          if (!Object.prototype.hasOwnProperty.call(DEFAULT_SECTIONS, key)) {
            return;
          }

          if (section.is_visible === false) {
            updatedSections[key] = {
              ...DEFAULT_SECTIONS[key],
              _hidden: true,
            };
            return;
          }

          const content = parseContent(section.content);

          updatedSections[key] = {
            ...DEFAULT_SECTIONS[key],
            ...content,
            _hidden: false,
          };
        });

        if (active) {
          setSections(updatedSections);
        }
      } catch (err) {
        console.error("Contact page loading error:", err);
      } finally {
        if (active) setPageLoading(false);
      }
    }

    loadContactPage();

    return () => {
      active = false;
    };
  }, []);

  const hero = sections.hero;
  const intro = sections.intro;
  const contactInfo = sections.contact_info;
  const opportunities = sections.opportunities;
  const contactForm = sections.form;
  const footer = sections.footer;

  const emailAddress = contactInfo.email;

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSubmitted(false);
    setError("");

    const message = `
Request Type: ${formData.service}
Budget: ${formData.budget || "Not specified"}

Project Details:
${formData.message}
    `.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Failed to send your message.");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: contactInfo.emailText,
      link: `mailto:${emailAddress}`,
      external: false,
      hidden: !emailAddress,
    },
    {
      icon: GithubIcon,
      title: "GitHub",
      value: contactInfo.githubText,
      link: contactInfo.github,
      external: true,
      hidden: !contactInfo.github,
    },
    {
      icon: LinkedinIcon,
      title: "LinkedIn",
      value: contactInfo.linkedinText,
      link: contactInfo.linkedin,
      external: true,
      hidden: !contactInfo.linkedin,
    },
  ];

  const serviceOptions = Array.isArray(contactForm.serviceOptions)
    ? contactForm.serviceOptions
    : DEFAULT_SECTIONS.form.serviceOptions;

  const budgetOptions = Array.isArray(contactForm.budgetOptions)
    ? contactForm.budgetOptions
    : DEFAULT_SECTIONS.form.budgetOptions;

  const inputClass =
    "w-full rounded-xl border border-[#A6C8E2]/60 bg-white px-4 py-3.5 text-[#263C50] outline-none transition-all placeholder:text-[#8295A4] focus:border-[#619DC6] focus:ring-4 focus:ring-[#619DC6]/10 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass = "mb-2 block text-sm font-semibold text-[#354B5E]";

  if (pageLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F4F0E2]">
        <LoaderCircle className="animate-spin text-[#619DC6]" size={36} />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F4F0E2] px-5 pb-24 pt-32 text-[#24394C] sm:px-8">
      <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#F4BAA3]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-72 h-96 w-96 rounded-full bg-[#A6C8E2]/50 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[#F4BAA3]/20 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {!hero._hidden && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#619DC6]/30 bg-white/70 px-5 py-2 text-sm font-semibold text-[#619DC6] shadow-sm">
              <Sparkles size={16} />
              {hero.badge}
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-[#24394C] sm:text-7xl">
              {hero.heading}
              <span className="text-[#619DC6]">.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#71808D] sm:text-lg">
              {hero.description}
            </p>

            <div className="mx-auto mt-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#F4BAA3] to-[#619DC6]" />
          </motion.div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {!intro._hidden && (
              <div className="rounded-3xl border border-white bg-white/80 p-7 shadow-xl shadow-[#619DC6]/10 backdrop-blur-sm sm:p-9">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A6C8E2]/30 text-[#619DC6]">
                  <MessageCircle size={27} />
                </div>

                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#619DC6]">
                  Let's Connect
                </p>

                <h2 className="text-3xl font-bold leading-tight text-[#24394C]">
                  {intro.heading}
                </h2>

                <p className="mt-4 leading-7 text-[#71808D]">
                  {intro.description}
                </p>

                {!contactInfo._hidden && (
                  <div className="mt-9 space-y-2">
                    {contactItems
                      .filter((item) => !item.hidden)
                      .map((item) => {
                        const Icon = item.icon;

                        return (
                          <motion.a
                            key={item.title}
                            href={item.link}
                            target={item.external ? "_blank" : undefined}
                            rel={
                              item.external ? "noopener noreferrer" : undefined
                            }
                            whileHover={{ x: 5 }}
                            className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-[#F4F0E2]"
                          >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A6C8E2]/30 text-[#619DC6] transition-all group-hover:bg-[#619DC6] group-hover:text-white">
                              <Icon size={21} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <h3 className="font-bold text-[#354B5E]">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-sm text-[#84919C]">
                                {item.value}
                              </p>
                            </div>

                            <ArrowUpRight
                              size={19}
                              className="text-[#A6C8E2] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#619DC6]"
                            />
                          </motion.a>
                        );
                      })}
                  </div>
                )}

                {!contactInfo._hidden && contactInfo.location && (
                  <div className="mt-7 border-t border-[#A6C8E2]/40 pt-6">
                    <div className="flex items-center gap-3 text-[#536A7D]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4BAA3]/30 text-[#C57C61]">
                        <MapPin size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Location</p>
                        <p className="text-sm text-[#84919C]">
                          {contactInfo.location}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {!opportunities._hidden && (
              <div className="relative overflow-hidden rounded-3xl bg-[#24394C] p-8 text-white shadow-xl shadow-[#24394C]/15">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#619DC6]/30 blur-2xl" />
                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#F4BAA3]/20 blur-2xl" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F4BAA3]">
                    <BriefcaseBusiness size={25} />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    {opportunities.heading}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {opportunities.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4BAA3] px-4 py-2 text-xs font-bold text-[#24394C]">
                    <span className="h-2 w-2 rounded-full bg-[#619DC6]" />
                    {opportunities.status}
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {!contactForm._hidden && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-white bg-white/90 p-6 shadow-2xl shadow-[#619DC6]/10 backdrop-blur-sm sm:p-10"
            >
              <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-widest text-[#619DC6]">
                  {contactForm.badge}
                </p>

                <h2 className="mt-3 text-3xl font-bold text-[#24394C]">
                  {contactForm.heading}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#84919C]">
                  {contactForm.description}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      {contactForm.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      minLength={2}
                      maxLength={100}
                      disabled={submitting}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      {contactForm.emailLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      required
                      disabled={submitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClass}>
                    {contactForm.subjectLabel} *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your request about?"
                    required
                    minLength={3}
                    maxLength={150}
                    disabled={submitting}
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-service" className={labelClass}>
                      {contactForm.serviceLabel} *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className={`${inputClass} text-[#536A7D]`}
                    >
                      <option value="">Select a request</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className={labelClass}>
                      {contactForm.budgetLabel}
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      disabled={submitting}
                      className={`${inputClass} text-[#536A7D]`}
                    >
                      <option value="">Select your budget</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    {contactForm.messageLabel} *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, idea, or request..."
                    rows={6}
                    required
                    minLength={10}
                    maxLength={2500}
                    disabled={submitting}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 rounded-xl border border-[#619DC6]/30 bg-[#A6C8E2]/20 p-4 text-sm text-[#354B5E]"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#619DC6]"
                    />
                    <span>{contactForm.successMessage}</span>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <AlertCircle size={20} className="shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#619DC6] px-6 py-4 font-bold text-white shadow-lg shadow-[#619DC6]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#4C8BB7] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      Sending...
                      <LoaderCircle size={19} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      {contactForm.submitText}
                      <Send
                        size={19}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-6 text-[#9AA5AD]">
                  {contactForm.privacyText}
                </p>
              </form>
            </motion.div>
          )}
        </div>

        {!footer._hidden && (
          <div className="mt-16 text-center">
            <p className="text-sm text-[#84919C]">
              {footer.text}{" "}
              <span className="font-semibold text-[#619DC6]">
                {footer.highlight}
              </span>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Contact;
