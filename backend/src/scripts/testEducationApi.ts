import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Education {
  id: string | number;
  institution: string;
  qualification: string | null;
  field_of_study: string | null;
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

  let educationId: string | number | undefined;

  try {
    // 1. CREATE EDUCATION
    console.log("\n1. CREATE EDUCATION");

    const created = await api<{ education: Education }>(
      "/api/admin/education",
      "POST",
      {
        institution: "API Test University",
        qualification: "Bachelor's Degree",
        fieldOfStudy: "Computer Science",
        description: "Temporary education API test record.",
        startDate: "2024-01-01",
        endDate: null,
        isCurrent: true,
        sortOrder: 999,
      },
    );

    educationId = created.data.education.id;

    console.log("CREATE PASSED:", educationId);

    // 2. GET ALL EDUCATION
    console.log("\n2. GET ALL EDUCATION");

    const allEducation = await api<{
      total: number;
      education: Education[];
    }>("/api/admin/education");

    const found = allEducation.data.education.some(
      (item) => String(item.id) === String(educationId),
    );

    if (!found) {
      throw new Error("Created education record was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE EDUCATION
    console.log("\n3. UPDATE EDUCATION");

    const updated = await api<{ education: Education }>(
      `/api/admin/education/${educationId}`,
      "PATCH",
      {
        qualification: "Updated Bachelor's Degree",
        endDate: "2025-12-31",
        isCurrent: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.education.qualification !== "Updated Bachelor's Degree" ||
      updated.data.education.is_current !== false
    ) {
      throw new Error("Education update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE EDUCATION
    console.log("\n4. GET SINGLE EDUCATION");

    const single = await api<{ education: Education }>(
      `/api/admin/education/${educationId}`,
    );

    console.log("GET SINGLE PASSED");
    console.log("Institution:", single.data.education.institution);

    // 5. DELETE EDUCATION
    console.log("\n5. DELETE EDUCATION");

    await api(`/api/admin/education/${educationId}`, "DELETE");

    educationId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL EDUCATION API TESTS PASSED!");
  } finally {
    // Clean up temporary record if a test fails
    if (educationId !== undefined) {
      try {
        await api(`/api/admin/education/${educationId}`, "DELETE");

        console.log("Temporary education record cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nEDUCATION API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
