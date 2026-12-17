import { Request, Response } from "express";
import * as users from "../services/users.service";
import { HttpError } from "../middleware/errors";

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
