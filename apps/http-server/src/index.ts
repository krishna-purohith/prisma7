import "dotenv/config";
import express from "express";
const PORT = 3001;
import { prisma } from "@repo/db";
import { JWT_SECRET } from "@repo/backend-common/config";
import { CreateUserSchema, RoomSchema, SigninSchema } from "@repo/common/types";
import jwt from "jsonwebtoken";
import { authMiddleware } from "./middleware";

const app = express();
app.use(express.json());
app.post("/signup", async (req, res) => {
  const parsedBody = CreateUserSchema.safeParse(req.body);
  if (!parsedBody.success) {
    return res.json({ error: parsedBody.error.message });
  }
  const user = await prisma.user.create({
    data: parsedBody.data,
  });
  if (!user) return res.json({ message: "Db releated error" });
  res.json({ user });
});

app.post("/signin", (req, res) => {
  const parsed = SigninSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.json({ error: parsed.error.message });
  }
  const token = jwt.sign({ username: parsed.data.username }, JWT_SECRET);
  res.json({ token });
});

app.post("/room", authMiddleware, async (req, res) => {
  const parsedBody = RoomSchema.safeParse(req.body);
  if (!parsedBody.success) return res.json({ error: parsedBody.error.message });
  const userId = req.userId;
  res.json({ userId, body: req.body });
});

app.listen(3001, () => console.log("http-server started on", PORT));
