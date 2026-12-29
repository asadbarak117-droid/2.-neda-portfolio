import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Goal {
  id: string | number;
  title: string;
  description: string | null;
  status: "planned" | "in_progress" | "completed";
  is_public: boolean;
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

  let goalId: string | number | undefined;

  try {
    // 1. CREATE
    console.log("\n1. CREATE GOAL");

    const created = await api<{ goal: Goal }>("/api/admin/goals", "POST", {
      title: "API Test Goal",
      description: "Temporary Goals API test.",
      status: "planned",
      isPublic: true,
      sortOrder: 999,
    });

    goalId = created.data.goal.id;
    console.log("CREATE PASSED:", goalId);

    // 2. GET ALL
    console.log("\n2. GET ALL GOALS");

    const allGoals = await api<{
      total: number;
      goals: Goal[];
    }>("/api/admin/goals");

    const found = allGoals.data.goals.some(
      (goal) => String(goal.id) === String(goalId),
    );

    if (!found) {
      throw new Error("Created goal was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE
    console.log("\n3. UPDATE GOAL");

    const updated = await api<{ goal: Goal }>(
      `/api/admin/goals/${goalId}`,
      "PATCH",
      {
        title: "API Test Goal Updated",
        status: "in_progress",
        isPublic: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.goal.title !== "API Test Goal Updated" ||
      updated.data.goal.status !== "in_progress" ||
      updated.data.goal.is_public !== false
    ) {
      throw new Error("Goal update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE
    console.log("\n4. GET SINGLE GOAL");

    const single = await api<{ goal: Goal }>(`/api/admin/goals/${goalId}`);

    console.log("GET SINGLE PASSED");
    console.log("Goal:", single.data.goal.title);

    // 5. DELETE
    console.log("\n5. DELETE GOAL");

    await api(`/api/admin/goals/${goalId}`, "DELETE");

    goalId = undefined;

    console.log("DELETE PASSED");
    console.log("\nALL GOALS API TESTS PASSED!");
  } finally {
    // Remove temporary goal if an earlier test fails
    if (goalId !== undefined) {
      try {
        await api(`/api/admin/goals/${goalId}`, "DELETE");
        console.log("Temporary goal cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nGOALS API TEST FAILED:");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
