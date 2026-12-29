import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Interest {
  id: string | number;
  title: string;
  description: string | null;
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

  let interestId: string | number | undefined;

  try {
    // 1. CREATE INTEREST
    console.log("\n1. CREATE INTEREST");

    const created = await api<{ interest: Interest }>(
      "/api/admin/interests",
      "POST",
      {
        title: "API Test Interest",
        description: "Temporary Interests API test.",
        iconName: "book-open",
        sortOrder: 999,
        isVisible: true,
      },
    );

    interestId = created.data.interest.id;

    console.log("CREATE PASSED:", interestId);

    // 2. GET ALL INTERESTS
    console.log("\n2. GET ALL INTERESTS");

    const allInterests = await api<{
      total: number;
      interests: Interest[];
    }>("/api/admin/interests");

    const found = allInterests.data.interests.some(
      (interest) => String(interest.id) === String(interestId),
    );

    if (!found) {
      throw new Error("Created interest was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE INTEREST
    console.log("\n3. UPDATE INTEREST");

    const updated = await api<{ interest: Interest }>(
      `/api/admin/interests/${interestId}`,
      "PATCH",
      {
        title: "API Test Interest Updated",
        iconName: "code",
        isVisible: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.interest.title !== "API Test Interest Updated" ||
      updated.data.interest.icon_name !== "code" ||
      updated.data.interest.is_visible !== false
    ) {
      throw new Error("Interest update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE INTEREST
    console.log("\n4. GET SINGLE INTEREST");

    const single = await api<{ interest: Interest }>(
      `/api/admin/interests/${interestId}`,
    );

    console.log("GET SINGLE PASSED");
    console.log("Interest:", single.data.interest.title);

    // 5. DELETE INTEREST
    console.log("\n5. DELETE INTEREST");

    await api(`/api/admin/interests/${interestId}`, "DELETE");

    interestId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL INTERESTS API TESTS PASSED!");
  } finally {
    // Clean up temporary record if an earlier test fails
    if (interestId !== undefined) {
      try {
        await api(`/api/admin/interests/${interestId}`, "DELETE");

        console.log("Temporary interest cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nINTERESTS API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
