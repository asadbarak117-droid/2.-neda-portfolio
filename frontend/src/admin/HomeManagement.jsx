import { useCallback, useEffect, useMemo, useState } from "react";

import { apiRequest } from "../lib/api";
import {
  Home,
  UserRound,
  Code,
  Code2,
  Braces,
  Layers,
  Monitor,
  Server,
  Terminal,
  Database,
  Layout,
  Smartphone,
  Palette,
  Globe,
  ShoppingBag,
  Mail,
  Sparkles,
  CheckCircle2,
  BriefcaseBusiness,
  FolderKanban,
  MessageSquare,
  PanelsTopLeft,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  X,
  Save,
  RefreshCw,
  LoaderCircle,
  Type,
  List,
  Settings2,
} from "lucide-react";
// ------------------------------------------------------
// COLORS
// ------------------------------------------------------

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
  white: "#FFFFFF",
};

const SECTION_ICONS = {
  hero: Home,
  about: UserRound,
  skills: Code2,
  services: BriefcaseBusiness,
  projects: FolderKanban,
  approach: Palette,
  contact: MessageSquare,
  footer: PanelsTopLeft,
};

// ------------------------------------------------------
// DEFAULT HOMEPAGE CONTENT
// These defaults match the sections in Home.jsx.
// ------------------------------------------------------

const DEFAULT_SECTIONS = [
  {
    sectionKey: "hero",
    title: "Hero Section",
    sortOrder: 1,
    isVisible: true,
    content: {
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
  },
  {
    sectionKey: "about",
    title: "About Me",
    sortOrder: 2,
    isVisible: true,
    content: {
      eyebrow: "About Me",
      heading: "Turning ideas into digital experiences.",
      paragraphs: [
        "I'm a Computer Science student and web developer interested in creating practical web applications that solve real problems.",
        "I work with frontend and backend technologies to build responsive interfaces and application functionality. I value clear communication, continuous learning and attention to detail.",
        "My goal is to create digital products that combine thoughtful design with useful functionality.",
      ],
    },
  },
  {
    sectionKey: "skills",
    title: "Technical Skills",
    sortOrder: 3,
    isVisible: true,
    content: {
      eyebrow: "My Expertise",
      heading: "Technical Skills.",
      description:
        "Technologies I use to develop modern, functional and responsive web applications.",
      items: [
        {
          name: "HTML & CSS",
          category: "Frontend",
          icon: "Code",
          description: "Building clean, accessible and responsive interfaces.",
        },
        {
          name: "JavaScript",
          category: "Frontend",
          icon: "Braces",
          description: "Creating interactive and dynamic web experiences.",
        },
        {
          name: "React.js",
          category: "Frontend",
          icon: "Layers",
          description: "Developing reusable components and modern web apps.",
        },
        {
          name: "Tailwind CSS",
          category: "Frontend",
          icon: "Monitor",
          description: "Creating polished layouts with responsive styling.",
        },
        {
          name: "Node.js",
          category: "Backend",
          icon: "Server",
          description: "Building server-side applications with JavaScript.",
        },
        {
          name: "Express.js",
          category: "Backend",
          icon: "Terminal",
          description: "Developing backend services and application routes.",
        },
        {
          name: "MongoDB",
          category: "Database",
          icon: "Database",
          description: "Working with document-based database systems.",
        },
        {
          name: "MySQL",
          category: "Database",
          icon: "Database",
          description: "Working with relational databases and SQL.",
        },
      ],
    },
  },
  {
    sectionKey: "services",
    title: "Development Services",
    sortOrder: 4,
    isVisible: true,
    content: {
      eyebrow: "What I Can Help With",
      heading: "Development Services.",
      description:
        "From interactive interfaces to backend functionality, I focus on building practical web solutions.",
      items: [
        {
          icon: "Layout",
          title: "Frontend Development",
          description:
            "Responsive, clean and user-friendly interfaces using React and modern styling tools.",
          number: "01",
        },
        {
          icon: "Server",
          title: "Backend Development",
          description:
            "Server-side application development and backend functionality using Node.js and Express.",
          number: "02",
        },
        {
          icon: "Database",
          title: "Database Integration",
          description:
            "Working with databases to support application data and storage requirements.",
          number: "03",
        },
      ],
      itemFooter: "Development Focus",
    },
  },
  {
    sectionKey: "projects",
    title: "Featured Projects",
    sortOrder: 5,
    isVisible: true,
    content: {
      eyebrow: "Selected Work",
      heading: "Featured Projects.",
      description:
        "Explore selected projects that demonstrate my development skills and practical experience.",
      items: [
        {
          number: "01",
          title: "Beauty Online Shop",
          type: "E-commerce Web Application",
          description:
            "A beauty and fashion shopping application with product management and a modern shopping experience.",
          tech: ["React", "Node.js", "Express", "MongoDB"],
          link: "https://beautyonlineshop.vercel.app/",
          linkText: "Explore Live Project",
          icon: "ShoppingBag",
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
          link: "",
          linkText: "Personal Project",
          icon: "Monitor",
          accent: "#619DC6",
          background: "#E2EFF7",
          label: "WEB DESIGN",
        },
      ],
    },
  },
  {
    sectionKey: "approach",
    title: "Design Approach",
    sortOrder: 6,
    isVisible: true,
    content: {
      eyebrow: "My Approach",
      heading: "Good design. Thoughtful code. Useful results.",
      description:
        "I believe a great web application should be visually clear, easy to use, responsive across devices and supported by reliable functionality.",
      items: [
        { icon: "Palette", label: "Visual Design", background: "#F4BAA3" },
        {
          icon: "Smartphone",
          label: "Responsive UI",
          background: "#A6C8E2",
        },
        { icon: "Code", label: "Clean Code", background: "#A6C8E2" },
        { icon: "Globe", label: "Web Solutions", background: "#F4BAA3" },
      ],
    },
  },
  {
    sectionKey: "contact",
    title: "Contact CTA",
    sortOrder: 7,
    isVisible: true,
    content: {
      eyebrow: "Have a Project in Mind?",
      heading: "Let's Build Something Great Together.",
      description:
        "I'm open to freelance projects, collaboration and opportunities to build useful digital products. Let's discuss your next idea.",
      buttonText: "Start a Conversation",
      buttonLink: "/contact",
    },
  },
  {
    sectionKey: "footer",
    title: "Footer",
    sortOrder: 8,
    isVisible: true,
    content: {
      brand: "NEDA.DEV",
      copyright: "Neda Barakzai. All rights reserved.",
      github: "https://github.com/asadbarak117-droid",
      linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    },
  },
];

// ------------------------------------------------------
// HELPERS
// ------------------------------------------------------

function getResponseData(result) {
  if (!result || typeof result !== "object") return {};

  if (result.data && typeof result.data === "object") {
    return result.data;
  }

  return result;
}

function parseContent(value) {
  if (!value) return {};

  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return {};
    }
  }

  return typeof value === "object" ? value : {};
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepMerge(defaultValue, savedValue) {
  if (
    Array.isArray(defaultValue) ||
    Array.isArray(savedValue) ||
    defaultValue === null ||
    savedValue === null ||
    typeof defaultValue !== "object" ||
    typeof savedValue !== "object"
  ) {
    return savedValue === undefined ? clone(defaultValue) : savedValue;
  }

  const merged = { ...defaultValue };

  Object.keys(savedValue).forEach((key) => {
    if (key in defaultValue) {
      merged[key] = deepMerge(defaultValue[key], savedValue[key]);
    } else {
      merged[key] = savedValue[key];
    }
  });

  return merged;
}

function labelFromKey(key) {
  return String(key)
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getSectionIcon(sectionKey) {
  return SECTION_ICONS[sectionKey] || Settings2;
}

function getItemCount(content) {
  return Object.values(content || {}).reduce((total, value) => {
    return total + (Array.isArray(value) ? value.length : 0);
  }, 0);
}

function createItemTemplate(arrayKey, currentArray = []) {
  const firstItem = currentArray[0];

  if (typeof firstItem === "string") return "";
  if (typeof firstItem === "number") return 0;
  if (typeof firstItem === "boolean") return false;

  const templates = {
    roles: "New Role",
    paragraphs: "New paragraph",
    tech: "New Technology",
    approachItems: {
      number: String(currentArray.length + 1).padStart(2, "0"),
      label: "New approach item",
    },
    expertise: {
      icon: "Code",
      label: "New expertise",
    },
    floatingCards: {
      icon: "Sparkles",
      label: "New card",
    },
    items: {
      name: "New Item",
      title: "New Item",
      label: "New Item",
      description: "",
      icon: "Code",
      category: "",
      number: String(currentArray.length + 1).padStart(2, "0"),
    },
  };

  return clone(templates[arrayKey] ?? templates.items);
}

function updateNestedValue(source, path, value) {
  const result = clone(source);
  let current = result;

  for (let i = 0; i < path.length - 1; i += 1) {
    current = current[path[i]];
  }

  current[path[path.length - 1]] = value;
  return result;
}

function removeNestedValue(source, path) {
  const result = clone(source);
  let current = result;

  for (let i = 0; i < path.length - 1; i += 1) {
    current = current[path[i]];
  }

  const lastKey = path[path.length - 1];

  if (Array.isArray(current)) {
    current.splice(lastKey, 1);
  } else {
    delete current[lastKey];
  }

  return result;
}

function addNestedValue(source, path, value) {
  const result = clone(source);
  let current = result;

  for (const key of path) {
    current = current[key];
  }

  current.push(clone(value));
  return result;
}

// ------------------------------------------------------
// COMPONENT
// ------------------------------------------------------

export default function HomeManagement() {
  const [sections, setSections] = useState([]);
  const [pageId, setPageId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [search, setSearch] = useState("");

  const [editingSection, setEditingSection] = useState(null);
  const [formData, setFormData] = useState({});
  const [formTitle, setFormTitle] = useState("");

  // ----------------------------------------------------
  // LOAD HOMEPAGE AND ITS SECTIONS
  // ----------------------------------------------------

  const loadSections = useCallback(async () => {
    setLoading(true);
    setNotice(null);

    try {
      const pagesResponse = await apiRequest("/admin/pages");
      const pagesData = getResponseData(pagesResponse);

      const pages = pagesData.pages || pagesData.data?.pages || [];

      const homePage = pages.find(
        (page) => String(page.slug).toLowerCase() === "home",
      );

      if (!homePage) {
        throw new Error('صفحه‌ای با slug برابر "home" در دیتابیس پیدا نشد.');
      }

      setPageId(homePage.id);

      const sectionsResponse = await apiRequest("/admin/page-sections");
      const sectionsData = getResponseData(sectionsResponse);

      const allSections =
        sectionsData.pageSections ||
        sectionsData.sections ||
        sectionsData.data?.pageSections ||
        [];

      let homeSections = allSections.filter(
        (section) => String(section.page_id) === String(homePage.id),
      );

      // Create missing default homepage sections.
      const existingKeys = new Set(
        homeSections.map((section) => section.section_key),
      );

      const missingSections = DEFAULT_SECTIONS.filter(
        (section) => !existingKeys.has(section.sectionKey),
      );

      for (const section of missingSections) {
        await apiRequest("/admin/page-sections", {
          method: "POST",
          body: JSON.stringify({
            pageId: homePage.id,
            sectionKey: section.sectionKey,
            title: section.title,
            content: section.content,
            designSettings: {},
            isVisible: section.isVisible,
            sortOrder: section.sortOrder,
          }),
        });
      }

      if (missingSections.length > 0) {
        const refreshedResponse = await apiRequest("/admin/page-sections");

        const refreshedData = getResponseData(refreshedResponse);

        const refreshedSections =
          refreshedData.pageSections ||
          refreshedData.sections ||
          refreshedData.data?.pageSections ||
          [];

        homeSections = refreshedSections.filter(
          (section) => String(section.page_id) === String(homePage.id),
        );
      }

      const defaultMap = new Map(
        DEFAULT_SECTIONS.map((section) => [section.sectionKey, section]),
      );

      const mappedSections = homeSections
        .map((section) => {
          const defaultSection = defaultMap.get(section.section_key);
          const savedContent = parseContent(section.content);

          return {
            id: section.id,
            sectionKey: section.section_key,
            title:
              section.title ||
              defaultSection?.title ||
              labelFromKey(section.section_key),
            content: defaultSection
              ? deepMerge(defaultSection.content, savedContent)
              : savedContent,
            designSettings: parseContent(section.design_settings),
            isVisible:
              section.is_visible === undefined
                ? true
                : Boolean(section.is_visible),
            sortOrder: Number(section.sort_order || 0),
          };
        })
        .sort((a, b) => a.sortOrder - b.sortOrder);

      setSections(mappedSections);
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Failed to load homepage sections.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSections();
  }, [loadSections]);

  // ----------------------------------------------------
  // SAVE SECTION
  // ----------------------------------------------------

  const saveSection = async () => {
    if (!editingSection) return;

    setSaving(true);
    setNotice(null);

    try {
      await apiRequest(`/admin/page-sections/${editingSection.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: formTitle,
          content: formData,
        }),
      });

      setSections((current) =>
        current.map((section) =>
          section.id === editingSection.id
            ? {
                ...section,
                title: formTitle,
                content: formData,
              }
            : section,
        ),
      );

      setEditingSection(null);
      setFormData({});
      setFormTitle("");

      setNotice({
        type: "success",
        message: "Section saved successfully.",
      });
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not save this section.",
      });
    } finally {
      setSaving(false);
    }
  };

  // ----------------------------------------------------
  // VISIBILITY
  // ----------------------------------------------------

  const toggleVisibility = async (section) => {
    try {
      await apiRequest(`/admin/page-sections/${section.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          isVisible: !section.isVisible,
        }),
      });

      setSections((current) =>
        current.map((item) =>
          item.id === section.id
            ? { ...item, isVisible: !item.isVisible }
            : item,
        ),
      );

      setNotice({
        type: "success",
        message: `${section.title} visibility updated.`,
      });
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not update visibility.",
      });
    }
  };

  // ----------------------------------------------------
  // REORDER SECTIONS
  // ----------------------------------------------------

  const moveSection = async (index, direction) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const updated = [...sections];
    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];

    const reordered = updated.map((section, position) => ({
      ...section,
      sortOrder: position + 1,
    }));

    setSections(reordered);

    try {
      await Promise.all(
        reordered.map((section) =>
          apiRequest(`/admin/page-sections/${section.id}`, {
            method: "PATCH",
            body: JSON.stringify({
              sortOrder: section.sortOrder,
            }),
          }),
        ),
      );
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not reorder sections.",
      });

      loadSections();
    }
  };

  // ----------------------------------------------------
  // DELETE SECTION
  // ----------------------------------------------------

  const deleteSection = async (section) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${section.title}"?`,
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/admin/page-sections/${section.id}`, {
        method: "DELETE",
      });

      setSections((current) =>
        current.filter((item) => item.id !== section.id),
      );

      setNotice({
        type: "success",
        message: "Section deleted successfully.",
      });
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not delete this section.",
      });
    }
  };

  // ----------------------------------------------------
  // OPEN EDITOR
  // ----------------------------------------------------

  const openEditor = (section) => {
    setEditingSection(section);
    setFormTitle(section.title);
    setFormData(clone(section.content));
  };

  const closeEditor = () => {
    if (saving) return;

    setEditingSection(null);
    setFormData({});
    setFormTitle("");
  };

  // ----------------------------------------------------
  // EDITOR FIELD RENDERER
  // ----------------------------------------------------

  const renderEditorField = (value, path, label, depth = 0) => {
    const pathKey = path.join(".");
    const isArray = Array.isArray(value);
    const isObject = value !== null && typeof value === "object" && !isArray;

    if (isArray) {
      return (
        <div
          key={pathKey}
          className="rounded-2xl border border-[#263746]/10 bg-[#F8F7F2] p-4"
          style={{ marginLeft: depth > 0 ? 12 : 0 }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <List size={17} style={{ color: C.blue }} />
              <span className="font-bold text-[#263746]">{label}</span>
              <span className="rounded-full bg-[#A6C8E2]/40 px-2 py-1 text-xs font-bold text-[#263746]">
                {value.length} items
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFormData((current) =>
                  addNestedValue(
                    current,
                    path,
                    createItemTemplate(label, value),
                  ),
                )
              }
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition hover:opacity-80"
              style={{ backgroundColor: C.peach, color: C.dark }}
            >
              <Plus size={15} />
              Add item
            </button>
          </div>

          <div className="space-y-3">
            {value.map((item, index) => (
              <div
                key={`${pathKey}-${index}`}
                className="relative rounded-xl border border-[#263746]/10 bg-white p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#87949D]">
                    {label} #{index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((current) =>
                        removeNestedValue(current, [...path, index]),
                      )
                    }
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    title="Delete item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                {renderEditorField(
                  item,
                  [...path, index],
                  `Item ${index + 1}`,
                  depth + 1,
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (isObject) {
      return (
        <div
          key={pathKey}
          className="space-y-4 rounded-xl border border-[#263746]/10 bg-white p-4"
          style={{ marginLeft: depth > 0 ? 10 : 0 }}
        >
          {Object.entries(value).map(([key, childValue]) =>
            renderEditorField(
              childValue,
              [...path, key],
              labelFromKey(key),
              depth + 1,
            ),
          )}
        </div>
      );
    }

    const updateValue = (nextValue) => {
      setFormData((current) => updateNestedValue(current, path, nextValue));
    };

    if (typeof value === "boolean") {
      return (
        <label
          key={pathKey}
          className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#263746]/10 bg-white p-4"
        >
          <span className="text-sm font-semibold text-[#263746]">{label}</span>

          <input
            type="checkbox"
            checked={value}
            onChange={(event) => updateValue(event.target.checked)}
            className="h-5 w-5 accent-[#619DC6]"
          />
        </label>
      );
    }

    const isLongText =
      typeof value === "string" &&
      (value.length > 90 ||
        /description|paragraph|heading|copyright/i.test(label));

    return (
      <div key={pathKey} className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#657786]">
          {label}
        </label>

        {isLongText ? (
          <textarea
            value={value ?? ""}
            onChange={(event) => updateValue(event.target.value)}
            rows={3}
            className="w-full resize-y rounded-xl border border-[#263746]/15 bg-white px-4 py-3 text-sm text-[#263746] outline-none transition focus:border-[#619DC6] focus:ring-2 focus:ring-[#619DC6]/15"
          />
        ) : (
          <input
            type={typeof value === "number" ? "number" : "text"}
            value={value ?? ""}
            onChange={(event) =>
              updateValue(
                typeof value === "number"
                  ? Number(event.target.value)
                  : event.target.value,
              )
            }
            className="w-full rounded-xl border border-[#263746]/15 bg-white px-4 py-3 text-sm text-[#263746] outline-none transition focus:border-[#619DC6] focus:ring-2 focus:ring-[#619DC6]/15"
          />
        )}
      </div>
    );
  };

  // ----------------------------------------------------
  // FILTER
  // ----------------------------------------------------

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return sections;

    return sections.filter((section) => {
      return (
        section.title.toLowerCase().includes(query) ||
        section.sectionKey.toLowerCase().includes(query)
      );
    });
  }, [sections, search]);

  // ----------------------------------------------------
  // LOADING VIEW
  // ----------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoaderCircle
          size={38}
          className="animate-spin"
          style={{ color: C.blue }}
        />
        <p className="text-sm font-semibold text-[#657786]">
          Loading homepage management...
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // MAIN VIEW
  // ----------------------------------------------------

  return (
    <div className="min-h-screen space-y-7 pb-12 text-[#263746]">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6]">
            <PanelsTopLeft size={16} />
            Website Content
          </div>

          <h1 className="text-3xl font-black sm:text-4xl">
            Home Management
            <span style={{ color: C.blue }}>.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657786]">
            Manage all content displayed on your homepage. Edit text, links,
            skills, services, projects and other homepage sections.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSections}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#263746]/15 bg-white px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* NOTICE */}

      {notice && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm font-semibold ${
            notice.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 size={19} />
          ) : (
            <X size={19} />
          )}

          <span>{notice.message}</span>

          <button
            type="button"
            onClick={() => setNotice(null)}
            className="ml-auto"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* SUMMARY */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#263746]/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#657786]">
              Total Sections
            </span>
            <div
              className="rounded-xl p-3"
              style={{ backgroundColor: C.cream, color: C.blue }}
            >
              <PanelsTopLeft size={20} />
            </div>
          </div>
          <p className="text-3xl font-black">{sections.length}</p>
          <p className="mt-1 text-xs text-[#87949D]">
            Homepage content sections
          </p>
        </div>

        <div className="rounded-2xl border border-[#263746]/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#657786]">
              Visible Sections
            </span>
            <div
              className="rounded-xl p-3"
              style={{ backgroundColor: "#E8F4EC", color: "#29965A" }}
            >
              <Eye size={20} />
            </div>
          </div>
          <p className="text-3xl font-black">
            {sections.filter((section) => section.isVisible).length}
          </p>
          <p className="mt-1 text-xs text-[#87949D]">Currently enabled</p>
        </div>

        <div className="rounded-2xl border border-[#263746]/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#657786]">
              Hidden Sections
            </span>
            <div className="rounded-xl bg-[#FCEDE8] p-3 text-[#C77A60]">
              <EyeOff size={20} />
            </div>
          </div>
          <p className="text-3xl font-black">
            {sections.filter((section) => !section.isVisible).length}
          </p>
          <p className="mt-1 text-xs text-[#87949D]">Currently disabled</p>
        </div>

        <div className="rounded-2xl border border-[#263746]/10 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#657786]">
              Content Items
            </span>
            <div
              className="rounded-xl p-3"
              style={{ backgroundColor: "#E7F0F6", color: C.blue }}
            >
              <Database size={20} />
            </div>
          </div>
          <p className="text-3xl font-black">
            {sections.reduce(
              (total, section) => total + getItemCount(section.content),
              0,
            )}
          </p>
          <p className="mt-1 text-xs text-[#87949D]">
            Skills, projects and other items
          </p>
        </div>
      </div>

      {/* SEARCH */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black">Homepage Sections</h2>
          <p className="mt-1 text-sm text-[#657786]">
            Edit each section to update its stored content.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search sections..."
            className="w-full rounded-xl border border-[#263746]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#619DC6]"
          />
        </div>
      </div>

      {/* SECTION LIST */}

      <div className="space-y-4">
        {filteredSections.map((section) => {
          const Icon = getSectionIcon(section.sectionKey);

          return (
            <div
              key={section.id}
              className="overflow-hidden rounded-2xl border border-[#263746]/10 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: C.cream,
                      color: C.blue,
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-black">{section.title}</h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
                          section.isVisible
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {section.isVisible ? "Visible" : "Hidden"}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-[#87949D]">
                      {labelFromKey(section.sectionKey)} ·{" "}
                      {getItemCount(section.content)} content lists
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveSection(sections.indexOf(section), -1)}
                    disabled={sections.indexOf(section) === 0}
                    title="Move up"
                    className="rounded-lg border border-[#263746]/10 p-2.5 transition hover:bg-[#F4F0E2] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronUp size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => moveSection(sections.indexOf(section), 1)}
                    disabled={sections.indexOf(section) === sections.length - 1}
                    title="Move down"
                    className="rounded-lg border border-[#263746]/10 p-2.5 transition hover:bg-[#F4F0E2] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronDown size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleVisibility(section)}
                    title={section.isVisible ? "Hide section" : "Show section"}
                    className="rounded-lg border border-[#263746]/10 p-2.5 transition hover:bg-[#F4F0E2]"
                  >
                    {section.isVisible ? (
                      <Eye size={17} />
                    ) : (
                      <EyeOff size={17} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditor(section)}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-md"
                    style={{
                      backgroundColor: C.peach,
                      color: C.dark,
                    }}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteSection(section)}
                    title="Delete section"
                    className="rounded-lg border border-red-100 p-2.5 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[#263746]/[0.06] bg-[#FAFAF8] px-5 py-3">
                {Object.keys(section.content || {}).map((key) => (
                  <span
                    key={key}
                    className="rounded-lg border border-[#263746]/[0.07] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#657786]"
                  >
                    {labelFromKey(key)}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

        {filteredSections.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#263746]/20 bg-white px-6 py-16 text-center">
            <SearchIcon />
            <h3 className="mt-4 font-black">No sections found</h3>
            <p className="mt-2 text-sm text-[#657786]">
              Try another search term.
            </p>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}

      {editingSection && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17232D]/60 p-3 backdrop-blur-sm sm:p-6">
          <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#F8F7F2] shadow-2xl">
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-[#263746]/10 bg-white px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="rounded-xl p-3"
                  style={{ backgroundColor: C.cream, color: C.blue }}
                >
                  {(() => {
                    const Icon = getSectionIcon(editingSection.sectionKey);
                    return <Icon size={21} />;
                  })()}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-black sm:text-xl">
                    Edit {editingSection.title}
                  </h2>
                  <p className="text-xs text-[#87949D]">
                    Update the content of this homepage section.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeEditor}
                disabled={saving}
                className="rounded-xl p-2 transition hover:bg-[#F4F0E2] disabled:opacity-40"
              >
                <X size={22} />
              </button>
            </div>

            {/* MODAL CONTENT */}

            <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
              <div className="rounded-2xl border border-[#263746]/10 bg-white p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Type size={16} style={{ color: C.blue }} />
                  <label className="text-xs font-black uppercase tracking-wider text-[#657786]">
                    Section Display Name
                  </label>
                </div>

                <input
                  value={formTitle}
                  onChange={(event) => setFormTitle(event.target.value)}
                  className="w-full rounded-xl border border-[#263746]/15 px-4 py-3 text-sm font-bold outline-none focus:border-[#619DC6]"
                />
              </div>

              <div className="flex items-center gap-2">
                <Settings2 size={18} style={{ color: C.blue }} />
                <h3 className="font-black">Section Content</h3>
              </div>

              {Object.entries(formData).map(([key, value]) =>
                renderEditorField(value, [key], labelFromKey(key)),
              )}
            </div>

            {/* MODAL FOOTER */}

            <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#263746]/10 bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-xs text-[#87949D]">
                Changes are saved to your database.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  disabled={saving}
                  className="rounded-xl border border-[#263746]/15 px-5 py-3 text-sm font-bold transition hover:bg-[#F4F0E2] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={saveSection}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-black shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ backgroundColor: C.peach, color: C.dark }}
                >
                  {saving ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  function SearchIcon() {
    return (
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F0E2] text-[#619DC6]">
        <Globe size={25} />
      </div>
    );
  }
}
