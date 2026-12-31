import { useCallback, useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Globe,
  BriefcaseBusiness,
  MessageSquare,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Settings2,
  Link,
  Inbox,
  Trash2,
  Archive,
  Check,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";

import { apiRequest } from "../lib/api";

// --------------------------------------------------
// DEFAULT CONTACT PAGE CONTENT
// --------------------------------------------------

const DEFAULT_SECTIONS = [
  {
    sectionKey: "hero",
    title: "Contact Hero",
    content: {
      badge: "GET IN TOUCH",
      heading: "Let's Talk",
      description:
        "Have a project idea, collaboration opportunity, or just want to connect? I'd love to hear from you.",
    },
  },
  {
    sectionKey: "intro",
    title: "Let's Connect",
    content: {
      heading: "Let's Build Something Meaningful.",
      description:
        "I'm interested in connecting with developers, learning from others, and exploring meaningful technology projects.",
    },
  },
  {
    sectionKey: "contact_info",
    title: "Contact Information",
    content: {
      email: "your-email@example.com",
      emailText: "Let's talk about your idea",
      github: "https://github.com/asadbarak117-droid",
      githubText: "Explore my projects",
      linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
      linkedinText: "Connect professionally",
      location: "Kabul, Afghanistan",
    },
  },
  {
    sectionKey: "opportunities",
    title: "Open to Opportunities",
    content: {
      heading: "Open to Opportunities",
      description:
        "Interested in collaboration, internships, learning opportunities, and creative development projects.",
      status: "Available for meaningful projects",
    },
  },
  {
    sectionKey: "form",
    title: "Contact Form",
    content: {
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
  },
  {
    sectionKey: "footer",
    title: "Contact Footer",
    content: {
      text: "Have a great idea?",
      highlight: "Let's make it happen.",
    },
  },
];

// --------------------------------------------------
// ICONS
// --------------------------------------------------

const SECTION_ICONS = {
  hero: Mail,
  intro: MessageSquare,
  contact_info: Link,
  opportunities: BriefcaseBusiness,
  form: Settings2,
  footer: Globe,
};

const FIELD_LABELS = {
  badge: "Badge Text",
  heading: "Heading",
  description: "Description",
  email: "Email Address",
  emailText: "Email Description",
  github: "GitHub URL",
  githubText: "GitHub Description",
  linkedin: "LinkedIn URL",
  linkedinText: "LinkedIn Description",
  location: "Location",
  status: "Availability Status",
  nameLabel: "Name Field Label",
  emailLabel: "Email Field Label",
  subjectLabel: "Subject Field Label",
  serviceLabel: "Request Type Label",
  budgetLabel: "Budget Field Label",
  messageLabel: "Message Field Label",
  submitText: "Submit Button Text",
  successMessage: "Success Message",
  privacyText: "Privacy Text",
  serviceOptions: "Request Type Options",
  budgetOptions: "Budget Options",
  text: "Footer Text",
  highlight: "Footer Highlight",
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const clone = (value) => JSON.parse(JSON.stringify(value));

function getData(result, type = "") {
  if (Array.isArray(result)) return result;

  if (type === "pages") {
    return result?.data?.pages || result?.pages || [];
  }

  if (type === "sections") {
    return (
      result?.data?.pageSections ||
      result?.data?.sections ||
      result?.pageSections ||
      result?.sections ||
      []
    );
  }

  if (type === "messages") {
    return result?.data?.messages || result?.messages || [];
  }

  return [];
}

function getObject(result) {
  return (
    result?.data?.page ||
    result?.data?.section ||
    result?.data?.data ||
    result?.data ||
    result
  );
}

function parseContent(value, fallback = {}) {
  if (!value) return clone(fallback);

  if (typeof value === "object" && !Array.isArray(value)) {
    return {
      ...clone(fallback),
      ...value,
    };
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return {
          ...clone(fallback),
          ...parsed,
        };
      }
    } catch {
      return clone(fallback);
    }
  }

  return clone(fallback);
}

function formatLabel(key) {
  return (
    FIELD_LABELS[key] ||
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/_/g, " ")
      .replace(/^./, (character) => character.toUpperCase())
  );
}

function isLongText(key, value) {
  return (
    typeof value === "string" &&
    (value.length > 100 ||
      ["description", "successMessage", "privacyText"].includes(key))
  );
}

function getMessageStatus(message) {
  return message.status || "unread";
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleString();
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

function ContactManagement() {
  // Page state
  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);

  // General state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Content editor state
  const [expanded, setExpanded] = useState("hero");

  // Tabs
  const [activeTab, setActiveTab] = useState("content");

  // Messages state
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [messageAction, setMessageAction] = useState("");

  // ------------------------------------------------
  // FIND CONTACT PAGE
  // ------------------------------------------------

  async function findContactPage() {
    const response = await apiRequest("/admin/pages");

    const pages = getData(response, "pages");

    return pages.find((item) => String(item.slug).toLowerCase() === "contact");
  }

  // ------------------------------------------------
  // LOAD CONTACT PAGE AND SECTIONS
  // ------------------------------------------------

  const loadContactPage = useCallback(async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      let contactPage = await findContactPage();

      // Create only if Contact page does not exist.
      if (!contactPage) {
        try {
          const createdResponse = await apiRequest("/admin/pages", {
            method: "POST",
            body: JSON.stringify({
              slug: "contact",
              title: "Contact",
              metaTitle: "Contact | NEDA.DEV",
              metaDescription: "Get in touch and contact me.",
              isPublished: true,
            }),
          });

          contactPage = getObject(createdResponse);
        } catch (createError) {
          // Check again in case the page already exists.
          contactPage = await findContactPage();

          if (!contactPage) {
            throw createError;
          }
        }
      }

      if (!contactPage?.id) {
        throw new Error("Contact page could not be found.");
      }

      setPage(contactPage);

      // Load sections.
      const sectionsResponse = await apiRequest("/admin/page-sections");

      const allSections = getData(sectionsResponse, "sections");

      let contactSections = allSections.filter(
        (section) =>
          String(section.page_id ?? section.pageId) === String(contactPage.id),
      );

      // Create missing sections only.
      for (let index = 0; index < DEFAULT_SECTIONS.length; index++) {
        const defaultSection = DEFAULT_SECTIONS[index];

        const exists = contactSections.some(
          (section) =>
            (section.section_key || section.sectionKey) ===
            defaultSection.sectionKey,
        );

        if (!exists) {
          await apiRequest("/admin/page-sections", {
            method: "POST",
            body: JSON.stringify({
              pageId: contactPage.id,
              sectionKey: defaultSection.sectionKey,
              title: defaultSection.title,
              content: defaultSection.content,
              designSettings: {},
              isVisible: true,
              sortOrder: index,
            }),
          });
        }
      }

      // Reload after creating missing sections.
      const refreshedResponse = await apiRequest("/admin/page-sections");

      const refreshedSections = getData(refreshedResponse, "sections").filter(
        (section) =>
          String(section.page_id ?? section.pageId) === String(contactPage.id),
      );

      const normalized = DEFAULT_SECTIONS.map((defaultSection, index) => {
        const existing = refreshedSections.find(
          (section) =>
            (section.section_key || section.sectionKey) ===
            defaultSection.sectionKey,
        );

        return {
          id: existing?.id || null,
          pageId: contactPage.id,
          sectionKey: defaultSection.sectionKey,
          title: existing?.title || defaultSection.title,
          content: parseContent(existing?.content, defaultSection.content),
          isVisible: existing?.is_visible ?? existing?.isVisible ?? true,
          sortOrder: existing?.sort_order ?? existing?.sortOrder ?? index,
        };
      });

      setSections(normalized);
    } catch (err) {
      setError(err.message || "Failed to load Contact Management.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ------------------------------------------------
  // LOAD CONTACT MESSAGES
  // ------------------------------------------------

  const loadMessages = useCallback(async () => {
    setMessagesLoading(true);
    setMessagesError("");

    try {
      const response = await apiRequest("/admin/contact");

      const list = getData(response, "messages");

      setMessages(list);
    } catch (err) {
      setMessagesError(err.message || "Could not load contact messages.");
    } finally {
      setMessagesLoading(false);
    }
  }, []);

  // ------------------------------------------------
  // INITIAL LOAD
  // ------------------------------------------------

  useEffect(() => {
    loadContactPage();
  }, [loadContactPage]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  // ------------------------------------------------
  // UPDATE SECTION
  // ------------------------------------------------

  function updateSection(sectionKey, field, value) {
    setSections((previous) =>
      previous.map((section) =>
        section.sectionKey === sectionKey
          ? {
              ...section,
              [field]: value,
            }
          : section,
      ),
    );

    setSuccess("");
    setError("");
  }

  function updateContent(sectionKey, field, value) {
    setSections((previous) =>
      previous.map((section) =>
        section.sectionKey === sectionKey
          ? {
              ...section,
              content: {
                ...section.content,
                [field]: value,
              },
            }
          : section,
      ),
    );

    setSuccess("");
    setError("");
  }

  // ------------------------------------------------
  // SAVE SECTION
  // ------------------------------------------------

  async function saveSection(section) {
    if (!section.id) {
      setError(
        "This section does not have a database ID. Refresh the page and try again.",
      );
      return;
    }

    setSaving(section.sectionKey);
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/admin/page-sections/${section.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: section.title,
          content: section.content,
          isVisible: section.isVisible,
          sortOrder: section.sortOrder,
        }),
      });

      setSuccess(`${section.title} saved successfully.`);
    } catch (err) {
      setError(err.message || `Could not save ${section.title}.`);
    } finally {
      setSaving("");
    }
  }

  // ------------------------------------------------
  // TOGGLE VISIBILITY
  // ------------------------------------------------

  async function toggleVisibility(section) {
    if (!section.id) {
      setError("Section ID is missing. Refresh the page.");
      return;
    }

    const oldValue = section.isVisible;
    const newValue = !oldValue;

    updateSection(section.sectionKey, "isVisible", newValue);

    setSaving(section.sectionKey);
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/admin/page-sections/${section.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          isVisible: newValue,
        }),
      });

      setSuccess(`${section.title} visibility updated.`);
    } catch (err) {
      updateSection(section.sectionKey, "isVisible", oldValue);

      setError(err.message || "Visibility update failed.");
    } finally {
      setSaving("");
    }
  }

  // ------------------------------------------------
  // REORDER SECTIONS
  // ------------------------------------------------

  async function moveSection(index, direction) {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= sections.length) {
      return;
    }

    const updated = [...sections];

    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];

    const reordered = updated.map((section, position) => ({
      ...section,
      sortOrder: position,
    }));

    setSections(reordered);
    setError("");
    setSuccess("");

    try {
      await Promise.all(
        reordered
          .filter((section) => section.id)
          .map((section) =>
            apiRequest(`/admin/page-sections/${section.id}`, {
              method: "PATCH",
              body: JSON.stringify({
                sortOrder: section.sortOrder,
              }),
            }),
          ),
      );

      setSuccess("Section order updated.");
    } catch (err) {
      setError(err.message || "Could not update section order.");

      loadContactPage();
    }
  }

  // ------------------------------------------------
  // MARK MESSAGE AS READ
  // ------------------------------------------------

  async function markMessageAsRead(message) {
    if (!message?.id) return;

    if (getMessageStatus(message) !== "unread") {
      return;
    }

    setMessageAction(String(message.id));
    setMessagesError("");

    try {
      const response = await apiRequest(`/admin/contact/${message.id}/read`, {
        method: "PATCH",
      });

      const updatedMessage = response?.data?.message || response?.data || {};

      setMessages((previous) =>
        previous.map((item) =>
          String(item.id) === String(message.id)
            ? {
                ...item,
                ...updatedMessage,
                status: "read",
              }
            : item,
        ),
      );

      setSelectedMessage((previous) =>
        previous && String(previous.id) === String(message.id)
          ? {
              ...previous,
              ...updatedMessage,
              status: "read",
            }
          : previous,
      );
    } catch (err) {
      setMessagesError(err.message || "Could not mark message as read.");
    } finally {
      setMessageAction("");
    }
  }

  // ------------------------------------------------
  // ARCHIVE MESSAGE
  // ------------------------------------------------

  async function archiveMessage(message) {
    if (!message?.id) return;

    setMessageAction(String(message.id));
    setMessagesError("");

    try {
      await apiRequest(`/admin/contact/${message.id}/archive`, {
        method: "PATCH",
      });

      setMessages((previous) =>
        previous.map((item) =>
          String(item.id) === String(message.id)
            ? {
                ...item,
                status: "archived",
              }
            : item,
        ),
      );

      setSelectedMessage(null);
    } catch (err) {
      setMessagesError(err.message || "Could not archive message.");
    } finally {
      setMessageAction("");
    }
  }

  // ------------------------------------------------
  // DELETE MESSAGE
  // ------------------------------------------------

  async function deleteMessage(message) {
    if (!message?.id) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this message?",
    );

    if (!confirmed) return;

    setMessageAction(String(message.id));
    setMessagesError("");

    try {
      await apiRequest(`/admin/contact/${message.id}`, {
        method: "DELETE",
      });

      setMessages((previous) =>
        previous.filter((item) => String(item.id) !== String(message.id)),
      );

      setSelectedMessage(null);
    } catch (err) {
      setMessagesError(err.message || "Could not delete message.");
    } finally {
      setMessageAction("");
    }
  }

  // ------------------------------------------------
  // FIELD RENDERER
  // ------------------------------------------------

  const inputClass =
    "w-full rounded-xl border border-[#A6C8E2]/60 bg-white px-4 py-3 text-sm text-[#263746] outline-none transition focus:border-[#619DC6] focus:ring-4 focus:ring-[#619DC6]/10";

  const labelClass = "mb-2 block text-sm font-bold text-[#354B5E]";

  function renderField(section, key, value) {
    const label = formatLabel(key);

    if (typeof value === "boolean") {
      return (
        <label
          key={key}
          className="flex items-center justify-between rounded-xl border border-[#A6C8E2]/40 bg-white p-4"
        >
          <span className="text-sm font-semibold text-[#354B5E]">{label}</span>

          <input
            type="checkbox"
            checked={value}
            onChange={(event) =>
              updateContent(section.sectionKey, key, event.target.checked)
            }
            className="h-5 w-5 accent-[#619DC6]"
          />
        </label>
      );
    }

    if (Array.isArray(value)) {
      return (
        <div key={key}>
          <label className={labelClass}>{label}</label>

          <textarea
            className={`${inputClass} min-h-32 resize-y`}
            value={value.join("\n")}
            onChange={(event) =>
              updateContent(
                section.sectionKey,
                key,
                event.target.value
                  .split("\n")
                  .map((item) => item.trim())
                  .filter(Boolean),
              )
            }
            placeholder="Enter one option per line"
          />

          <p className="mt-1 text-xs text-[#84919C]">
            Enter each option on a separate line.
          </p>
        </div>
      );
    }

    if (isLongText(key, value)) {
      return (
        <div key={key}>
          <label className={labelClass}>{label}</label>

          <textarea
            className={`${inputClass} min-h-28 resize-y`}
            value={value ?? ""}
            onChange={(event) =>
              updateContent(section.sectionKey, key, event.target.value)
            }
            placeholder={`Enter ${label.toLowerCase()}`}
          />
        </div>
      );
    }

    return (
      <div key={key}>
        <label className={labelClass}>{label}</label>

        <input
          type={
            key.toLowerCase().includes("email")
              ? "email"
              : key.toLowerCase().includes("url") ||
                  ["github", "linkedin"].includes(key)
                ? "url"
                : "text"
          }
          className={inputClass}
          value={value ?? ""}
          onChange={(event) =>
            updateContent(section.sectionKey, key, event.target.value)
          }
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      </div>
    );
  }

  // ------------------------------------------------
  // LOADING SCREEN
  // ------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <LoaderCircle
            size={35}
            className="mx-auto animate-spin text-[#619DC6]"
          />

          <p className="mt-4 text-sm font-semibold text-[#657786]">
            Loading Contact Management...
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------
  // COUNTS
  // ------------------------------------------------

  const unreadCount = messages.filter(
    (message) => getMessageStatus(message) === "unread",
  ).length;

  const readCount = messages.filter(
    (message) => getMessageStatus(message) === "read",
  ).length;

  const archivedCount = messages.filter(
    (message) => getMessageStatus(message) === "archived",
  ).length;

  // ------------------------------------------------
  // MAIN UI
  // ------------------------------------------------

  return (
    <div className="min-h-screen bg-[#F4F0E2] p-5 text-[#263746] sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#619DC6]">
              <Mail size={17} />
              Website Management
            </div>

            <h1 className="text-3xl font-black sm:text-4xl">
              Contact Management
            </h1>

            <p className="mt-2 text-sm text-[#657786]">
              Manage your Contact page and messages from website visitors.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (activeTab === "content") {
                loadContactPage();
              } else {
                loadMessages();
              }
            }}
            className="flex items-center gap-2 rounded-xl border border-[#A6C8E2] bg-white px-4 py-3 text-sm font-bold text-[#354B5E] transition hover:bg-[#A6C8E2]/20"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* TABS */}

        <div className="mb-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("content")}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              activeTab === "content"
                ? "bg-[#263746] text-white shadow-lg"
                : "border border-[#A6C8E2] bg-white text-[#354B5E] hover:bg-[#A6C8E2]/20"
            }`}
          >
            <Settings2 size={17} />
            Page Content
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("inbox");
              loadMessages();
            }}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              activeTab === "inbox"
                ? "bg-[#263746] text-white shadow-lg"
                : "border border-[#A6C8E2] bg-white text-[#354B5E] hover:bg-[#A6C8E2]/20"
            }`}
          >
            <Inbox size={17} />
            Messages
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#F4BAA3] px-2 py-0.5 text-xs font-black text-[#263746]">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* GENERAL STATUS */}

        {error && activeTab === "content" && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && activeTab === "content" && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#619DC6]/30 bg-[#A6C8E2]/20 p-4 text-sm font-semibold text-[#354B5E]">
            <CheckCircle2
              size={19}
              className="mt-0.5 shrink-0 text-[#619DC6]"
            />
            <span>{success}</span>
          </div>
        )}

        {/* ==========================================
            PAGE CONTENT TAB
        ========================================== */}

        {activeTab === "content" && (
          <>
            {/* PAGE INFORMATION */}

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A6C8E2]/30 text-[#619DC6]">
                    <Mail size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">PAGE</p>
                    <p className="font-black">{page?.title || "Contact"}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4BAA3]/30 text-[#C57C61]">
                    <Settings2 size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">
                      TOTAL SECTIONS
                    </p>
                    <p className="font-black">{sections.length}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A6C8E2]/30 text-[#619DC6]">
                    <Eye size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">
                      VISIBLE SECTIONS
                    </p>
                    <p className="font-black">
                      {sections.filter((section) => section.isVisible).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION EDITORS */}

            <div className="space-y-5">
              {sections.map((section, index) => {
                const Icon = SECTION_ICONS[section.sectionKey] || Settings2;

                const isExpanded = expanded === section.sectionKey;

                return (
                  <div
                    key={section.sectionKey}
                    className="overflow-hidden rounded-2xl border border-white bg-white shadow-sm"
                  >
                    {/* SECTION HEADER */}

                    <div className="flex flex-wrap items-center gap-3 p-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A6C8E2]/25 text-[#619DC6]">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h2 className="font-black text-[#263746]">
                          {section.title}
                        </h2>

                        <p className="mt-1 text-xs text-[#84919C]">
                          {section.sectionKey}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          title="Move up"
                          disabled={index === 0}
                          onClick={() => moveSection(index, -1)}
                          className="rounded-lg border border-[#A6C8E2]/50 p-2 text-[#657786] transition hover:bg-[#F4F0E2] disabled:opacity-30"
                        >
                          <ChevronUp size={17} />
                        </button>

                        <button
                          type="button"
                          title="Move down"
                          disabled={index === sections.length - 1}
                          onClick={() => moveSection(index, 1)}
                          className="rounded-lg border border-[#A6C8E2]/50 p-2 text-[#657786] transition hover:bg-[#F4F0E2] disabled:opacity-30"
                        >
                          <ChevronDown size={17} />
                        </button>

                        <button
                          type="button"
                          title={
                            section.isVisible ? "Hide section" : "Show section"
                          }
                          onClick={() => toggleVisibility(section)}
                          className={`rounded-lg border p-2 transition ${
                            section.isVisible
                              ? "border-[#619DC6]/30 bg-[#A6C8E2]/20 text-[#619DC6]"
                              : "border-gray-200 bg-gray-100 text-gray-400"
                          }`}
                        >
                          {section.isVisible ? (
                            <Eye size={17} />
                          ) : (
                            <EyeOff size={17} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setExpanded(isExpanded ? "" : section.sectionKey)
                          }
                          className="rounded-lg bg-[#263746] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#619DC6]"
                        >
                          {isExpanded ? "Close" : "Edit"}
                        </button>
                      </div>
                    </div>

                    {/* SECTION EDITOR */}

                    {isExpanded && (
                      <div className="border-t border-[#A6C8E2]/30 bg-[#F8F7F1] p-5 sm:p-7">
                        <div className="mb-6">
                          <label className={labelClass}>Section Title</label>

                          <input
                            type="text"
                            className={inputClass}
                            value={section.title}
                            onChange={(event) =>
                              updateSection(
                                section.sectionKey,
                                "title",
                                event.target.value,
                              )
                            }
                          />
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                          {Object.entries(section.content).map(([key, value]) =>
                            renderField(section, key, value),
                          )}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#A6C8E2]/30 pt-5">
                          <p className="text-xs text-[#84919C]">
                            Changes are saved to your database.
                          </p>

                          <button
                            type="button"
                            disabled={saving === section.sectionKey}
                            onClick={() => saveSection(section)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#619DC6] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#619DC6]/20 transition hover:bg-[#4C8BB7] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {saving === section.sectionKey ? (
                              <>
                                <LoaderCircle
                                  size={17}
                                  className="animate-spin"
                                />
                                Saving...
                              </>
                            ) : (
                              <>
                                <Save size={17} />
                                Save Changes
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ==========================================
            MESSAGES INBOX TAB
        ========================================== */}

        {activeTab === "inbox" && (
          <div className="space-y-6">
            {/* INBOX HEADER */}

            <div className="rounded-2xl border border-white bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Inbox size={23} className="text-[#619DC6]" />
                    <h2 className="text-2xl font-black">Contact Inbox</h2>
                  </div>

                  <p className="mt-2 text-sm text-[#657786]">
                    Messages submitted through your website contact form.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadMessages}
                  disabled={messagesLoading}
                  className="flex items-center gap-2 rounded-xl border border-[#A6C8E2] bg-white px-4 py-3 text-sm font-bold text-[#354B5E] transition hover:bg-[#A6C8E2]/20 disabled:opacity-50"
                >
                  <RefreshCw
                    size={17}
                    className={messagesLoading ? "animate-spin" : ""}
                  />
                  Refresh Messages
                </button>
              </div>
            </div>

            {/* MESSAGE COUNTS */}

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white bg-white p-5">
                <p className="text-xs font-bold text-[#84919C]">UNREAD</p>
                <p className="mt-2 text-3xl font-black text-[#C57C61]">
                  {unreadCount}
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5">
                <p className="text-xs font-bold text-[#84919C]">READ</p>
                <p className="mt-2 text-3xl font-black text-[#619DC6]">
                  {readCount}
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-5">
                <p className="text-xs font-bold text-[#84919C]">ARCHIVED</p>
                <p className="mt-2 text-3xl font-black text-[#657786]">
                  {archivedCount}
                </p>
              </div>
            </div>

            {/* MESSAGE ERROR */}

            {messagesError && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{messagesError}</span>
              </div>
            )}

            {/* MESSAGE LOADING */}

            {messagesLoading && messages.length === 0 && (
              <div className="flex min-h-48 items-center justify-center rounded-2xl border border-white bg-white">
                <div className="text-center">
                  <LoaderCircle
                    size={34}
                    className="mx-auto animate-spin text-[#619DC6]"
                  />
                  <p className="mt-3 text-sm text-[#657786]">
                    Loading messages...
                  </p>
                </div>
              </div>
            )}

            {/* EMPTY INBOX */}

            {!messagesLoading && messages.length === 0 && (
              <div className="rounded-2xl border border-white bg-white p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A6C8E2]/25 text-[#619DC6]">
                  <Mail size={30} />
                </div>

                <h3 className="mt-5 text-xl font-black">No Messages Yet</h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#84919C]">
                  When someone submits the contact form on your website, their
                  message will appear here.
                </p>
              </div>
            )}

            {/* MESSAGE LIST */}

            {messages.length > 0 && (
              <div className="grid gap-4">
                {messages.map((message) => {
                  const status = getMessageStatus(message);

                  const isSelected =
                    selectedMessage &&
                    String(selectedMessage.id) === String(message.id);

                  return (
                    <div
                      key={message.id}
                      className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                        status === "unread"
                          ? "border-[#F4BAA3]"
                          : "border-white"
                      } ${isSelected ? "ring-2 ring-[#619DC6]/30" : ""}`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-black text-[#263746]">
                              {message.name}
                            </h3>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-bold ${
                                status === "unread"
                                  ? "bg-[#F4BAA3]/30 text-[#A75B43]"
                                  : status === "archived"
                                    ? "bg-gray-100 text-gray-500"
                                    : "bg-[#A6C8E2]/30 text-[#426F91]"
                              }`}
                            >
                              {status}
                            </span>
                          </div>

                          <a
                            href={`mailto:${message.email}`}
                            className="mt-1 block break-all text-sm text-[#619DC6] hover:underline"
                          >
                            {message.email}
                          </a>

                          <p className="mt-3 font-semibold text-[#354B5E]">
                            {message.subject}
                          </p>

                          <p className="mt-2 text-xs text-[#84919C]">
                            {formatDate(message.created_at)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedMessage(message);

                            if (status === "unread") {
                              markMessageAsRead(message);
                            }
                          }}
                          className="flex items-center gap-2 rounded-xl bg-[#263746] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#619DC6]"
                        >
                          <ExternalLink size={15} />
                          View Message
                        </button>
                      </div>

                      <p className="mt-4 line-clamp-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#657786]">
                        {message.message}
                      </p>

                      {/* MESSAGE ACTIONS */}

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[#A6C8E2]/30 pt-4">
                        {status === "unread" && (
                          <button
                            type="button"
                            disabled={messageAction === String(message.id)}
                            onClick={() => markMessageAsRead(message)}
                            className="flex items-center gap-2 rounded-lg border border-[#A6C8E2] px-3 py-2 text-xs font-bold text-[#426F91] hover:bg-[#A6C8E2]/20 disabled:opacity-50"
                          >
                            <Check size={15} />
                            Mark as Read
                          </button>
                        )}

                        {status !== "archived" && (
                          <button
                            type="button"
                            disabled={messageAction === String(message.id)}
                            onClick={() => archiveMessage(message)}
                            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                          >
                            <Archive size={15} />
                            Archive
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={messageAction === String(message.id)}
                          onClick={() => deleteMessage(message)}
                          className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SELECTED MESSAGE DETAILS */}

            {selectedMessage && (
              <div className="rounded-2xl border border-[#A6C8E2]/50 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A6C8E2]/30 pb-4">
                  <div>
                    <h3 className="text-xl font-black">Message Details</h3>

                    <p className="mt-1 text-xs text-[#84919C]">
                      Full message submitted through your website.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedMessage(null)}
                    className="flex items-center gap-2 rounded-lg border border-[#A6C8E2] px-3 py-2 text-sm font-semibold"
                  >
                    <ArrowLeft size={16} />
                    Close
                  </button>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-[#84919C]">NAME</p>
                    <p className="mt-1 font-semibold">{selectedMessage.name}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">EMAIL</p>

                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="mt-1 block break-all font-semibold text-[#619DC6]"
                    >
                      {selectedMessage.email}
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">SUBJECT</p>
                    <p className="mt-1 font-semibold">
                      {selectedMessage.subject}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#84919C]">DATE</p>
                    <p className="mt-1 font-semibold">
                      {formatDate(selectedMessage.created_at)}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <p className="text-xs font-bold text-[#84919C]">MESSAGE</p>

                    <div className="mt-2 whitespace-pre-wrap break-words rounded-xl bg-[#F8F7F1] p-5 text-sm leading-7 text-[#354B5E]">
                      {selectedMessage.message}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                      `Re: ${selectedMessage.subject || "Contact Request"}`,
                    )}`}
                    className="flex items-center gap-2 rounded-xl bg-[#619DC6] px-5 py-3 text-sm font-bold text-white hover:bg-[#4C8BB7]"
                  >
                    <Mail size={17} />
                    Reply by Email
                  </a>

                  {getMessageStatus(selectedMessage) !== "archived" && (
                    <button
                      type="button"
                      onClick={() => archiveMessage(selectedMessage)}
                      className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50"
                    >
                      <Archive size={17} />
                      Archive
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteMessage(selectedMessage)}
                    className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* FOOTER */}

        <div className="mt-8 rounded-2xl border border-[#A6C8E2]/30 bg-white p-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A6C8E2]/25 text-[#619DC6]">
              <MapPin size={20} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-black">Contact Management</p>

              <p className="mt-1 text-xs text-[#84919C]">
                Manage your website contact content and visitor messages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactManagement;
