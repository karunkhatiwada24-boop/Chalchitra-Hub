import { AppError } from "../utils/AppError.js";

export function validateBody(validator) {
  return (req, res, next) => {
    const error = validator(req.body);
    if (error) {
      throw new AppError(error, 400);
    }
    next();
  };
}
