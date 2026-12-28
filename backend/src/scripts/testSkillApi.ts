import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Skill {
  id: string | number;
  name: string;
  category: string | null;
  proficiency: number | null;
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

  let skillId: string | number | undefined;

  try {
    // 1. CREATE SKILL
    console.log("\n1. CREATE SKILL");

    const created = await api<{ skill: Skill }>("/api/admin/skills", "POST", {
      name: "API Test Skill",
      category: "Development",
      proficiency: 85,
      sortOrder: 999,
      isVisible: true,
    });

    skillId = created.data.skill.id;

    console.log("CREATE PASSED:", skillId);

    // 2. GET ALL SKILLS
    console.log("\n2. GET ALL SKILLS");

    const allSkills = await api<{ skills: Skill[] }>("/api/admin/skills");

    const found = allSkills.data.skills.some(
      (skill) => String(skill.id) === String(skillId),
    );

    if (!found) {
      throw new Error("Created skill was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE SKILL
    console.log("\n3. UPDATE SKILL");

    const updated = await api<{ skill: Skill }>(
      `/api/admin/skills/${skillId}`,
      "PATCH",
      {
        name: "API Test Skill Updated",
        proficiency: 95,
        isVisible: false,
      },
    );

    if (
      updated.data.skill.name !== "API Test Skill Updated" ||
      updated.data.skill.proficiency !== 95 ||
      updated.data.skill.is_visible !== false
    ) {
      throw new Error("Skill update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE SKILL
    console.log("\n4. GET SINGLE SKILL");

    const single = await api<{ skill: Skill }>(`/api/admin/skills/${skillId}`);

    console.log("GET SINGLE PASSED");
    console.log("Skill:", single.data.skill.name);

    // 5. DELETE SKILL
    console.log("\n5. DELETE SKILL");

    await api(`/api/admin/skills/${skillId}`, "DELETE");

    skillId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL SKILLS API TESTS PASSED!");
  } finally {
    // Clean up a test record if an earlier test fails
    if (skillId !== undefined) {
      try {
        await api(`/api/admin/skills/${skillId}`, "DELETE");

        console.log("Temporary test skill cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nSKILLS API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
