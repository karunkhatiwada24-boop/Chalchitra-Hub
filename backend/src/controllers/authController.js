import { isImageData } from "../utils/imageData.js";
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import { createUser, findByEmail, findById, updatePicture } from "../models/userModel.js";

export async function register(req, res) {
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(name, email, passwordHash, req.body.termsAccepted, req.body.profilePicture);

  res.status(201).json({
    message: "Registered successfully",
    user,
  });
}

export async function login(req, res) {
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);

  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user);
  res.cookie(COOKIE_NAME, token, cookieOptions);

  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      profile_picture: user.profile_picture,
      created_at: user.created_at,
    },
  });
}

export async function me(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  res.json({ user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function setPicture(req, res) {
  if (!isImageData(req.body?.profilePicture)) throw new AppError("Choose a PNG, JPEG or WebP image up to 2 MB", 400);
  const user = await updatePicture(req.userId, req.body.profilePicture);
  if (!user) throw new AppError("User not found", 404);
  res.json({ user });
}
