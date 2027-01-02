import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  FolderKanban,
  Pencil,
  Trash2,
  X,
  Save,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Star,
  RefreshCw,
  Globe,
  DollarSign,
  Image,
  ExternalLink,
} from "lucide-react";
import { apiRequest } from "../lib/api";

/* Helpers */
function getResponseData(response) {
  const body = response?.data ?? response;
  return body?.data ?? body ?? {};
}

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
}

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeUrl(value) {
  const url = String(value || "").trim();
  if (!url) return "";
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

const emptyProjectForm = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  technologies: "",
  liveDemoUrl: "",
  githubUrl: "",
  status: "draft",
  isFeatured: false,
  sortOrder: 0,
};

const emptyDesignForm = {
  title: "",
  slug: "",
  category: "",
  description: "",
  price: "0",
  currency: "USD",
  imageUrl: "",
  features: "",
  status: "draft",
  sortOrder: 0,
};

function getDesignImage(design) {
  return design.imageUrl || design.image_url || design.image || "";
}

function getDesignFeatures(design) {
  if (Array.isArray(design.features)) return design.features;

  if (typeof design.features === "string") {
    try {
      const parsed = JSON.parse(design.features);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return design.features
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }

  return [];
}

function getProjectLiveUrl(project) {
  return (
    project.live_url ||
    project.liveUrl ||
    project.live_demo_url ||
    project.liveDemoUrl ||
    project.demo_url ||
    project.demoUrl ||
    ""
  );
}

function getProjectGithubUrl(project) {
  return (
    project.repository_url ||
    project.repositoryUrl ||
    project.github_url ||
    project.githubUrl ||
    project.github ||
    ""
  );
}

export default function ProjectsManagement() {
  const [activeTab, setActiveTab] = useState("projects");

  // Projects
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectSaving, setProjectSaving] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState(null);
  const [projectSearch, setProjectSearch] = useState("");
  const [projectStatusFilter, setProjectStatusFilter] = useState("all");
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState(emptyProjectForm);

  // Website designs
  const [designs, setDesigns] = useState([]);
  const [designsLoading, setDesignsLoading] = useState(false);
  const [designSaving, setDesignSaving] = useState(false);
  const [deletingDesignId, setDeletingDesignId] = useState(null);
  const [designSearch, setDesignSearch] = useState("");
  const [designStatusFilter, setDesignStatusFilter] = useState("all");
  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [editingDesignId, setEditingDesignId] = useState(null);
  const [designForm, setDesignForm] = useState(emptyDesignForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* Load projects */
  async function loadProjects() {
    try {
      setProjectsLoading(true);
      setError("");

      const response = await apiRequest("/admin/projects");
      const data = getResponseData(response);

      setProjects(
        Array.isArray(data.projects)
          ? data.projects
          : Array.isArray(data)
            ? data
            : [],
      );
    } catch (err) {
      console.error("Projects loading error:", err);
      setError(getErrorMessage(err));
    } finally {
      setProjectsLoading(false);
    }
  }

  /* Load website designs */
  async function loadDesigns() {
    try {
      setDesignsLoading(true);
      setError("");

      const response = await apiRequest("/admin/projects/pricing");
      const data = getResponseData(response);

      setDesigns(
        Array.isArray(data.designs)
          ? data.designs
          : Array.isArray(data)
            ? data
            : [],
      );
    } catch (err) {
      console.error("Website designs loading error:", err);
      setError(getErrorMessage(err));
    } finally {
      setDesignsLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (activeTab === "designs" && designs.length === 0) {
      loadDesigns();
    }
  }, [activeTab]);

  /* Project form */
  function updateProjectForm(field, value) {
    setProjectForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function openCreateProject() {
    setEditingProjectId(null);
    setProjectForm({
      ...emptyProjectForm,
      sortOrder: projects.length + 1,
    });
    setError("");
    setSuccess("");
    setProjectModalOpen(true);
  }

  function openEditProject(project) {
    setEditingProjectId(project.id);

    setProjectForm({
      title: project.title || "",
      slug: project.slug || "",
      summary: project.summary || "",
      description: project.description || "",

      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : typeof project.technologies === "string"
          ? project.technologies
          : "",

      // Read all supported API field names.
      liveDemoUrl: getProjectLiveUrl(project),
      githubUrl: getProjectGithubUrl(project),

      status: project.status || "draft",
      isFeatured: Boolean(project.is_featured ?? project.isFeatured),
      sortOrder: Number(project.sort_order ?? project.sortOrder ?? 0),
    });

    setError("");
    setSuccess("");
    setProjectModalOpen(true);
  }

  function closeProjectModal() {
    if (projectSaving) return;

    setProjectModalOpen(false);
    setEditingProjectId(null);
    setProjectForm(emptyProjectForm);
  }

  /* Create / update project */

  async function handleProjectSubmit(event) {
    event.preventDefault();

    if (projectSaving) return;

    if (!projectForm.title.trim()) {
      setError("Project title is required.");
      return;
    }

    if (!projectForm.slug.trim()) {
      setError("Project slug is required.");
      return;
    }

    if (!projectForm.description.trim()) {
      setError("Project description is required.");
      return;
    }

    const liveUrl = normalizeUrl(projectForm.liveDemoUrl);
    const repositoryUrl = normalizeUrl(projectForm.githubUrl);

    const payload = {
      title: projectForm.title.trim(),
      slug: projectForm.slug.trim(),
      summary: projectForm.summary.trim(),
      description: projectForm.description.trim(),

      technologies: projectForm.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      liveUrl: liveUrl || null,
      repositoryUrl: repositoryUrl || null,

      status: projectForm.status,
      isFeatured: Boolean(projectForm.isFeatured),
      sortOrder: Number(projectForm.sortOrder) || 0,
    };

    // Diagnostic: check exactly what is being sent.
    console.log("PROJECT PAYLOAD:", payload);

    try {
      setProjectSaving(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingProjectId);

      const response = await apiRequest(
        isEditing ? `/admin/projects/${editingProjectId}` : "/admin/projects",
        {
          method: isEditing ? "PATCH" : "POST",
          body: JSON.stringify(payload),
        },
      );

      console.log("PROJECT SAVE RESPONSE:", response);

      setSuccess(
        isEditing
          ? "Project updated successfully."
          : "Project created successfully.",
      );

      await loadProjects();

      setProjectModalOpen(false);
      setEditingProjectId(null);
      setProjectForm({ ...emptyProjectForm });
    } catch (err) {
      console.error("Project save error:", err);
      setError(getErrorMessage(err));
    } finally {
      setProjectSaving(false);
    }
  }

  /* Delete project */
  async function handleDeleteProject(project) {
    if (
      !window.confirm(`Are you sure you want to delete "${project.title}"?`)
    ) {
      return;
    }

    try {
      setDeletingProjectId(project.id);
      setError("");
      setSuccess("");

      await apiRequest(`/admin/projects/${project.id}`, {
        method: "DELETE",
      });

      setProjects((previous) =>
        previous.filter((item) => String(item.id) !== String(project.id)),
      );

      setSuccess("Project deleted successfully.");
    } catch (err) {
      console.error("Project delete error:", err);
      setError(getErrorMessage(err));
    } finally {
      setDeletingProjectId(null);
    }
  }

  /* Website design form */
  function updateDesignForm(field, value) {
    setDesignForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function openCreateDesign() {
    setEditingDesignId(null);
    setDesignForm({
      ...emptyDesignForm,
      sortOrder: designs.length + 1,
    });
    setError("");
    setSuccess("");
    setDesignModalOpen(true);
  }

  function openEditDesign(design) {
    setEditingDesignId(design.id);

    setDesignForm({
      title: design.title || "",
      slug: design.slug || "",
      category: design.category || "",
      description: design.description || "",
      price: String(design.price ?? 0),
      currency: design.currency || "USD",
      imageUrl: getDesignImage(design),
      features: getDesignFeatures(design).join(", "),
      status: design.status || "draft",
      sortOrder: Number(design.sortOrder ?? design.sort_order ?? 0),
    });

    setError("");
    setSuccess("");
    setDesignModalOpen(true);
  }

  function closeDesignModal() {
    if (designSaving) return;

    setDesignModalOpen(false);
    setEditingDesignId(null);
    setDesignForm(emptyDesignForm);
  }

  /* Create / update website design */
  async function handleDesignSubmit(event) {
    event.preventDefault();

    if (designSaving) return;

    if (!designForm.title.trim()) {
      return setError("Website design title is required.");
    }

    if (!designForm.slug.trim()) {
      return setError("Website design slug is required.");
    }

    if (!designForm.category.trim()) {
      return setError("Category is required.");
    }

    if (!designForm.description.trim()) {
      return setError("Description is required.");
    }

    const price = Number(designForm.price);

    if (!Number.isFinite(price) || price < 0) {
      return setError("Please enter a valid price.");
    }

    const payload = {
      title: designForm.title.trim(),
      slug: designForm.slug.trim(),
      category: designForm.category.trim(),
      description: designForm.description.trim(),
      price,
      currency: designForm.currency.trim() || "USD",
      imageUrl: designForm.imageUrl.trim() || null,

      features: designForm.features
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      status: designForm.status,
      sortOrder: Number(designForm.sortOrder) || 0,
    };

    try {
      setDesignSaving(true);
      setError("");
      setSuccess("");

      if (editingDesignId) {
        await apiRequest(`/admin/projects/pricing/${editingDesignId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });

        setSuccess("Website design updated successfully.");
      } else {
        await apiRequest("/admin/projects/pricing", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        setSuccess("Website design created successfully.");
      }

      setDesignModalOpen(false);
      setEditingDesignId(null);
      setDesignForm(emptyDesignForm);

      await loadDesigns();
    } catch (err) {
      console.error("Website design save error:", err);
      setError(getErrorMessage(err));
    } finally {
      setDesignSaving(false);
    }
  }

  /* Delete website design */
  async function handleDeleteDesign(design) {
    if (!window.confirm(`Are you sure you want to delete "${design.title}"?`)) {
      return;
    }

    try {
      setDeletingDesignId(design.id);
      setError("");
      setSuccess("");

      await apiRequest(`/admin/projects/pricing/${design.id}`, {
        method: "DELETE",
      });

      setDesigns((previous) =>
        previous.filter((item) => String(item.id) !== String(design.id)),
      );

      setSuccess("Website design deleted successfully.");
    } catch (err) {
      console.error("Website design delete error:", err);
      setError(getErrorMessage(err));
    } finally {
      setDeletingDesignId(null);
    }
  }

  /* Search and filters */
  const filteredProjects = projects.filter((project) => {
    const text = [
      project.title,
      project.slug,
      project.summary,
      project.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      text.includes(projectSearch.toLowerCase()) &&
      (projectStatusFilter === "all" || project.status === projectStatusFilter)
    );
  });

  const filteredDesigns = designs.filter((design) => {
    const text = [
      design.title,
      design.slug,
      design.category,
      design.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      text.includes(designSearch.toLowerCase()) &&
      (designStatusFilter === "all" || design.status === designStatusFilter)
    );
  });

  const projectPublished = projects.filter(
    (item) => item.status === "published",
  ).length;

  const projectDrafts = projects.filter(
    (item) => item.status === "draft",
  ).length;

  const designPublished = designs.filter(
    (item) => item.status === "published",
  ).length;

  const designDrafts = designs.filter((item) => item.status === "draft").length;

  /* Notifications */
  function renderNotification() {
    return (
      <>
        {error && (
          <div className="pm-alert pm-error">
            <AlertCircle size={18} />
            <span>{error}</span>
            <button type="button" onClick={() => setError("")}>
              <X size={17} />
            </button>
          </div>
        )}

        {success && (
          <div className="pm-alert pm-success">
            <CheckCircle2 size={18} />
            <span>{success}</span>
            <button type="button" onClick={() => setSuccess("")}>
              <X size={17} />
            </button>
          </div>
        )}
      </>
    );
  }

  /* Statistics */
  function renderStats(items, published, drafts, label) {
    return (
      <div className="pm-stats">
        <div className="pm-stat">
          <div className="pm-stat-icon">
            <FolderKanban size={22} />
          </div>
          <div>
            <span>Total {label}</span>
            <strong>{items.length}</strong>
          </div>
        </div>

        <div className="pm-stat">
          <div className="pm-stat-icon">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Published</span>
            <strong>{published}</strong>
          </div>
        </div>

        <div className="pm-stat">
          <div className="pm-stat-icon">
            <Pencil size={22} />
          </div>
          <div>
            <span>Drafts</span>
            <strong>{drafts}</strong>
          </div>
        </div>
      </div>
    );
  }

  /* Search toolbar */
  function renderToolbar(
    search,
    setSearch,
    filter,
    setFilter,
    onRefresh,
    loading,
  ) {
    return (
      <div className="pm-toolbar">
        <div className="pm-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="pm-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
          <option value="archived">Archived</option>
        </select>

        <button
          type="button"
          className="pm-button pm-refresh"
          onClick={onRefresh}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>
    );
  }

  function renderLoading(message) {
    return (
      <div className="pm-empty">
        <LoaderCircle size={34} className="pm-spin" />
        <p>{message}</p>
      </div>
    );
  }

  /* Projects tab */
  function renderProjectsTab() {
    return (
      <>
        <div className="pm-header">
          <div>
            <h1>My Projects</h1>
            <p>Create, edit and manage your portfolio projects.</p>
          </div>

          <button
            type="button"
            className="pm-primary"
            onClick={openCreateProject}
          >
            <Plus size={18} />
            Add New Project
          </button>
        </div>

        {renderStats(projects, projectPublished, projectDrafts, "Projects")}

        {renderToolbar(
          projectSearch,
          setProjectSearch,
          projectStatusFilter,
          setProjectStatusFilter,
          loadProjects,
          projectsLoading,
        )}

        {projectsLoading ? (
          renderLoading("Loading projects...")
        ) : filteredProjects.length === 0 ? (
          <div className="pm-empty">
            <FolderKanban size={42} />

            <h3>
              {projects.length === 0
                ? "No Projects Yet"
                : "No Matching Projects"}
            </h3>

            <p>
              {projects.length === 0
                ? "Create your first portfolio project."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          <div className="pm-grid">
            {filteredProjects.map((project, index) => {
              const technologies = Array.isArray(project.technologies)
                ? project.technologies
                : typeof project.technologies === "string"
                  ? project.technologies
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  : [];

              const featured = Boolean(
                project.is_featured ?? project.isFeatured,
              );

              // Read the actual database/API fields.
              const liveUrl = getProjectLiveUrl(project);
              const githubUrl = getProjectGithubUrl(project);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.03,
                  }}
                  className="pm-card"
                >
                  <div className="pm-card-top">
                    <div className="pm-icon">
                      <FolderKanban size={21} />
                    </div>

                    <span className={`pm-status ${project.status || "draft"}`}>
                      {project.status || "draft"}
                    </span>
                  </div>

                  <div className="pm-card-meta">
                    <span>Project #{index + 1}</span>

                    {featured && (
                      <span className="pm-featured">
                        <Star size={13} fill="currentColor" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3>{project.title}</h3>

                  <p>
                    {project.summary ||
                      project.description ||
                      "No project summary available."}
                  </p>

                  <div className="pm-slug">/{project.slug}</div>

                  {technologies.length > 0 && (
                    <div className="pm-tags">
                      {technologies.map((technology, i) => (
                        <span key={`${technology}-${i}`}>{technology}</span>
                      ))}
                    </div>
                  )}

                  {(liveUrl || githubUrl) && (
                    <div className="pm-project-links">
                      {liveUrl && (
                        <a
                          href={normalizeUrl(liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pm-project-link pm-live-link"
                        >
                          <ExternalLink size={15} />
                          Live Demo
                        </a>
                      )}

                      {githubUrl && (
                        <a
                          href={normalizeUrl(githubUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pm-project-link pm-github-link"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.6 5.23-5.08 5.5.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  )}

                  <div className="pm-actions">
                    <button
                      type="button"
                      className="pm-button pm-edit"
                      onClick={() => openEditProject(project)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="pm-button pm-delete"
                      onClick={() => handleDeleteProject(project)}
                      disabled={deletingProjectId === project.id}
                    >
                      {deletingProjectId === project.id ? (
                        <LoaderCircle size={15} className="pm-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </>
    );
  }

  /* Website designs tab */
  function renderDesignsTab() {
    return (
      <>
        <div className="pm-header">
          <div>
            <h1>Website Designs & Pricing</h1>
            <p>Manage website packages, images, features and prices.</p>
          </div>

          <button
            type="button"
            className="pm-primary"
            onClick={openCreateDesign}
          >
            <Plus size={18} />
            Add Website Design
          </button>
        </div>

        {renderStats(designs, designPublished, designDrafts, "Designs")}

        {renderToolbar(
          designSearch,
          setDesignSearch,
          designStatusFilter,
          setDesignStatusFilter,
          loadDesigns,
          designsLoading,
        )}

        {designsLoading ? (
          renderLoading("Loading website designs...")
        ) : filteredDesigns.length === 0 ? (
          <div className="pm-empty">
            <Globe size={42} />

            <h3>
              {designs.length === 0
                ? "No Website Designs Yet"
                : "No Matching Designs"}
            </h3>

            <p>
              {designs.length === 0
                ? "Add your first website package."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          <div className="pm-grid">
            {filteredDesigns.map((design, index) => {
              const features = getDesignFeatures(design);
              const imageUrl = getDesignImage(design);

              return (
                <motion.article
                  key={design.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.03,
                  }}
                  className="pm-card"
                >
                  {imageUrl ? (
                    <div className="pm-design-image">
                      <img
                        src={imageUrl}
                        alt={design.title}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  ) : (
                    <div className="pm-design-placeholder">
                      <Image size={32} />
                    </div>
                  )}

                  <div className="pm-card-top">
                    <div className="pm-icon">
                      <Globe size={21} />
                    </div>

                    <span className={`pm-status ${design.status || "draft"}`}>
                      {design.status || "draft"}
                    </span>
                  </div>

                  <div className="pm-card-meta">
                    <span>Website Design #{index + 1}</span>
                    <span className="pm-category">{design.category}</span>
                  </div>

                  <h3>{design.title}</h3>
                  <p>{design.description}</p>

                  <div className="pm-design-price">
                    <DollarSign size={19} />

                    <strong>
                      {Number(design.price || 0).toLocaleString()}
                    </strong>

                    <span>{design.currency || "USD"}</span>
                  </div>

                  <div className="pm-slug">/{design.slug}</div>

                  {features.length > 0 && (
                    <div className="pm-tags">
                      {features.map((feature, i) => (
                        <span key={`${feature}-${i}`}>{feature}</span>
                      ))}
                    </div>
                  )}

                  <div className="pm-actions">
                    <button
                      type="button"
                      className="pm-button pm-edit"
                      onClick={() => openEditDesign(design)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="pm-button pm-delete"
                      onClick={() => handleDeleteDesign(design)}
                      disabled={deletingDesignId === design.id}
                    >
                      {deletingDesignId === design.id ? (
                        <LoaderCircle size={15} className="pm-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </>
    );
  }

  /* Project modal */
  function renderProjectModal() {
    if (!projectModalOpen) return null;

    return (
      <div
        className="pm-overlay"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            closeProjectModal();
          }
        }}
      >
        <div className="pm-modal">
          <div className="pm-modal-header">
            <h2>{editingProjectId ? "Edit Project" : "Create New Project"}</h2>

            <button
              type="button"
              className="pm-close"
              onClick={closeProjectModal}
              disabled={projectSaving}
            >
              <X size={19} />
            </button>
          </div>

          <form className="pm-form" onSubmit={handleProjectSubmit}>
            {error && (
              <div className="pm-alert pm-error">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            <div className="pm-form-grid">
              <div className="pm-field full">
                <label>Project Title *</label>

                <input
                  value={projectForm.title}
                  onChange={(event) => {
                    const title = event.target.value;

                    setProjectForm((previous) => ({
                      ...previous,
                      title,
                      slug: editingProjectId
                        ? previous.slug
                        : createSlug(title),
                    }));
                  }}
                  placeholder="e.g. Beauty Online Shop"
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Project Slug *</label>

                <input
                  value={projectForm.slug}
                  onChange={(event) =>
                    updateProjectForm("slug", createSlug(event.target.value))
                  }
                  placeholder="beauty-online-shop"
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Short Summary</label>

                <textarea
                  rows={3}
                  value={projectForm.summary}
                  onChange={(event) =>
                    updateProjectForm("summary", event.target.value)
                  }
                />
              </div>

              <div className="pm-field full">
                <label>Full Description *</label>

                <textarea
                  rows={5}
                  value={projectForm.description}
                  onChange={(event) =>
                    updateProjectForm("description", event.target.value)
                  }
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Technologies</label>

                <input
                  value={projectForm.technologies}
                  onChange={(event) =>
                    updateProjectForm("technologies", event.target.value)
                  }
                  placeholder="React, Node.js, PostgreSQL"
                />

                <small>Separate technologies with commas.</small>
              </div>

              <div className="pm-field full">
                <label>Live Demo URL</label>

                <input
                  type="url"
                  value={projectForm.liveDemoUrl}
                  onChange={(event) =>
                    updateProjectForm("liveDemoUrl", event.target.value)
                  }
                  placeholder="https://your-project.vercel.app"
                />

                <small>
                  Public website link where visitors can try your project.
                </small>
              </div>

              <div className="pm-field full">
                <label>GitHub Repository URL</label>

                <input
                  type="url"
                  value={projectForm.githubUrl}
                  onChange={(event) =>
                    updateProjectForm("githubUrl", event.target.value)
                  }
                  placeholder="https://github.com/username/project"
                />

                <small>Link to the source code repository.</small>
              </div>

              <div className="pm-field">
                <label>Publication Status</label>

                <select
                  value={projectForm.status}
                  onChange={(event) =>
                    updateProjectForm("status", event.target.value)
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div className="pm-field">
                <label>Display Order</label>

                <input
                  type="number"
                  min="0"
                  value={projectForm.sortOrder}
                  onChange={(event) =>
                    updateProjectForm("sortOrder", event.target.value)
                  }
                />
              </div>

              <div className="pm-field full">
                <label className="pm-checkbox">
                  <input
                    type="checkbox"
                    checked={projectForm.isFeatured}
                    onChange={(event) =>
                      updateProjectForm("isFeatured", event.target.checked)
                    }
                  />
                  <Star size={16} />
                  Show this project as Featured
                </label>
              </div>
            </div>

            <div className="pm-form-actions">
              <button
                type="button"
                className="pm-button pm-cancel"
                onClick={closeProjectModal}
                disabled={projectSaving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="pm-button pm-save"
                disabled={projectSaving}
              >
                {projectSaving ? (
                  <LoaderCircle size={17} className="pm-spin" />
                ) : (
                  <Save size={17} />
                )}

                {editingProjectId ? "Update Project" : "Create Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  /* Website design modal */
  function renderDesignModal() {
    if (!designModalOpen) return null;

    return (
      <div
        className="pm-overlay"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            closeDesignModal();
          }
        }}
      >
        <div className="pm-modal">
          <div className="pm-modal-header">
            <h2>
              {editingDesignId
                ? "Edit Website Design"
                : "Create Website Design"}
            </h2>

            <button
              type="button"
              className="pm-close"
              onClick={closeDesignModal}
              disabled={designSaving}
            >
              <X size={19} />
            </button>
          </div>

          <form className="pm-form" onSubmit={handleDesignSubmit}>
            {error && (
              <div className="pm-alert pm-error">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            <div className="pm-form-grid">
              <div className="pm-field full">
                <label>Website Design Title *</label>

                <input
                  value={designForm.title}
                  onChange={(event) => {
                    const title = event.target.value;

                    setDesignForm((previous) => ({
                      ...previous,
                      title,
                      slug: editingDesignId ? previous.slug : createSlug(title),
                    }));
                  }}
                  placeholder="e.g. Business Website"
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Slug *</label>

                <input
                  value={designForm.slug}
                  onChange={(event) =>
                    updateDesignForm("slug", createSlug(event.target.value))
                  }
                  placeholder="business-website"
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Category *</label>

                <input
                  value={designForm.category}
                  onChange={(event) =>
                    updateDesignForm("category", event.target.value)
                  }
                  placeholder="Corporate Website"
                  required
                />
              </div>

              <div className="pm-field full">
                <label>Description *</label>

                <textarea
                  rows={4}
                  value={designForm.description}
                  onChange={(event) =>
                    updateDesignForm("description", event.target.value)
                  }
                  placeholder="Describe this website package..."
                  required
                />
              </div>

              <div className="pm-field">
                <label>Price *</label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={designForm.price}
                  onChange={(event) =>
                    updateDesignForm("price", event.target.value)
                  }
                  required
                />
              </div>

              <div className="pm-field">
                <label>Currency</label>

                <select
                  value={designForm.currency}
                  onChange={(event) =>
                    updateDesignForm("currency", event.target.value)
                  }
                >
                  <option value="USD">USD ($)</option>
                  <option value="AFN">AFN (؋)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <div className="pm-field full">
                <label>Image URL</label>

                <input
                  type="url"
                  value={designForm.imageUrl}
                  onChange={(event) =>
                    updateDesignForm("imageUrl", event.target.value)
                  }
                  placeholder="https://images.unsplash.com/..."
                />

                <small>Paste a public image URL for this website design.</small>
              </div>

              {designForm.imageUrl && (
                <div className="pm-field full">
                  <label>Image Preview</label>

                  <img
                    className="pm-image-preview"
                    src={designForm.imageUrl}
                    alt="Website design preview"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div className="pm-field full">
                <label>Features</label>

                <textarea
                  rows={3}
                  value={designForm.features}
                  onChange={(event) =>
                    updateDesignForm("features", event.target.value)
                  }
                  placeholder="Responsive Design, Contact Form, Modern UI"
                />

                <small>Separate features with commas.</small>
              </div>

              <div className="pm-field">
                <label>Publication Status</label>

                <select
                  value={designForm.status}
                  onChange={(event) =>
                    updateDesignForm("status", event.target.value)
                  }
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div className="pm-field">
                <label>Display Order</label>

                <input
                  type="number"
                  min="0"
                  value={designForm.sortOrder}
                  onChange={(event) =>
                    updateDesignForm("sortOrder", event.target.value)
                  }
                />
              </div>
            </div>

            <div className="pm-form-actions">
              <button
                type="button"
                className="pm-button pm-cancel"
                onClick={closeDesignModal}
                disabled={designSaving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="pm-button pm-save"
                disabled={designSaving}
              >
                {designSaving ? (
                  <LoaderCircle size={17} className="pm-spin" />
                ) : (
                  <Save size={17} />
                )}

                {editingDesignId ? "Update Design" : "Create Design"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pm-management">
      <style>{`
        .pm-management{min-width:0;padding:30px;color:#263746}
        .pm-tabs{display:flex;gap:10px;padding:7px;margin-bottom:28px;background:#F4F0E2;border-radius:12px;width:fit-content;max-width:100%;flex-wrap:wrap}
        .pm-tab{display:flex;align-items:center;gap:9px;padding:12px 17px;border:0;border-radius:9px;background:transparent;color:#526477;font-weight:800;font-size:13px;cursor:pointer;transition:.2s}
        .pm-tab.active{background:#263746;color:white;box-shadow:0 3px 10px #26374620}
        .pm-header{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:25px}
        .pm-header h1{font-size:27px;font-weight:900;margin:0}
        .pm-header p{margin:8px 0 0;color:#718096;font-size:13px}
        .pm-primary{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:13px 18px;border:0;border-radius:10px;background:#263746;color:white;font-weight:800;font-size:13px;cursor:pointer;transition:.2s}
        .pm-primary:hover{background:#619DC6}
        .pm-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-bottom:22px}
        .pm-stat{display:flex;align-items:center;gap:14px;padding:19px;background:white;border:1px solid #26374612;border-radius:14px}
        .pm-stat-icon{width:44px;height:44px;display:grid;place-items:center;flex-shrink:0;border-radius:11px;background:#F4F0E2;color:#619DC6}
        .pm-stat span{display:block;margin-bottom:4px;color:#718096;font-size:12px}
        .pm-stat strong{font-size:22px;font-weight:900}
        .pm-toolbar{display:flex;gap:11px;margin-bottom:22px;flex-wrap:wrap}
        .pm-search{position:relative;flex:1;min-width:190px}
        .pm-search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#94A3B8}
        .pm-search input,.pm-filter{width:100%;height:45px;border:1px solid #E2E8F0;border-radius:9px;background:white;color:#263746;outline:none;font-size:13px}
        .pm-search input{padding:0 13px 0 42px}
        .pm-filter{width:155px;padding:0 12px}
        .pm-search input:focus,.pm-filter:focus,.pm-form input:focus,.pm-form textarea:focus,.pm-form select:focus{border-color:#619DC6;box-shadow:0 0 0 3px #619DC620}
        .pm-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 13px;border:0;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;transition:.2s}
        .pm-button:disabled{opacity:.5;cursor:not-allowed}
        .pm-refresh{height:45px;background:#E8F2FA;color:#3578A7}
        .pm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
        .pm-card{min-width:0;padding:21px;background:white;border:1px solid #26374612;border-radius:15px;transition:.2s}
        .pm-card:hover{border-color:#619DC6;box-shadow:0 9px 28px #2637460c}
        .pm-card-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px}
        .pm-icon{width:42px;height:42px;display:grid;place-items:center;border-radius:11px;background:#F4F0E2;color:#619DC6}
        .pm-status{padding:6px 10px;border-radius:30px;font-size:10px;font-weight:800;text-transform:capitalize}
        .pm-status.published{background:#DCFCE7;color:#15803D}
        .pm-status.draft{background:#FEF3C7;color:#92400E}
        .pm-status.archived{background:#E2E8F0;color:#475569}
        .pm-card-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;color:#94A3B8;font-size:11px;flex-wrap:wrap}
        .pm-featured{display:inline-flex;align-items:center;gap:5px;color:#B7791F;font-weight:800}
        .pm-category{color:#619DC6;font-weight:700}
        .pm-card h3{margin:0 0 9px;font-size:18px;font-weight:900;overflow-wrap:anywhere}
        .pm-card>p{margin:0;color:#718096;font-size:12px;line-height:1.8;overflow-wrap:anywhere}
        .pm-slug{margin-top:12px;color:#619DC6;font-size:11px;overflow-wrap:anywhere}
        .pm-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:15px}
        .pm-tags span{padding:6px 9px;border-radius:20px;background:#F1F4F7;color:#526477;font-size:10px}
        .pm-project-links{display:flex;flex-wrap:wrap;gap:9px;margin-top:16px}
        .pm-project-link{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 13px;border-radius:8px;text-decoration:none;font-size:12px;font-weight:800;transition:.2s}
        .pm-live-link{background:#E8F2FA;color:#3578A7}
        .pm-live-link:hover{background:#619DC6;color:white}
        .pm-github-link{background:#263746;color:white}
        .pm-github-link:hover{background:#526477;color:white}
        .pm-actions{display:flex;gap:9px;padding-top:16px;margin-top:17px;border-top:1px solid #EDF0F3}
        .pm-edit{background:#E8F2FA;color:#3578A7}
        .pm-delete{background:#FEF2F2;color:#DC2626}
        .pm-design-image{width:100%;height:155px;overflow:hidden;border-radius:11px;margin-bottom:17px;background:#F1F4F7}
        .pm-design-image img{width:100%;height:100%;object-fit:cover}
        .pm-design-placeholder{height:110px;display:grid;place-items:center;background:#F4F0E2;color:#619DC6;border-radius:11px;margin-bottom:17px}
        .pm-design-price{display:flex;align-items:center;gap:7px;margin-top:15px;color:#619DC6}
        .pm-design-price strong{color:#263746;font-size:23px;font-weight:900}
        .pm-design-price span{font-size:12px;font-weight:800;color:#718096}
        .pm-empty{padding:55px 20px;text-align:center;background:white;border:1px dashed #CBD5E1;border-radius:15px;color:#718096}
        .pm-empty svg{margin:0 auto 12px;color:#619DC6}
        .pm-empty h3{color:#263746;font-size:17px;margin:0 0 8px}
        .pm-empty p{font-size:13px}
        .pm-alert{display:flex;align-items:center;gap:10px;padding:13px 15px;margin-bottom:18px;border-radius:9px;font-size:12px;overflow-wrap:anywhere}
        .pm-alert span{flex:1}
        .pm-alert button{display:grid;place-items:center;border:0;background:transparent;cursor:pointer;color:inherit}
        .pm-error{background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA}
        .pm-success{background:#F0FDF4;color:#15803D;border:1px solid #BBF7D0}
        .pm-overlay{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:18px;background:#17212dcc;overflow-y:auto}
        .pm-modal{width:100%;max-width:680px;max-height:92vh;overflow-y:auto;background:white;border-radius:17px;box-shadow:0 20px 70px #0003}
        .pm-modal-header{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:20px 24px;background:white;border-bottom:1px solid #E2E8F0}
        .pm-modal-header h2{margin:0;font-size:20px;font-weight:900}
        .pm-close{width:35px;height:35px;display:grid;place-items:center;border:0;border-radius:9px;background:#F1F5F9;color:#263746;cursor:pointer}
        .pm-form{padding:24px}
        .pm-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .pm-field{display:flex;flex-direction:column;gap:8px;min-width:0}
        .pm-field.full{grid-column:1/-1}
        .pm-field label{font-size:12px;font-weight:800;color:#526477}
        .pm-form input,.pm-form textarea,.pm-form select{width:100%;padding:12px;border:1px solid #DCE3EA;border-radius:9px;outline:none;background:white;color:#263746;font-size:13px;font-family:inherit}
        .pm-form textarea{min-height:85px;resize:vertical;line-height:1.7}
        .pm-field small{color:#94A3B8;font-size:11px}
        .pm-checkbox{display:flex;align-items:center;gap:9px;padding:12px;border-radius:9px;background:#F8FAFC}
        .pm-checkbox input{width:17px;height:17px;accent-color:#619DC6}
        .pm-image-preview{display:block;width:100%;max-height:190px;object-fit:cover;border-radius:10px;border:1px solid #E2E8F0}
        .pm-form-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:23px;padding-top:18px;border-top:1px solid #E2E8F0}
        .pm-cancel{background:#F1F5F9;color:#475569;padding:11px 17px}
        .pm-save{background:#263746;color:white;padding:11px 17px}
        .pm-save:hover{background:#619DC6}
        .pm-spin{animation:pm-spin 1s linear infinite}
        @keyframes pm-spin{to{transform:rotate(360deg)}}
        @media(max-width:900px){.pm-grid{grid-template-columns:1fr}}
        @media(max-width:600px){
          .pm-management{padding:17px}
          .pm-stats{grid-template-columns:1fr}
          .pm-form-grid{grid-template-columns:1fr}
          .pm-field.full{grid-column:auto}
          .pm-filter{width:100%}
          .pm-tabs{width:100%}
          .pm-tab{flex:1;justify-content:center;padding:11px 8px;font-size:11px}
          .pm-overlay{padding:9px}
          .pm-form{padding:17px}
          .pm-modal-header{padding:17px}
        }
      `}</style>

      <div className="pm-tabs">
        <button
          type="button"
          className={`pm-tab ${activeTab === "projects" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("projects");
            setError("");
            setSuccess("");
          }}
        >
          <FolderKanban size={17} />
          My Projects
        </button>

        <button
          type="button"
          className={`pm-tab ${activeTab === "designs" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("designs");
            setError("");
            setSuccess("");
          }}
        >
          <Globe size={17} />
          Website Designs & Pricing
        </button>
      </div>

      {renderNotification()}

      {activeTab === "projects" ? renderProjectsTab() : renderDesignsTab()}

      {renderProjectModal()}
      {renderDesignModal()}
    </div>
  );
}
