import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";

const url = process.env.DATABASE_URL;

if (!url) {
  throw new Error("DATABASE_URL is missing");
}

const client = postgres(url, {
  max: 1,
  connect_timeout: 15,
});

try {
  console.log("Starting diagnostic migration...");

  await migrate(drizzle(client), {
    migrationsFolder: "packages/db/drizzle",
  });

  console.log("Migrations completed successfully.");
} catch (error) {
  console.error("MIGRATION ERROR DETAILS:");
  console.error(error);
  process.exitCode = 1;
} finally {
  await client.end();
}
