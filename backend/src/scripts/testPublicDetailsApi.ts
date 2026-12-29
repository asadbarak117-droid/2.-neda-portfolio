import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

async function main(): Promise<void> {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing.");
  }

  const token = jwt.sign({ role: "admin" }, secret, {
    subject: ADMIN_ID,
    expiresIn: "5m",
    algorithm: "HS256",
  });

  const adminHeaders = {
    "Content-Type": "application/json",
    Cookie: `${COOKIE_NAME}=${token}`,
  };

  const publicHeaders = {
    "Content-Type": "application/json",
  };

  const request = async (
    path: string,
    method = "GET",
    body?: unknown,
    isAdmin = false,
  ) => {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: isAdmin ? adminHeaders : publicHeaders,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const data = await response.json();

    return {
      status: response.status,
      data,
    };
  };

  const adminApi = async (path: string, method = "GET", body?: unknown) => {
    const result = await request(path, method, body, true);

    if (result.status < 200 || result.status >= 300) {
      throw new Error(
        `${method} ${path} failed: ${JSON.stringify(result.data)}`,
      );
    }

    return result.data;
  };

  let publishedProjectId: string | number | undefined;
  let draftProjectId: string | number | undefined;
  let publishedPageId: string | number | undefined;
  let draftPageId: string | number | undefined;

  try {
    const unique = Date.now();

    const publishedProjectSlug = `public-test-${unique}`;
    const draftProjectSlug = `draft-test-${unique}`;
    const publishedPageSlug = `public-page-test-${unique}`;
    const draftPageSlug = `draft-page-test-${unique}`;

    // 1. CREATE PUBLISHED PROJECT
    console.log("\n1. CREATE PUBLISHED PROJECT");

    const publishedProject = await adminApi("/api/admin/projects", "POST", {
      title: "Temporary Published Project",
      slug: publishedProjectSlug,
      summary: "Public API test.",
      description: "Temporary project.",
      technologies: ["React", "TypeScript"],
      status: "published",
      isFeatured: false,
      sortOrder: 999,
    });

    publishedProjectId = publishedProject.data.project.id;

    console.log("PUBLISHED PROJECT CREATED");

    // 2. CREATE DRAFT PROJECT
    console.log("\n2. CREATE DRAFT PROJECT");

    const draftProject = await adminApi("/api/admin/projects", "POST", {
      title: "Temporary Draft Project",
      slug: draftProjectSlug,
      summary: "Draft API test.",
      description: "Temporary draft.",
      technologies: ["Node.js"],
      status: "draft",
      isFeatured: false,
      sortOrder: 1000,
    });

    draftProjectId = draftProject.data.project.id;

    console.log("DRAFT PROJECT CREATED");

    // 3. CREATE PUBLISHED PAGE
    console.log("\n3. CREATE PUBLISHED PAGE");

    const publishedPage = await adminApi("/api/admin/pages", "POST", {
      slug: publishedPageSlug,
      title: "Temporary Published Page",
      isPublished: true,
    });

    publishedPageId = publishedPage.data.page.id;

    console.log("PUBLISHED PAGE CREATED");

    // 4. CREATE DRAFT PAGE
    console.log("\n4. CREATE DRAFT PAGE");

    const draftPage = await adminApi("/api/admin/pages", "POST", {
      slug: draftPageSlug,
      title: "Temporary Draft Page",
      isPublished: false,
    });

    draftPageId = draftPage.data.page.id;

    console.log("DRAFT PAGE CREATED");

    // 5. CREATE VISIBLE SECTION
    console.log("\n5. CREATE VISIBLE SECTION");

    await adminApi("/api/admin/page-sections", "POST", {
      pageId: publishedPageId,
      sectionKey: "public-test",
      title: "Visible Test Section",
      content: {
        heading: "Visible Heading",
      },
      designSettings: {
        layout: "centered",
      },
      isVisible: true,
      sortOrder: 1,
    });

    // 6. CREATE HIDDEN SECTION
    console.log("\n6. CREATE HIDDEN SECTION");

    await adminApi("/api/admin/page-sections", "POST", {
      pageId: publishedPageId,
      sectionKey: "hidden-test",
      title: "Hidden Test Section",
      content: {
        heading: "Hidden Heading",
      },
      designSettings: {},
      isVisible: false,
      sortOrder: 2,
    });

    console.log("BOTH SECTIONS CREATED");

    // 7. TEST PUBLISHED PROJECT
    console.log("\n7. TEST PUBLISHED PROJECT ACCESS");

    const publicProject = await request(
      `/api/public/projects/${publishedProjectSlug}`,
    );

    if (
      publicProject.status !== 200 ||
      publicProject.data.data.project.slug !== publishedProjectSlug
    ) {
      throw new Error("Published project access failed.");
    }

    console.log("PUBLISHED PROJECT PASSED");

    // 8. TEST DRAFT PROJECT
    console.log("\n8. TEST DRAFT PROJECT ACCESS");

    const hiddenProject = await request(
      `/api/public/projects/${draftProjectSlug}`,
    );

    if (hiddenProject.status !== 404) {
      throw new Error("Draft project is publicly accessible.");
    }

    console.log("DRAFT PROJECT HIDDEN PASSED");

    // 9. TEST PUBLISHED PAGE
    console.log("\n9. TEST PUBLISHED PAGE ACCESS");

    const publicPage = await request(`/api/public/pages/${publishedPageSlug}`);

    if (publicPage.status !== 200) {
      throw new Error("Published page access failed.");
    }

    const sections = publicPage.data.data.page.sections as Array<{
      section_key: string;
    }>;

    const visibleExists = sections.some(
      (section) => section.section_key === "public-test",
    );

    const hiddenExists = sections.some(
      (section) => section.section_key === "hidden-test",
    );

    if (!visibleExists || hiddenExists) {
      throw new Error("Visible/hidden page section filtering failed.");
    }

    console.log("PUBLISHED PAGE PASSED");
    console.log("VISIBLE SECTION FILTER PASSED");

    // 10. TEST DRAFT PAGE
    console.log("\n10. TEST DRAFT PAGE ACCESS");

    const hiddenPage = await request(`/api/public/pages/${draftPageSlug}`);

    if (hiddenPage.status !== 404) {
      throw new Error("Draft page is publicly accessible.");
    }

    console.log("DRAFT PAGE HIDDEN PASSED");

    console.log("\nALL PUBLIC DETAILS TESTS PASSED!");
  } finally {
    // Clean up temporary pages.
    // Page deletion also removes its sections through ON DELETE CASCADE.
    for (const id of [publishedPageId, draftPageId]) {
      if (id !== undefined) {
        try {
          await adminApi(`/api/admin/pages/${id}`, "DELETE");
          console.log("Temporary page cleaned up:", id);
        } catch (error) {
          console.error("Page cleanup failed:", id, error);
        }
      }
    }

    // Clean up temporary projects.
    for (const id of [publishedProjectId, draftProjectId]) {
      if (id !== undefined) {
        try {
          await adminApi(`/api/admin/projects/${id}`, "DELETE");
          console.log("Temporary project cleaned up:", id);
        } catch (error) {
          console.error("Project cleanup failed:", id, error);
        }
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nPUBLIC DETAILS TEST FAILED:");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
