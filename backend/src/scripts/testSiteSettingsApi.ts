import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface SiteSettings {
  id: number;
  site_name: string;
  tagline: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  contact_email: string | null;
  theme_settings: Record<string, unknown>;
  seo_defaults: Record<string, unknown>;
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
    method: "GET" | "PATCH",
    body?: unknown,
  ): Promise<ApiResult<T>> {
    const response = await fetch(`${BASE_URL}/api/admin/site-settings`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const result = (await response.json()) as ApiResult<T>;

    if (!response.ok) {
      throw new Error(
        `${method} failed (${response.status}): ${JSON.stringify(result)}`,
      );
    }

    return result;
  }

  let originalTagline: string | null | undefined;
  let restorationNeeded = false;

  try {
    // 1. GET SETTINGS
    console.log("\n1. GET SITE SETTINGS");

    const initial = await api<{ settings: SiteSettings }>("GET");

    if (!initial.data.settings || initial.data.settings.id !== 1) {
      throw new Error("Expected site settings record with ID 1.");
    }

    originalTagline = initial.data.settings.tagline;

    console.log("GET SETTINGS PASSED");
    console.log("Site name:", initial.data.settings.site_name);

    // 2. UPDATE TAGLINE
    console.log("\n2. UPDATE SITE SETTINGS");

    const testTagline = `API Test ${Date.now()}`;

    restorationNeeded = true;

    const updated = await api<{ settings: SiteSettings }>("PATCH", {
      tagline: testTagline,
    });

    if (updated.data.settings.tagline !== testTagline) {
      throw new Error("Updated tagline does not match.");
    }

    console.log("UPDATE SETTINGS PASSED");

    // 3. VERIFY PERSISTED VALUE
    console.log("\n3. VERIFY SAVED SETTINGS");

    const verified = await api<{ settings: SiteSettings }>("GET");

    if (verified.data.settings.tagline !== testTagline) {
      throw new Error("Saved tagline was not persisted.");
    }

    console.log("PERSISTENCE CHECK PASSED");
  } finally {
    // Restore the original tagline
    if (restorationNeeded && originalTagline !== undefined) {
      try {
        await api("PATCH", {
          tagline: originalTagline,
        });

        restorationNeeded = false;
        console.log("\nORIGINAL SETTINGS RESTORED");
      } catch (error) {
        console.error("\nWARNING: Could not restore original tagline.");
        console.error(error);
      }
    }
  }

  if (restorationNeeded) {
    throw new Error("Original tagline was not restored.");
  }

  console.log("\nALL SITE SETTINGS API TESTS PASSED!");
}

main().catch((error: unknown) => {
  console.error("\nSITE SETTINGS API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
