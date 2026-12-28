import { pool } from "../config/database";
import { createProjectSchema } from "../utils/schemas/projectSchema";

async function main(): Promise<void> {
  const projectData = {
    title: "Project Diagnostic Test",
    slug: `diagnostic-${Date.now()}`,
    summary: "Testing project creation.",
    description: "Temporary diagnostic record.",
    liveUrl: "https://example.com",
    technologies: ["React", "TypeScript", "PostgreSQL"],
    status: "draft" as const,
    isFeatured: false,
    sortOrder: 999,
  };

  const validation = createProjectSchema.safeParse({
    body: projectData,
    params: {},
    query: {},
  });

  if (!validation.success) {
    console.error("SCHEMA VALIDATION FAILED:");
    console.error(validation.error.issues);
    process.exitCode = 1;
    return;
  }

  console.log("1. Schema validation: PASSED");

  let transactionOpen = false;

  try {
    await pool.query("BEGIN");
    transactionOpen = true;

    const project = validation.data.body;

    const result = await pool.query(
      `
        INSERT INTO projects (
          title,
          slug,
          summary,
          description,
          cover_image_url,
          live_url,
          repository_url,
          technologies,
          status,
          is_featured,
          sort_order,
          published_at
        )
        VALUES (
          $1,
          $2,
          $3,
          $4,
          $5,
          $6,
          $7,
          $8::jsonb,
          $9::varchar(20),
          $10::boolean,
          $11::integer,
          CASE
            WHEN $12::boolean THEN CURRENT_TIMESTAMP
            ELSE NULL
          END
        )
        RETURNING id, title, slug, technologies, status
      `,
      [
        project.title,
        project.slug,
        project.summary ?? null,
        project.description ?? null,
        project.coverImageUrl ?? null,
        project.liveUrl ?? null,
        project.repositoryUrl ?? null,
        JSON.stringify(project.technologies ?? []),
        project.status ?? "draft",
        project.isFeatured ?? false,
        project.sortOrder ?? 0,
        project.status === "published",
      ],
    );

    console.log("2. PostgreSQL INSERT: PASSED");
    console.table(result.rows);

    await pool.query("ROLLBACK");
    transactionOpen = false;

    console.log("3. Transaction rollback: PASSED");
    console.log("All diagnostic tests passed.");
  } catch (error: unknown) {
    console.error("PROJECT DIAGNOSTIC FAILED:");

    if (error instanceof Error) {
      const pgError = error as Error & {
        code?: string;
        detail?: string;
        hint?: string;
      };

      console.error("Message:", pgError.message);
      console.error("Code:", pgError.code);
      console.error("Detail:", pgError.detail);
      console.error("Hint:", pgError.hint);
    }

    if (transactionOpen) {
      await pool.query("ROLLBACK");
      transactionOpen = false;
    }

    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

void main();
