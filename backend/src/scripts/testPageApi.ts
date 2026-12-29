import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Page {
  id: string | number;
  slug: string;
  title: string;
  meta_title: string | null;
  meta_description: string | null;
  is_published: boolean;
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

  try {
    const slug = `api-test-page-${Date.now()}`;

    // 1. CREATE PAGE
    console.log("\n1. CREATE PAGE");

    const created = await api<{ page: Page }>("/api/admin/pages", "POST", {
      slug,
      title: "API Test Page",
      metaTitle: "API Test Page SEO",
      metaDescription: "Temporary page API test.",
      isPublished: false,
    });

    pageId = created.data.page.id;

    console.log("CREATE PASSED:", pageId);

    // 2. GET ALL PAGES
    console.log("\n2. GET ALL PAGES");

    const allPages = await api<{
      total: number;
      pages: Page[];
    }>("/api/admin/pages");

    const found = allPages.data.pages.some(
      (page) => String(page.id) === String(pageId),
    );

    if (!found) {
      throw new Error("Created page was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE PAGE
    console.log("\n3. UPDATE PAGE");

    const updated = await api<{ page: Page }>(
      `/api/admin/pages/${pageId}`,
      "PATCH",
      {
        title: "API Test Page Updated",
        metaTitle: "Updated Page SEO",
        isPublished: true,
      },
    );

    if (
      updated.data.page.title !== "API Test Page Updated" ||
      updated.data.page.meta_title !== "Updated Page SEO" ||
      updated.data.page.is_published !== true
    ) {
      throw new Error("Page update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE PAGE
    console.log("\n4. GET SINGLE PAGE");

    const single = await api<{ page: Page }>(`/api/admin/pages/${pageId}`);

    console.log("GET SINGLE PASSED");
    console.log("Page:", single.data.page.title);

    // 5. DELETE PAGE
    console.log("\n5. DELETE PAGE");

    await api(`/api/admin/pages/${pageId}`, "DELETE");

    pageId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL PAGES API TESTS PASSED!");
  } finally {
    // Clean up test page if an earlier operation fails
    if (pageId !== undefined) {
      try {
        await api(`/api/admin/pages/${pageId}`, "DELETE");

        console.log("Temporary page cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nPAGES API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
