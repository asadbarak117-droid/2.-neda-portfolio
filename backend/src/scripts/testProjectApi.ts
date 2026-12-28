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

  const headers = {
    "Content-Type": "application/json",
    Cookie: `${COOKIE_NAME}=${token}`,
  };

  const slug = `full-test-${Date.now()}`;

  const projectData = {
    title: "Portfolio Full API Test",
    slug,
    summary: "Testing all project operations.",
    description: "Temporary test project.",
    technologies: ["React", "TypeScript"],
    status: "draft",
    isFeatured: false,
    sortOrder: 999,
  };

  async function api(
    path: string,
    method = "GET",
    body?: unknown,
  ): Promise<any> {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        `${method} ${path} failed (${response.status}): ${JSON.stringify(result)}`,
      );
    }

    return result;
  }

  let projectId: string | number | undefined;

  try {
    // 1. CREATE
    console.log("\n1. CREATE PROJECT");

    const created = await api("/api/admin/projects", "POST", projectData);

    projectId = created.data.project.id;

    console.log("CREATE PASSED:", projectId);

    // 2. GET ALL
    console.log("\n2. GET ALL PROJECTS");

    const allProjects = await api("/api/admin/projects");

    const found = allProjects.data.projects.some(
      (project: { id: string | number }) =>
        String(project.id) === String(projectId),
    );

    if (!found) {
      throw new Error("Created project was not found in project list.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE
    console.log("\n3. UPDATE PROJECT");

    const updated = await api(`/api/admin/projects/${projectId}`, "PATCH", {
      title: "Portfolio Full API Test Updated",
      status: "published",
      isFeatured: true,
    });

    if (
      updated.data.project.title !== "Portfolio Full API Test Updated" ||
      updated.data.project.status !== "published"
    ) {
      throw new Error("Project update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE
    console.log("\n4. GET SINGLE PROJECT");

    const single = await api(`/api/admin/projects/${projectId}`);

    console.log("GET SINGLE PASSED");
    console.log("Published at:", single.data.project.published_at);

    // 5. DELETE
    console.log("\n5. DELETE PROJECT");

    await api(`/api/admin/projects/${projectId}`, "DELETE");

    projectId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL PROJECT API TESTS PASSED!");
  } finally {
    // Clean up if an earlier test fails
    if (projectId !== undefined) {
      try {
        await api(`/api/admin/projects/${projectId}`, "DELETE");

        console.log("Temporary test project cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nPROJECT API TEST FAILED:");
  console.error(error);
  process.exitCode = 1;
});
