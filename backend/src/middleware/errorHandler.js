export function errorHandler(err, req, res, _next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (err.code === "23505") {
    return res.status(409).json({ message: "Record already exists" });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }

  return res.status(status).json({
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}
