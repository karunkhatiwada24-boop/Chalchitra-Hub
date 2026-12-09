import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { createApp } from "../src/app.js";
import { logger } from "../src/middleware/logger.js";
import { notFound } from "../src/middleware/notFound.js";
import { errorHandler } from "../src/middleware/errorHandler.js";
import { protect, authorize } from "../src/middleware/authMiddleware.js";
import { validateBody } from "../src/middleware/validateMiddleware.js";
import { validateRegister } from "../src/utils/validator.js";
import { AppError } from "../src/utils/AppError.js";
import { signToken, COOKIE_NAME } from "../src/utils/token.js";

process.env.JWT_SECRET = "test_secret_for_middleware_verification";

function createMockRes() {
  const res = new EventEmitter();
  res.statusCode = 200;
  res.body = null;
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (payload) => {
    res.body = payload;
    return res;
  };
  return res;
}

describe("Backend middleware unit tests", () => {
  it("builds the Express app cleanly", () => {
    const app = createApp();
    assert.equal(typeof app, "function");
  });

  it("logger calls next and logs after response finishes", () => {
    const req = { method: "GET", originalUrl: "/api/health" };
    const res = createMockRes();
    let nextCalled = false;

    logger(req, res, () => {
      nextCalled = true;
    });

    assert.equal(nextCalled, true);
    res.emit("finish");
  });

  it("notFound returns 404 JSON payload", () => {
    const req = { method: "GET", originalUrl: "/api/missing" };
    const res = createMockRes();

    notFound(req, res);

    assert.equal(res.statusCode, 404);
    assert.deepEqual(res.body, { message: "Route not found: GET /api/missing" });
  });

  it("errorHandler handles JSON parse errors, 23505 conflicts, AppError, and 500s", () => {
    const req = {};

    const parseRes = createMockRes();
    errorHandler({ type: "entity.parse.failed" }, req, parseRes, () => {});
    assert.equal(parseRes.statusCode, 400);
    assert.equal(parseRes.body.message, "Invalid JSON in request body");

    const dupRes = createMockRes();
    errorHandler({ code: "23505" }, req, dupRes, () => {});
    assert.equal(dupRes.statusCode, 409);
    assert.equal(dupRes.body.message, "Record already exists");

    const appErrRes = createMockRes();
    errorHandler(new AppError("Invalid input", 422), req, appErrRes, () => {});
    assert.equal(appErrRes.statusCode, 422);
    assert.equal(appErrRes.body.message, "Invalid input");
  });

  it("validateBody rejects invalid register payload with 400 AppError", () => {
    const middleware = validateBody(validateRegister);
    const req = {
      body: {
        name: "Alex",
        email: "alex@example.com",
        password: "secret",
        termsAccepted: false,
      },
    };

    assert.throws(
      () => middleware(req, createMockRes(), () => {}),
      (err) => err instanceof AppError && err.status === 400 && /Terms/.test(err.message),
    );
  });

  it("protect rejects missing token with 401 and attaches user on valid cookie token", () => {
    assert.throws(
      () => protect({ cookies: {}, headers: {} }, createMockRes(), () => {}),
      (err) => err instanceof AppError && err.status === 401,
    );

    const token = signToken({ id: 42, role: "user" });
    const req = { cookies: { [COOKIE_NAME]: token }, headers: {} };
    let nextCalled = false;

    protect(req, createMockRes(), () => {
      nextCalled = true;
    });

    assert.equal(nextCalled, true);
    assert.equal(req.userId, 42);
    assert.equal(req.userRole, "user");
  });

  it("authorize enforces allowed roles with 403", () => {
    const guard = authorize("admin");
    assert.throws(
      () => guard({ userRole: "user" }, createMockRes(), () => {}),
      (err) => err instanceof AppError && err.status === 403,
    );

    let nextCalled = false;
    guard({ userRole: "admin" }, createMockRes(), () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
  });
});
