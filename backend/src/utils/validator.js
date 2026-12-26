import { isImageData } from "./imageData.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, termsAccepted } = body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }

  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }

  if (termsAccepted !== true) {
    return "You must accept the Terms & Conditions";
  }

  if (!isImageData(body.profilePicture)) return "A PNG, JPEG or WebP profile picture is required";

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }

  return null;
}
