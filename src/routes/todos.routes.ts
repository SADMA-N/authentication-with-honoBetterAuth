import { Hono } from "hono";
import { authMiddleware } from "../middlewares/auth.middleware";
import { HonoEnv } from "../types";
import { getTodosByUserId, insertTodo } from "../db/queries";
import { createTodoValidator } from "../validators/createTodo.validator";

export const todosRoutes = new Hono<HonoEnv>();

todosRoutes.use(authMiddleware);

todosRoutes.get("/", async (c) => {
  const user = c.get("user");

  try {
    const todoList = await getTodosByUserId(user.id);
    return c.json({ todos: todoList });
  } catch (error) {
    console.error("Error fetching todos:", error);
    return c.json({ error: "Failed to fetch todos" }, 500);
  }
});

//creating a todo
todosRoutes.post("/", createTodoValidator, async (c) => {
  const user = c.get("user");
  const todoData = c.req.valid("json");

  try {
    const newTodo = await insertTodo({ ...todoData, userId: user.id });

    return c.json({ todo: newTodo }, 201);
  } catch (error) {
    console.error("Error creating todo:", error);

    return c.json({ error: "Failed to create todo" }, 500);
  }
});
