import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export const registerUser = async (data: any) => {
  const { name, email, password, role } = data;

  // Hash password
  const hashedPassword = await Bun.password.hash(password);

  // Insert user
  await db.insert(users).values({
    name,
    email,
    password: hashedPassword,
    role,
  });

  // Fetch the created user (to get generated ID and timestamps)
  const [newUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);

  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};
