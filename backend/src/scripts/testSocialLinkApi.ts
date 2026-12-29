import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface SocialLink {
  id: string | number;
  platform: string;
  label: string | null;
  url: string;
  icon_name: string | null;
  sort_order: number;
  is_visible: boolean;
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

  let socialLinkId: string | number | undefined;

  try {
    // 1. CREATE SOCIAL LINK
    console.log("\n1. CREATE SOCIAL LINK");

    const created = await api<{ socialLink: SocialLink }>(
      "/api/admin/social-links",
      "POST",
      {
        platform: "GitHub",
        label: "API Test GitHub",
        url: "https://github.com/example",
        iconName: "github",
        sortOrder: 999,
        isVisible: true,
      },
    );

    socialLinkId = created.data.socialLink.id;

    console.log("CREATE PASSED:", socialLinkId);

    // 2. GET ALL SOCIAL LINKS
    console.log("\n2. GET ALL SOCIAL LINKS");

    const allLinks = await api<{
      total: number;
      socialLinks: SocialLink[];
    }>("/api/admin/social-links");

    const found = allLinks.data.socialLinks.some(
      (link) => String(link.id) === String(socialLinkId),
    );

    if (!found) {
      throw new Error("Created social link was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE SOCIAL LINK
    console.log("\n3. UPDATE SOCIAL LINK");

    const updated = await api<{ socialLink: SocialLink }>(
      `/api/admin/social-links/${socialLinkId}`,
      "PATCH",
      {
        label: "Updated GitHub Profile",
        url: "https://github.com/example-updated",
        iconName: "github",
        isVisible: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.socialLink.label !== "Updated GitHub Profile" ||
      updated.data.socialLink.url !== "https://github.com/example-updated" ||
      updated.data.socialLink.is_visible !== false
    ) {
      throw new Error("Social link update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE SOCIAL LINK
    console.log("\n4. GET SINGLE SOCIAL LINK");

    const single = await api<{ socialLink: SocialLink }>(
      `/api/admin/social-links/${socialLinkId}`,
    );

    console.log("GET SINGLE PASSED");
    console.log("Platform:", single.data.socialLink.platform);

    // 5. DELETE SOCIAL LINK
    console.log("\n5. DELETE SOCIAL LINK");

    await api(`/api/admin/social-links/${socialLinkId}`, "DELETE");

    socialLinkId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL SOCIAL LINKS API TESTS PASSED!");
  } finally {
    // Clean up temporary record if an earlier test fails
    if (socialLinkId !== undefined) {
      try {
        await api(`/api/admin/social-links/${socialLinkId}`, "DELETE");

        console.log("Temporary social link cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nSOCIAL LINKS API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
