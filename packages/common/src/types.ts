import { z } from "zod";

const CreateUserSchema = z.object({
  username: z.string().min(4),
  password: z.string().min(4),
  name: z.string(),
});

const SigninSchema = z.object({
  username: z.string().min(4),
  password: z.string().min(4),
});

const RoomSchema = z.object({
  slug: z.string(),
});

export { CreateUserSchema, SigninSchema, RoomSchema };
