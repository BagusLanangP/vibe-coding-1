import { Elysia, t } from "elysia";
import { registerUser } from "../services/users.service";

export const usersRoute = new Elysia({ prefix: "/api" })
  .post("/users", async ({ body }) => {
    const newUser = await registerUser(body);
    
    return {
      message: "User created successfully",
      data: newUser
    };
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String(),
      password: t.String(),
      role: t.String()
    })
  });
