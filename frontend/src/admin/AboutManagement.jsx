import { useCallback, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api";

import {
  UserRound,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  Languages,
  Heart,
  Target,
  Mail,
  PanelsTopLeft,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  Plus,
  X,
  Save,
  RefreshCw,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Search,
  Database,
  BookOpen,
  Sparkles,
  Globe,
  Server,
  Lightbulb,
  Rocket,
  Monitor,
  Terminal,
  BrainCircuit,
  Layers,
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
};

// ------------------------------------------------------
// DEFAULT ABOUT PAGE CONTENT
// ------------------------------------------------------

const DEFAULT_SECTIONS = [
  {
    sectionKey: "hero",
    title: "About Hero",
    sortOrder: 1,
    content: {
      eyebrow: "Get to know me",
      heading: "About Me.",
      role: "Computer Science Student & Aspiring Full-Stack Developer",
      description:
        "Hello! I'm passionate about technology, programming, and building digital experiences. I enjoy learning new technologies, solving problems, and turning creative ideas into practical applications.",
      firstName: "Neda",
      lastName: "Barakzai",
      profileTitle: "Computer Science Student & Aspiring Full-Stack Developer",
      profileLabel: "DEVELOPER PROFILE",
      location: "Kabul, Afghanistan",
      field: "Computer Science",
      focus: "Web Development",
      learning: "Always learning. Always building.",
      github: "https://github.com/asadbarak117-droid",
      linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
      stats: [
        { value: "CS", label: "My Field" },
        { value: "Web", label: "My Focus" },
        { value: "∞", label: "Learning" },
      ],
    },
  },

  {
    sectionKey: "education",
    title: "Education",
    sortOrder: 2,
    content: {
      eyebrow: "My Academic Background",
      heading: "Education",
      description: "My academic journey and educational background.",
      items: [
        {
          date: "CURRENT",
          title: "Computer Science",
          place: "University Education",
          description:
            "Currently studying Computer Science and developing knowledge in programming, databases, software development, and computer systems.",
          status: "4th Semester",
          icon: "GraduationCap",
          number: "01",
        },
        {
          date: "PREVIOUS",
          title: "High School",
          place: "Secondary Education",
          description:
            "Completed secondary education and developed the academic foundation for further studies in technology.",
          status: "Completed",
          icon: "BookOpen",
          number: "02",
        },
      ],
    },
  },

  {
    sectionKey: "journey",
    title: "Development Journey",
    sortOrder: 3,
    content: {
      eyebrow: "My Learning Path",
      heading: "Development Journey",
      description:
        "The technologies and development areas I have been exploring throughout my programming journey.",
      items: [
        {
          title: "Web Fundamentals",
          technologies: "HTML, CSS, JavaScript",
          description:
            "Started learning the fundamentals of web development and building interactive websites.",
          icon: "Globe",
          color: "#F4BAA3",
          number: "01",
        },
        {
          title: "Frontend Development",
          technologies: "React, Tailwind CSS",
          description:
            "Learning component-based development and creating responsive user interfaces.",
          icon: "Monitor",
          color: "#A6C8E2",
          number: "02",
        },
        {
          title: "Backend Development",
          technologies: "Node.js, Express.js",
          description:
            "Developing backend knowledge, server-side applications, and application logic.",
          icon: "Server",
          color: "#D8C6EB",
          number: "03",
        },
        {
          title: "Database Development",
          technologies: "MongoDB, MySQL, SQL",
          description:
            "Learning how to design, organize, manage, and work with databases.",
          icon: "Database",
          color: "#F4D9B8",
          number: "04",
        },
      ],
    },
  },

  {
    sectionKey: "skills",
    title: "Technical Skills",
    sortOrder: 4,
    content: {
      eyebrow: "What I Work With",
      heading: "Technical Skills",
      description:
        "Technologies and tools I use or am currently learning as part of my development journey.",
      groups: [
        {
          title: "Frontend Development",
          icon: "Monitor",
          number: "01",
          color: "#F4BAA3",
          skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
        },
        {
          title: "Backend Development",
          icon: "Server",
          number: "02",
          color: "#A6C8E2",
          skills: ["Node.js", "Express.js"],
        },
        {
          title: "Database",
          icon: "Database",
          number: "03",
          color: "#D8C6EB",
          skills: ["MongoDB", "MySQL", "SQL"],
        },
        {
          title: "Tools & Technologies",
          icon: "Terminal",
          number: "04",
          color: "#F4D9B8",
          skills: ["Git", "GitHub", "VS Code", "Vite"],
        },
      ],
    },
  },

  {
    sectionKey: "projects",
    title: "Projects & Experience",
    sortOrder: 5,
    content: {
      eyebrow: "What I Have Built",
      heading: "Projects & Experience",
      description:
        "Some of the projects that represent my practical learning and development experience.",
      items: [
        {
          title: "Beauty Online Shop",
          category: "FULL-STACK WEB PROJECT",
          description:
            "A beauty and fashion e-commerce project focused on product presentation, shopping experiences, and website management.",
          technologies: ["React", "Node.js", "Express", "MongoDB"],
          link: "https://beautyonlineshop.vercel.app/",
          number: "01",
          icon: "BriefcaseBusiness",
          color: "#F4BAA3",
        },
        {
          title: "Developer Portfolio",
          category: "PERSONAL PORTFOLIO",
          description:
            "A personal portfolio project designed to present my technical skills, development journey, and projects.",
          technologies: ["React", "Tailwind CSS", "Framer Motion"],
          link: "",
          number: "02",
          icon: "Layers",
          color: "#A6C8E2",
        },
      ],
      note: "These are personal learning and development projects, not claims of professional employment experience.",
    },
  },

  {
    sectionKey: "languages",
    title: "Languages & Learning",
    sortOrder: 6,
    content: {
      eyebrow: "Communication & Growth",
      heading: "Languages & Learning",
      description:
        "Communication skills and my commitment to continuous learning.",
      languages: [
        { language: "Pashto", level: "Native" },
        { language: "English", level: "Improving" },
      ],
      learningTitle: "Continuous Learning",
      learningDescription:
        "I believe that continuous learning is essential in technology. I regularly work on improving my programming knowledge, exploring new tools, and strengthening my problem-solving skills.",
      learningLabel: "Always growing",
    },
  },

  {
    sectionKey: "interests",
    title: "My Interests",
    sortOrder: 7,
    content: {
      eyebrow: "Beyond Coding",
      heading: "My Interests",
      description:
        "Technology and ideas that inspire me to explore, create, and think differently.",
      items: [
        { title: "Artificial Intelligence", icon: "BrainCircuit" },
        { title: "Data Science", icon: "Database" },
        { title: "Software Engineering", icon: "Code2" },
        { title: "Entrepreneurship", icon: "Rocket" },
        { title: "Creative Technology", icon: "Lightbulb" },
        { title: "Continuous Learning", icon: "BookOpen" },
      ],
    },
  },

  {
    sectionKey: "goals",
    title: "Career Goals & Future Vision",
    sortOrder: 8,
    content: {
      eyebrow: "Where I Am Going",
      heading: "Career Goals & Future Vision",
      description:
        "My vision is to grow as a developer while exploring the future of technology.",
      items: [
        {
          icon: "Code2",
          title: "Become a Full-Stack Developer",
          description:
            "Strengthen my frontend and backend skills and build complete, reliable web applications.",
          number: "01",
        },
        {
          icon: "BrainCircuit",
          title: "Explore Data & AI",
          description:
            "Expand my knowledge in Data Science, Data Analytics, and Artificial Intelligence.",
          number: "02",
        },
        {
          icon: "Rocket",
          title: "Build Meaningful Products",
          description:
            "Gain practical experience, collaborate with others, and eventually build innovative technology products.",
          number: "03",
        },
      ],
    },
  },

  {
    sectionKey: "contact",
    title: "About Contact",
    sortOrder: 9,
    content: {
      eyebrow: "Let's Connect",
      heading: "Let's Create Something Meaningful Together.",
      description:
        "I'm open to learning opportunities, meaningful collaborations, and connecting with people who are passionate about technology.",
      github: "https://github.com/asadbarak117-droid",
      linkedin: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    },
  },

  {
    sectionKey: "footer",
    title: "About Footer",
    sortOrder: 10,
    content: {
      copyright: "Neda Barakzai. All rights reserved.",
      credit: "Designed & Developed with passion.",
    },
  },
];

// ------------------------------------------------------
// HELPERS
// ------------------------------------------------------

function getData(response) {
  return response?.data?.data ?? response?.data ?? response ?? {};
}

function parseContent(value) {
  if (!value) return {};
  if (typeof value === "object") return value;

  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepMerge(defaultValue, savedValue) {
  if (
    !defaultValue ||
    typeof defaultValue !== "object" ||
    Array.isArray(defaultValue)
  ) {
    return savedValue === undefined ? clone(defaultValue) : savedValue;
  }

  const result = { ...defaultValue };

  if (!savedValue || typeof savedValue !== "object") {
    return result;
  }

  for (const key of Object.keys(savedValue)) {
    if (
      defaultValue[key] &&
      typeof defaultValue[key] === "object" &&
      !Array.isArray(defaultValue[key]) &&
      savedValue[key] &&
      typeof savedValue[key] === "object" &&
      !Array.isArray(savedValue[key])
    ) {
      result[key] = deepMerge(defaultValue[key], savedValue[key]);
    } else {
      result[key] = savedValue[key];
    }
  }

  return result;
}

function labelFromKey(key = "") {
  return String(key)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getSectionIcon(key) {
  const icons = {
    hero: UserRound,
    education: GraduationCap,
    journey: Code2,
    skills: Monitor,
    projects: BriefcaseBusiness,
    languages: Languages,
    interests: Heart,
    goals: Target,
    contact: Mail,
    footer: PanelsTopLeft,
  };

  return icons[key] || PanelsTopLeft;
}

function getItemCount(content) {
  if (!content || typeof content !== "object") return 0;

  return Object.values(content).reduce((total, value) => {
    if (Array.isArray(value)) return total + value.length;
    return total;
  }, 0);
}

function isVisibleValue(value) {
  if (value === undefined || value === null) return true;

  return !(
    value === false ||
    value === 0 ||
    value === "0" ||
    value === "false"
  );
}

// ------------------------------------------------------
// CREATE NEW ARRAY ITEM
// ------------------------------------------------------

function createItemTemplate(
  key,
  currentArray = [],
  sectionKey = "",
  path = [],
) {
  const first = currentArray[0];
  const nextNumber = String(currentArray.length + 1).padStart(2, "0");

  // PROJECTS
  if (sectionKey === "projects" && path.join(".") === "items") {
    return {
      icon: "BriefcaseBusiness",
      title: "New Project",
      number: nextNumber,
      category: "WEB DEVELOPMENT PROJECT",
      description: "",
      technologies: ["React", "JavaScript", "Node.js"],
      link: "",
      color: "#A6C8E2",
    };
  }

  // TECHNOLOGIES
  if (path[path.length - 1] === "technologies") {
    return "New Technology";
  }

  // SKILLS
  if (path[path.length - 1] === "skills") {
    return "New Skill";
  }

  // LANGUAGES
  if (sectionKey === "languages" && path.join(".") === "languages") {
    return {
      language: "New Language",
      level: "Beginner",
    };
  }

  // STATS
  if (path[path.length - 1] === "stats") {
    return {
      value: "New",
      label: "New Label",
    };
  }

  // SKILL GROUPS
  if (sectionKey === "skills" && path.join(".") === "groups") {
    return {
      title: "New Skill Group",
      icon: "Code2",
      number: nextNumber,
      color: "#A6C8E2",
      skills: ["New Skill"],
    };
  }

  // EDUCATION
  if (sectionKey === "education" && path.join(".") === "items") {
    return {
      date: "CURRENT",
      title: "New Education",
      place: "Institution Name",
      description: "",
      status: "In Progress",
      icon: "GraduationCap",
      number: nextNumber,
    };
  }

  // JOURNEY
  if (sectionKey === "journey" && path.join(".") === "items") {
    return {
      title: "New Development Stage",
      technologies: "",
      description: "",
      icon: "Code2",
      color: "#A6C8E2",
      number: nextNumber,
    };
  }

  // INTERESTS
  if (sectionKey === "interests" && path.join(".") === "items") {
    return {
      title: "New Interest",
      icon: "Lightbulb",
    };
  }

  // CAREER GOALS
  if (sectionKey === "goals" && path.join(".") === "items") {
    return {
      icon: "Target",
      title: "New Goal",
      description: "",
      number: nextNumber,
    };
  }

  // DEFAULT STRING / NUMBER / BOOLEAN
  if (typeof first === "string") return "New Item";
  if (typeof first === "number") return 0;
  if (typeof first === "boolean") return false;

  // GENERAL OBJECT TEMPLATE
  return {
    title: "New Item",
    description: "",
    icon: "Code2",
    number: nextNumber,
  };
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

  const key = path[path.length - 1];

  if (Array.isArray(current)) {
    current.splice(key, 1);
  } else {
    delete current[key];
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

export default function AboutManagement() {
  const [pageId, setPageId] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [search, setSearch] = useState("");

  const [editingSection, setEditingSection] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formData, setFormData] = useState({});

  // ----------------------------------------------------
  // LOAD OR CREATE ABOUT PAGE
  // ----------------------------------------------------

  const loadSections = useCallback(async () => {
    setLoading(true);
    setNotice(null);

    try {
      const pagesResponse = await apiRequest("/admin/pages");
      const pagesData = getData(pagesResponse);

      const pages = pagesData.pages || [];

      let aboutPage = pages.find(
        (page) => String(page.slug).toLowerCase() === "about",
      );

      // Create About page if it does not exist.
      if (!aboutPage) {
        const createdResponse = await apiRequest("/admin/pages", {
          method: "POST",
          body: JSON.stringify({
            slug: "about",
            title: "About",
            metaTitle: "About | Neda",
            metaDescription:
              "Learn more about my education, development journey, skills, projects and goals.",
            isPublished: true,
          }),
        });

        const createdData = getData(createdResponse);

        aboutPage = createdData.page || createdData.data?.page || createdData;

        if (!aboutPage?.id) {
          const refreshedResponse = await apiRequest("/admin/pages");
          const refreshedData = getData(refreshedResponse);

          aboutPage = (refreshedData.pages || []).find(
            (page) => String(page.slug).toLowerCase() === "about",
          );
        }
      }

      if (!aboutPage?.id) {
        throw new Error("Could not find or create the About page.");
      }

      setPageId(aboutPage.id);

      // Load all page sections.
      const sectionsResponse = await apiRequest("/admin/page-sections");
      const sectionsData = getData(sectionsResponse);

      const allSections =
        sectionsData.pageSections || sectionsData.sections || [];

      let aboutSections = allSections.filter(
        (section) => String(section.page_id) === String(aboutPage.id),
      );

      // Create missing About sections.
      const existingKeys = new Set(
        aboutSections.map((section) => section.section_key),
      );

      const missingSections = DEFAULT_SECTIONS.filter(
        (section) => !existingKeys.has(section.sectionKey),
      );

      for (const section of missingSections) {
        await apiRequest("/admin/page-sections", {
          method: "POST",
          body: JSON.stringify({
            pageId: aboutPage.id,
            sectionKey: section.sectionKey,
            title: section.title,
            content: section.content,
            designSettings: {},
            isVisible: true,
            sortOrder: section.sortOrder,
          }),
        });
      }

      // Reload after creating missing sections.
      if (missingSections.length > 0) {
        const refreshedResponse = await apiRequest("/admin/page-sections");
        const refreshedData = getData(refreshedResponse);

        const refreshedSections =
          refreshedData.pageSections || refreshedData.sections || [];

        aboutSections = refreshedSections.filter(
          (section) => String(section.page_id) === String(aboutPage.id),
        );
      }

      const defaultMap = new Map(
        DEFAULT_SECTIONS.map((section) => [section.sectionKey, section]),
      );

      const mapped = aboutSections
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
            isVisible: isVisibleValue(section.is_visible),
            sortOrder: Number(section.sort_order || 0),
          };
        })
        .sort((a, b) => a.sortOrder - b.sortOrder);

      setSections(mapped);
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not load About page.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSections();
  }, [loadSections]);

  // ----------------------------------------------------
  // SAVE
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
      setFormTitle("");
      setFormData({});

      setNotice({
        type: "success",
        message: "About section saved successfully.",
      });
    } catch (error) {
      setNotice({
        type: "error",
        message: error.message || "Could not save section.",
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
  // REORDER
  // ----------------------------------------------------

  const moveSection = async (index, direction) => {
    const target = index + direction;

    if (target < 0 || target >= sections.length) return;

    const updated = [...sections];

    [updated[index], updated[target]] = [updated[target], updated[index]];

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
  // DELETE
  // ----------------------------------------------------

  const deleteSection = async (section) => {
    if (
      !window.confirm(`Are you sure you want to delete "${section.title}"?`)
    ) {
      return;
    }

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
        message: error.message || "Could not delete section.",
      });
    }
  };

  // ----------------------------------------------------
  // EDITOR
  // ----------------------------------------------------

  const openEditor = (section) => {
    setEditingSection(section);
    setFormTitle(section.title);
    setFormData(clone(section.content));
  };

  const closeEditor = () => {
    if (saving) return;

    setEditingSection(null);
    setFormTitle("");
    setFormData({});
  };

  // ----------------------------------------------------
  // DYNAMIC FIELD EDITOR
  // ----------------------------------------------------

  const renderEditorField = (value, path, label, depth = 0) => {
    const pathKey = path.join(".");
    const isArray = Array.isArray(value);
    const isObject = value !== null && typeof value === "object" && !isArray;

    // ARRAY FIELD
    if (isArray) {
      return (
        <div
          key={pathKey}
          className="rounded-2xl border border-[#263746]/10 bg-[#F8F7F2] p-4"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Database size={17} className="text-[#619DC6]" />

              <span className="font-bold">{label}</span>

              <span className="rounded-full bg-[#A6C8E2]/40 px-2 py-1 text-xs font-bold">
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
                    createItemTemplate(
                      label,
                      value,
                      editingSection?.sectionKey,
                      path,
                    ),
                  ),
                )
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#F4BAA3] px-3 py-2 text-xs font-bold"
            >
              <Plus size={15} />
              Add item
            </button>
          </div>

          <div className="space-y-3">
            {value.map((item, index) => (
              <div
                key={`${pathKey}-${index}`}
                className="rounded-xl border border-[#263746]/10 bg-white p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-[#87949D]">
                    {label} #{index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((current) =>
                        removeNestedValue(current, [...path, index]),
                      )
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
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

    // OBJECT FIELD
    if (isObject) {
      return (
        <div
          key={pathKey}
          className="space-y-4 rounded-xl border border-[#263746]/10 bg-white p-4"
        >
          {Object.entries(value).map(([key, child]) =>
            renderEditorField(
              child,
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

    // BOOLEAN FIELD
    if (typeof value === "boolean") {
      return (
        <label
          key={pathKey}
          className="flex cursor-pointer items-center justify-between rounded-xl border border-[#263746]/10 bg-white p-4"
        >
          <span className="text-sm font-semibold">{label}</span>

          <input
            type="checkbox"
            checked={value}
            onChange={(event) => updateValue(event.target.checked)}
            className="h-5 w-5 accent-[#619DC6]"
          />
        </label>
      );
    }

    const longText =
      typeof value === "string" &&
      (value.length > 90 ||
        /description|paragraph|heading|copyright|note/i.test(label));

    // TEXT FIELD
    return (
      <div key={pathKey} className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#657786]">
          {label}
        </label>

        {longText ? (
          <textarea
            value={value ?? ""}
            onChange={(event) => updateValue(event.target.value)}
            rows={4}
            className="w-full resize-y rounded-xl border border-[#263746]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#619DC6] focus:ring-2 focus:ring-[#619DC6]/15"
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
            className="w-full rounded-xl border border-[#263746]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#619DC6] focus:ring-2 focus:ring-[#619DC6]/15"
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

    return sections.filter(
      (section) =>
        section.title.toLowerCase().includes(query) ||
        section.sectionKey.toLowerCase().includes(query),
    );
  }, [sections, search]);

  // ----------------------------------------------------
  // LOADING
  // ----------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoaderCircle size={38} className="animate-spin text-[#619DC6]" />

        <p className="text-sm font-semibold text-[#657786]">
          Loading About Management...
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // MAIN VIEW
  // ----------------------------------------------------

  return (
    <div className="min-h-screen space-y-7 pb-12 text-[#263746]">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[#619DC6]">
            <UserRound size={16} />
            Website Content
          </div>

          <h1 className="text-3xl font-black sm:text-4xl">
            About Management
            <span className="text-[#619DC6]">.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657786]">
            Manage your biography, education, development journey, technical
            skills, projects, interests and career goals.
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
            <AlertCircle size={19} />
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
        <SummaryCard
          label="Total Sections"
          value={sections.length}
          detail="About page sections"
          icon={PanelsTopLeft}
          background={C.cream}
        />

        <SummaryCard
          label="Visible Sections"
          value={sections.filter((item) => item.isVisible).length}
          detail="Currently enabled"
          icon={Eye}
          background="#E8F4EC"
        />

        <SummaryCard
          label="Hidden Sections"
          value={sections.filter((item) => !item.isVisible).length}
          detail="Currently disabled"
          icon={EyeOff}
          background="#FCEDE8"
        />

        <SummaryCard
          label="Content Items"
          value={sections.reduce(
            (total, section) => total + getItemCount(section.content),
            0,
          )}
          detail="Lists and content items"
          icon={Database}
          background="#E7F0F6"
        />
      </div>

      {/* SECTION LIST */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black">About Page Sections</h2>

          <p className="mt-1 text-sm text-[#657786]">
            Edit and manage each section of your About page.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#87949D]"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search sections..."
            className="w-full rounded-xl border border-[#263746]/15 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#619DC6]"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredSections.map((section) => {
          const Icon = getSectionIcon(section.sectionKey);
          const originalIndex = sections.indexOf(section);

          return (
            <div
              key={section.id}
              className="overflow-hidden rounded-2xl border border-[#263746]/10 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F4F0E2] text-[#619DC6]">
                    <Icon size={25} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-black">{section.title}</h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${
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
                  <ActionButton
                    title="Move up"
                    disabled={originalIndex === 0}
                    onClick={() => moveSection(originalIndex, -1)}
                  >
                    <ChevronUp size={17} />
                  </ActionButton>

                  <ActionButton
                    title="Move down"
                    disabled={originalIndex === sections.length - 1}
                    onClick={() => moveSection(originalIndex, 1)}
                  >
                    <ChevronDown size={17} />
                  </ActionButton>

                  <ActionButton
                    title={section.isVisible ? "Hide" : "Show"}
                    onClick={() => toggleVisibility(section)}
                  >
                    {section.isVisible ? (
                      <Eye size={17} />
                    ) : (
                      <EyeOff size={17} />
                    )}
                  </ActionButton>

                  <button
                    type="button"
                    onClick={() => openEditor(section)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F4BAA3] px-4 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <ActionButton
                    title="Delete section"
                    danger
                    onClick={() => deleteSection(section)}
                  >
                    <Trash2 size={17} />
                  </ActionButton>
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
            <Search size={30} className="mx-auto text-[#619DC6]" />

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
            <div className="flex items-center justify-between border-b border-[#263746]/10 bg-white px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-[#F4F0E2] p-3 text-[#619DC6]">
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
                    Update your About page content.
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

            <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
              <div className="rounded-2xl border border-[#263746]/10 bg-white p-4">
                <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#657786]">
                  Section Display Name
                </label>

                <input
                  value={formTitle}
                  onChange={(event) => setFormTitle(event.target.value)}
                  className="w-full rounded-xl border border-[#263746]/15 px-4 py-3 text-sm font-bold outline-none focus:border-[#619DC6]"
                />
              </div>

              <div className="flex items-center gap-2">
                <Pencil size={18} className="text-[#619DC6]" />
                <h3 className="font-black">Section Content</h3>
              </div>

              {Object.entries(formData).map(([key, value]) =>
                renderEditorField(value, [key], labelFromKey(key)),
              )}
            </div>

            <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#263746]/10 bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-xs text-[#87949D]">
                Changes are saved to your database.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  disabled={saving}
                  className="rounded-xl border border-[#263746]/15 px-5 py-3 text-sm font-bold hover:bg-[#F4F0E2]"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={saveSection}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#263746] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#619DC6] disabled:cursor-not-allowed disabled:opacity-60"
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
}

// ------------------------------------------------------
// SMALL COMPONENTS
// ------------------------------------------------------

function SummaryCard({ label, value, detail, icon: Icon, background }) {
  return (
    <div className="rounded-2xl border border-[#263746]/10 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#657786]">{label}</span>

        <div
          className="rounded-xl p-3"
          style={{ backgroundColor: background, color: C.blue }}
        >
          <Icon size={20} />
        </div>
      </div>

      <p className="text-3xl font-black">{value}</p>
      <p className="mt-1 text-xs text-[#87949D]">{detail}</p>
    </div>
  );
}

function ActionButton({ children, title, disabled, danger, onClick }) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg border p-2.5 transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger
          ? "border-red-100 text-red-500 hover:bg-red-50"
          : "border-[#263746]/10 hover:bg-[#F4F0E2]"
      }`}
    >
      {children}
    </button>
  );
}
