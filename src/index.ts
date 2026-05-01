import { Elysia } from "elysia";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./db/schema";

// Database connection
const connection = await mysql.createConnection(process.env.DATABASE_URL!);
export const db = drizzle(connection, { schema, mode: "default" });

const app = new Elysia()
  .get("/", () => ({ status: "ok", message: "Elysia + Drizzle + MySQL is running!" }))
  .get("/users", async () => {
    return await db.select().from(schema.users);
  })
  .post("/users", async ({ body }) => {
    const { name, email } = body as { name: string; email: string };
    await db.insert(schema.users).values({ name, email });
    return { success: true };
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
