import { Request, Response } from "express";
import * as users from "../services/users.service";
import { HttpError } from "../middleware/errors";
import bycrpt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function register(req: Request, res: Response) {
  const { password, email } = req.body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    throw new HttpError(
      400,
      "email and a password of at least 8 characters are required",
    );
  }

  try {
    const user = await users.createUser(email, password);
    return res.status(201).json(user);
  } catch (error) {
    if ((error as { code?: string }).code === "23505") {
      throw new HttpError(409, "Email already registered");
    }
    throw error;
  }
}

export async function login(req: Request, res: Response) {
  const {email, password} = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    throw new HttpError(400, "email and password are required")
  }

  const user = await users.findByEmail(email);
  const ok = user ? await bycrpt.compare(password, user.password_hash) : false;

  if (!user || !ok) throw new HttpError(401, "Invalid email or password");

  const token = jwt.sign(
    {sub: String(user.id), email: user.email},
    process.env.JWT_SECRET!,
    {expiresIn: "1h"}
  )

  res.json({token});
}