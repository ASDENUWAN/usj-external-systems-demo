import { createHash, timingSafeEqual } from "node:crypto";

import { demoSystems } from "./demoSystems.js";

function send(res, status, data) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function tokenMatches(received, expected) {
  const left = createHash("sha256").update(received).digest();

  const right = createHash("sha256").update(expected).digest();

  return timingSafeEqual(left, right);
}

function authorize(req, res, systemCode) {
  const system = demoSystems[systemCode];

  if (!system) {
    send(res, 404, {
      message: "System not found.",
    });

    return null;
  }

  const expectedToken = process.env[system.tokenEnvironmentKey];

  // Fail closed if the server has not
  // been configured with a strong API key.
  if (typeof expectedToken !== "string" || expectedToken.length < 32) {
    send(res, 503, {
      message: "System API is not configured.",
    });

    return null;
  }

  const authorization = req.headers?.authorization ?? "";

  const match = /^Bearer ([^\s]+)$/i.exec(authorization);

  if (!match || !tokenMatches(match[1], expectedToken)) {
    send(res, 401, {
      message: "Unauthorized API request.",
    });

    return null;
  }

  return system;
}

function publicUser(user) {
  return {
    external_user_id: user.external_user_id,
    username: user.username,
    student_id: user.student_id,
    employee_id: user.employee_id,
    display_name: user.display_name,
    active: user.active,
    role: user.role,
    is_system_head: user.active && user.role === "system_head",
  };
}

/**
 * POST /api/{system}/verify
 */
export function verifySystemUser(req, res, systemCode) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");

    return send(res, 405, {
      message: "Method not allowed.",
    });
  }

  const system = authorize(req, res, systemCode);

  if (!system) return;

  let body;

  try {
    body = req.body;
  } catch {
    return send(res, 400, {
      message: "Invalid JSON body.",
    });
  }

  const allowedIdentifiers = [
    "username",
    "student_id",
    "employee_id",
    "external_user_id",
  ];

  const identifierType = body?.identifier_type;
  const identifier = body?.identifier;

  if (
    !allowedIdentifiers.includes(identifierType) ||
    typeof identifier !== "string" ||
    !identifier.trim() ||
    identifier.length > 100
  ) {
    return send(res, 422, {
      message: "Provide a valid identifier_type and identifier.",
    });
  }

  const value = identifier.trim().toLowerCase();

  const user = system.users.find((item) => {
    const field = item[identifierType];

    return typeof field === "string" && field.toLowerCase() === value;
  });

  if (!user) {
    return send(res, 200, {
      system: system.code,
      exists: false,
      active: false,
      is_system_head: false,
      user: null,
    });
  }

  return send(res, 200, {
    system: system.code,
    exists: true,
    active: user.active,
    is_system_head: user.active && user.role === "system_head",
    user: publicUser(user),
  });
}

/**
 * GET /api/{system}/users
 *
 * Returns a searchable, paginated directory.
 * Includes inactive users for admin review.
 */
export function listSystemUsers(req, res, systemCode) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return send(res, 405, {
      message: "Method not allowed.",
    });
  }

  const system = authorize(req, res, systemCode);

  if (!system) return;

  const rawPage = req.query?.page ?? "1";
  const rawPerPage = req.query?.per_page ?? "20";
  const rawSearch = req.query?.search ?? "";

  const page = Number(rawPage);
  const perPage = Number(rawPerPage);

  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    !Number.isSafeInteger(perPage) ||
    perPage < 1 ||
    perPage > 50 ||
    typeof rawSearch !== "string" ||
    rawSearch.length > 100
  ) {
    return send(res, 422, {
      message: "Invalid pagination or search parameters.",
    });
  }

  const search = rawSearch.trim().toLowerCase();

  const filtered = system.users.filter((user) => {
    if (!search) return true;

    return [
      user.external_user_id,
      user.username,
      user.display_name,
      user.student_id,
      user.employee_id,
    ].some(
      (field) =>
        typeof field === "string" && field.toLowerCase().includes(search),
    );
  });

  const start = (page - 1) * perPage;

  return send(res, 200, {
    system: system.code,

    data: filtered.slice(start, start + perPage).map(publicUser),

    meta: {
      current_page: page,
      per_page: perPage,
      last_page: Math.max(1, Math.ceil(filtered.length / perPage)),
      total: filtered.length,
    },
  });
}
