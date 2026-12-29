import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Page {
  id: string | number;
  slug: string;
  title: string;
}

interface PageSection {
  id: string | number;
  page_id: string | number;
  section_key: string;
  title: string | null;
  content: Record<string, unknown>;
  design_settings: Record<string, unknown>;
  is_visible: boolean;
  sort_order: number;
}

interface ApiResult<T> {
  success: boolean;
  message: string;
  data: T;
}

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

  const headers = {
    "Content-Type": "application/json",
    Cookie: `${COOKIE_NAME}=${token}`,
  };

  async function api<T>(
    path: string,
    method = "GET",
    body?: unknown,
  ): Promise<ApiResult<T>> {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const result = (await response.json()) as ApiResult<T>;

    if (!response.ok) {
      throw new Error(
        `${method} ${path} failed (${response.status}): ${JSON.stringify(result)}`,
      );
    }

    return result;
  }

  let pageId: string | number | undefined;
  let sectionId: string | number | undefined;

  try {
    // 1. CREATE TEST PAGE
    console.log("\n1. CREATE TEST PAGE");

    const createdPage = await api<{ page: Page }>("/api/admin/pages", "POST", {
      slug: `section-test-page-${Date.now()}`,
      title: "Page Section API Test",
      isPublished: false,
    });

    pageId = createdPage.data.page.id;

    console.log("TEST PAGE CREATED:", pageId);

    // 2. CREATE PAGE SECTION
    console.log("\n2. CREATE PAGE SECTION");

    const createdSection = await api<{
      pageSection: PageSection;
    }>("/api/admin/page-sections", "POST", {
      pageId,
      sectionKey: "hero",
      title: "API Test Hero Section",
      content: {
        heading: "Original Test Heading",
        description: "Original test content",
      },
      designSettings: {
        layout: "centered",
        background: "light",
      },
      isVisible: true,
      sortOrder: 10,
    });

    sectionId = createdSection.data.pageSection.id;

    console.log("CREATE PASSED:", sectionId);

    // 3. GET ALL PAGE SECTIONS
    console.log("\n3. GET ALL PAGE SECTIONS");

    const allSections = await api<{
      total: number;
      pageSections: PageSection[];
    }>("/api/admin/page-sections");

    const found = allSections.data.pageSections.some(
      (section) => String(section.id) === String(sectionId),
    );

    if (!found) {
      throw new Error("Created page section was not found.");
    }

    console.log("GET ALL PASSED");

    // 4. UPDATE PAGE SECTION
    console.log("\n4. UPDATE PAGE SECTION");

    const updated = await api<{
      pageSection: PageSection;
    }>(`/api/admin/page-sections/${sectionId}`, "PATCH", {
      title: "Updated Test Hero Section",
      content: {
        heading: "Updated Test Heading",
        description: "Updated test content",
      },
      designSettings: {
        layout: "full-width",
        background: "dark",
      },
      isVisible: false,
      sortOrder: 20,
    });

    if (
      updated.data.pageSection.title !== "Updated Test Hero Section" ||
      updated.data.pageSection.content.heading !== "Updated Test Heading" ||
      updated.data.pageSection.is_visible !== false ||
      updated.data.pageSection.sort_order !== 20
    ) {
      throw new Error("Page section update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 5. GET SINGLE PAGE SECTION
    console.log("\n5. GET SINGLE PAGE SECTION");

    const single = await api<{
      pageSection: PageSection;
    }>(`/api/admin/page-sections/${sectionId}`);

    console.log("GET SINGLE PASSED");
    console.log("Section:", single.data.pageSection.section_key);

    // 6. DELETE PAGE SECTION
    console.log("\n6. DELETE PAGE SECTION");

    await api(`/api/admin/page-sections/${sectionId}`, "DELETE");

    sectionId = undefined;

    console.log("DELETE SECTION PASSED");

    // 7. DELETE TEST PAGE
    console.log("\n7. DELETE TEST PAGE");

    await api(`/api/admin/pages/${pageId}`, "DELETE");

    pageId = undefined;

    console.log("DELETE TEST PAGE PASSED");

    console.log("\nALL PAGE SECTION API TESTS PASSED!");
  } finally {
    // Clean up temporary section first
    if (sectionId !== undefined) {
      try {
        await api(`/api/admin/page-sections/${sectionId}`, "DELETE");

        console.log("Temporary section cleaned up.");
      } catch (error) {
        console.error("Section cleanup failed:", error);
      }
    }

    // Then clean up temporary page
    if (pageId !== undefined) {
      try {
        await api(`/api/admin/pages/${pageId}`, "DELETE");

        console.log("Temporary page cleaned up.");
      } catch (error) {
        console.error("Page cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nPAGE SECTIONS API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
