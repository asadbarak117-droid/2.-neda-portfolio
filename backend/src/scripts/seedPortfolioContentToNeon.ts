import "dotenv/config";
import { pool } from "../config/database";

// Only verified portfolio content is included.
// Admin accounts are intentionally excluded.

const projects = [
  {
    title: "Beauty Online Shop",
    slug: "beauty-online-shop",
    category: "FULL-STACK WEB PROJECT",
    description:
      "A beauty and fashion e-commerce project focused on product presentation, shopping experiences, and website management.",
    liveUrl: "https://beautyonlineshop.vercel.app/",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    sortOrder: 1,
  },
  {
    title: "Developer Portfolio",
    slug: "developer-portfolio",
    category: "PERSONAL PORTFOLIO",
    description:
      "A personal portfolio project designed to present my technical skills, development journey, and projects.",
    liveUrl: null,
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    sortOrder: 2,
  },
];

const skills = [
  { name: "HTML", category: "Frontend Development", sortOrder: 1 },
  { name: "CSS", category: "Frontend Development", sortOrder: 2 },
  { name: "JavaScript", category: "Frontend Development", sortOrder: 3 },
  { name: "React.js", category: "Frontend Development", sortOrder: 4 },
  { name: "Tailwind CSS", category: "Frontend Development", sortOrder: 5 },
  { name: "Node.js", category: "Backend Development", sortOrder: 6 },
  { name: "Express.js", category: "Backend Development", sortOrder: 7 },
  { name: "MongoDB", category: "Database", sortOrder: 8 },
  { name: "MySQL", category: "Database", sortOrder: 9 },
  { name: "SQL", category: "Database", sortOrder: 10 },
  { name: "Git", category: "Tools & Technologies", sortOrder: 11 },
  { name: "GitHub", category: "Tools & Technologies", sortOrder: 12 },
  { name: "VS Code", category: "Tools & Technologies", sortOrder: 13 },
  { name: "Vite", category: "Tools & Technologies", sortOrder: 14 },
];

const education = [
  {
    institution: "University Education",
    qualification: null,
    fieldOfStudy: "Computer Science",
    description:
      "Currently studying Computer Science and developing knowledge in programming, databases, software development, and computer systems.",
    isCurrent: true,
    sortOrder: 1,
  },
  {
    institution: "Secondary Education",
    qualification: "High School",
    fieldOfStudy: null,
    description:
      "Completed secondary education and developed the academic foundation for further studies in technology.",
    isCurrent: false,
    sortOrder: 2,
  },
];

const interests = [
  { title: "Artificial Intelligence", icon: "BrainCircuit" },
  { title: "Data Science", icon: "Database" },
  { title: "Software Engineering", icon: "Code2" },
  { title: "Entrepreneurship", icon: "Rocket" },
  { title: "Creative Technology", icon: "Lightbulb" },
  { title: "Continuous Learning", icon: "BookOpen" },
];

const goals = [
  {
    title: "Become a Full-Stack Developer",
    description:
      "Strengthen my frontend and backend skills and build complete, reliable web applications.",
    sortOrder: 1,
  },
  {
    title: "Explore Data & AI",
    description:
      "Expand my knowledge in Data Science, Data Analytics, and Artificial Intelligence.",
    sortOrder: 2,
  },
  {
    title: "Build Meaningful Products",
    description:
      "Gain practical experience, collaborate with others, and eventually build innovative technology products.",
    sortOrder: 3,
  },
];

const socialLinks = [
  {
    platform: "GitHub",
    label: "GitHub",
    url: "https://github.com/asadbarak117-droid",
    icon: "Github",
    sortOrder: 1,
  },
  {
    platform: "LinkedIn",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/neda-barakzai-3697353a0",
    icon: "Linkedin",
    sortOrder: 2,
  },
];

async function main(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error("Neon DATABASE_URL is missing.");
  }

  const client = await pool.connect();
  let transactionStarted = false;

  const counts = {
    projects: 0,
    skills: 0,
    education: 0,
    interests: 0,
    goals: 0,
    socialLinks: 0,
  };

  try {
    // Prevent accidentally seeding the local Docker database.
    const databaseResult = await client.query(
      "SELECT current_database() AS database",
    );

    const databaseName = databaseResult.rows[0].database;

    if (databaseName !== "neondb") {
      throw new Error("Wrong database. Expected the Neon database 'neondb'.");
    }

    console.log("Connected database:", databaseName);

    await client.query("BEGIN");
    transactionStarted = true;

    // 1. Projects
    for (const project of projects) {
      const result = await client.query(
        `
          INSERT INTO projects (
            title,
            slug,
            summary,
            description,
            live_url,
            technologies,
            status,
            is_featured,
            sort_order,
            published_at
          )
          VALUES (
            $1::text,
            $2::text,
            $3::text,
            $4::text,
            $5::text,
            $6::jsonb,
            'published',
            FALSE,
            $7::integer,
            CURRENT_TIMESTAMP
          )
          ON CONFLICT (slug)
          DO UPDATE SET
            title = EXCLUDED.title,
            summary = EXCLUDED.summary,
            description = EXCLUDED.description,
            live_url = EXCLUDED.live_url,
            technologies = EXCLUDED.technologies,
            status = EXCLUDED.status,
            sort_order = EXCLUDED.sort_order,
            published_at = COALESCE(
              projects.published_at,
              EXCLUDED.published_at
            )
        `,
        [
          project.title,
          project.slug,
          project.category,
          project.description,
          project.liveUrl,
          JSON.stringify(project.technologies),
          project.sortOrder,
        ],
      );

      counts.projects += result.rowCount ?? 0;
    }

    // 2. Skills
    for (const skill of skills) {
      const result = await client.query(
        `
          INSERT INTO skills (
            name,
            category,
            sort_order,
            is_visible
          )
          SELECT $1::text, $2::text, $3::integer, TRUE
          WHERE NOT EXISTS (
            SELECT 1
            FROM skills
            WHERE name = $1::text
              AND category IS NOT DISTINCT FROM $2::text
          )
        `,
        [skill.name, skill.category, skill.sortOrder],
      );

      counts.skills += result.rowCount ?? 0;
    }

    // 3. Education
    for (const item of education) {
      const result = await client.query(
        `
          INSERT INTO education (
            institution,
            qualification,
            field_of_study,
            description,
            is_current,
            sort_order
          )
          SELECT
            $1::text,
            $2::text,
            $3::text,
            $4::text,
            $5::boolean,
            $6::integer
          WHERE NOT EXISTS (
            SELECT 1
            FROM education
            WHERE institution = $1::text
              AND qualification IS NOT DISTINCT FROM $2::text
              AND field_of_study IS NOT DISTINCT FROM $3::text
          )
        `,
        [
          item.institution,
          item.qualification,
          item.fieldOfStudy,
          item.description,
          item.isCurrent,
          item.sortOrder,
        ],
      );

      counts.education += result.rowCount ?? 0;
    }

    // 4. Interests
    for (let index = 0; index < interests.length; index++) {
      const interest = interests[index];

      const result = await client.query(
        `
          INSERT INTO interests (
            title,
            icon_name,
            sort_order,
            is_visible
          )
          SELECT $1::text, $2::text, $3::integer, TRUE
          WHERE NOT EXISTS (
            SELECT 1
            FROM interests
            WHERE title = $1::text
          )
        `,
        [interest.title, interest.icon, index + 1],
      );

      counts.interests += result.rowCount ?? 0;
    }

    // 5. Goals
    for (const goal of goals) {
      const result = await client.query(
        `
          INSERT INTO goals (
            title,
            description,
            status,
            is_public,
            sort_order
          )
          SELECT $1::text, $2::text, 'planned', TRUE, $3::integer
          WHERE NOT EXISTS (
            SELECT 1
            FROM goals
            WHERE title = $1::text
          )
        `,
        [goal.title, goal.description, goal.sortOrder],
      );

      counts.goals += result.rowCount ?? 0;
    }

    // 6. Social Links
    for (const link of socialLinks) {
      const result = await client.query(
        `
          INSERT INTO social_links (
            platform,
            label,
            url,
            icon_name,
            sort_order,
            is_visible
          )
          SELECT
            $1::text,
            $2::text,
            $3::text,
            $4::text,
            $5::integer,
            TRUE
          WHERE NOT EXISTS (
            SELECT 1
            FROM social_links
            WHERE url = $3::text
          )
        `,
        [link.platform, link.label, link.url, link.icon, link.sortOrder],
      );

      counts.socialLinks += result.rowCount ?? 0;
    }

    await client.query("COMMIT");
    transactionStarted = false;

    console.log("\nPORTFOLIO CONTENT SEED SUCCESSFUL");
    console.table(counts);

    console.log("\nAdmin accounts: SKIPPED");
    console.log("Services: SKIPPED");
    console.log("Work experience: SKIPPED");
  } catch (error) {
    if (transactionStarted) {
      await client.query("ROLLBACK");
    }

    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Portfolio seed failed:",
    error instanceof Error ? error.message : "Unknown error",
  );

  process.exitCode = 1;
});
