import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Experience {
  id: string | number;
  company: string;
  job_title: string;
  employment_type: string | null;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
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

  let experienceId: string | number | undefined;

  try {
    // 1. CREATE EXPERIENCE
    console.log("\n1. CREATE EXPERIENCE");

    const created = await api<{ experience: Experience }>(
      "/api/admin/experience",
      "POST",
      {
        company: "API Test Company",
        jobTitle: "Junior Full-Stack Developer",
        employmentType: "Remote",
        description: "Temporary Experience API test record.",
        startDate: "2024-01-01",
        endDate: null,
        isCurrent: true,
        sortOrder: 999,
      },
    );

    experienceId = created.data.experience.id;

    console.log("CREATE PASSED:", experienceId);

    // 2. GET ALL EXPERIENCES
    console.log("\n2. GET ALL EXPERIENCES");

    const allExperiences = await api<{
      total: number;
      experiences: Experience[];
    }>("/api/admin/experience");

    const found = allExperiences.data.experiences.some(
      (item) => String(item.id) === String(experienceId),
    );

    if (!found) {
      throw new Error("Created experience was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE EXPERIENCE
    console.log("\n3. UPDATE EXPERIENCE");

    const updated = await api<{ experience: Experience }>(
      `/api/admin/experience/${experienceId}`,
      "PATCH",
      {
        jobTitle: "Full-Stack Developer",
        employmentType: "Full-time",
        description: "Updated test experience.",
        endDate: "2025-12-31",
        isCurrent: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.experience.job_title !== "Full-Stack Developer" ||
      updated.data.experience.is_current !== false
    ) {
      throw new Error("Experience update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE EXPERIENCE
    console.log("\n4. GET SINGLE EXPERIENCE");

    const single = await api<{ experience: Experience }>(
      `/api/admin/experience/${experienceId}`,
    );

    console.log("GET SINGLE PASSED");
    console.log("Company:", single.data.experience.company);

    // 5. DELETE EXPERIENCE
    console.log("\n5. DELETE EXPERIENCE");

    await api(`/api/admin/experience/${experienceId}`, "DELETE");

    experienceId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL EXPERIENCE API TESTS PASSED!");
  } finally {
    // Clean up temporary test record if an earlier test fails
    if (experienceId !== undefined) {
      try {
        await api(`/api/admin/experience/${experienceId}`, "DELETE");

        console.log("Temporary experience record cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nEXPERIENCE API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
