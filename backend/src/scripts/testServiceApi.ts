import "dotenv/config";
import jwt from "jsonwebtoken";

const BASE_URL = "http://127.0.0.1:5000";
const ADMIN_ID = "1";
const COOKIE_NAME = "portfolio_admin_token";

interface Service {
  id: string | number;
  title: string;
  description: string | null;
  icon_url: string | null;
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

  let serviceId: string | number | undefined;

  try {
    // 1. CREATE SERVICE
    console.log("\n1. CREATE SERVICE");

    const created = await api<{ service: Service }>(
      "/api/admin/services",
      "POST",
      {
        title: "API Test Service",
        description: "Testing service management.",
        iconUrl: null,
        sortOrder: 999,
        isVisible: true,
      },
    );

    serviceId = created.data.service.id;

    console.log("CREATE PASSED:", serviceId);

    // 2. GET ALL SERVICES
    console.log("\n2. GET ALL SERVICES");

    const allServices = await api<{
      total: number;
      services: Service[];
    }>("/api/admin/services");

    const found = allServices.data.services.some(
      (service) => String(service.id) === String(serviceId),
    );

    if (!found) {
      throw new Error("Created service was not found.");
    }

    console.log("GET ALL PASSED");

    // 3. UPDATE SERVICE
    console.log("\n3. UPDATE SERVICE");

    const updated = await api<{ service: Service }>(
      `/api/admin/services/${serviceId}`,
      "PATCH",
      {
        title: "API Test Service Updated",
        isVisible: false,
        sortOrder: 10,
      },
    );

    if (
      updated.data.service.title !== "API Test Service Updated" ||
      updated.data.service.is_visible !== false
    ) {
      throw new Error("Service update values do not match.");
    }

    console.log("UPDATE PASSED");

    // 4. GET SINGLE SERVICE
    console.log("\n4. GET SINGLE SERVICE");

    const single = await api<{ service: Service }>(
      `/api/admin/services/${serviceId}`,
    );

    console.log("GET SINGLE PASSED");
    console.log("Service:", single.data.service.title);

    // 5. DELETE SERVICE
    console.log("\n5. DELETE SERVICE");

    await api(`/api/admin/services/${serviceId}`, "DELETE");

    serviceId = undefined;

    console.log("DELETE PASSED");

    console.log("\nALL SERVICES API TESTS PASSED!");
  } finally {
    // Remove temporary service if an earlier test fails
    if (serviceId !== undefined) {
      try {
        await api(`/api/admin/services/${serviceId}`, "DELETE");

        console.log("Temporary service cleaned up.");
      } catch (error) {
        console.error("Cleanup failed:", error);
      }
    }
  }
}

main().catch((error: unknown) => {
  console.error("\nSERVICES API TEST FAILED:");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
