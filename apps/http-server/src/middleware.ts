import { JWT_SECRET } from "@repo/backend-common/config";
import { prisma } from "@repo/db";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization;
  // authorization: Bearer alsdkjfalsdjflasjdfaldjsfljsafljsadfljasdlj
  if (!header || !header.startsWith("Bearer")) {
    return res.status(403).json({ message: "Unauthorized" });
  }
  const token = header.split(" ")[1] ?? "";
  const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
  const username = decoded.username;
  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });
  if (!user) return res.json({ message: "Couldn't find user" });
  const userId = user.id;

  req.userId = userId;
  next();
}
