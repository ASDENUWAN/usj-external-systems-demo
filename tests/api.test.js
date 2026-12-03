import test from "node:test";
import assert from "node:assert/strict";

import simsVerify from "../api/sims/verify.js";
import simsUsers from "../api/sims/users.js";
import hrmsVerify from "../api/hrms/verify.js";
import libraryVerify from "../api/library/verify.js";

const SIMS_KEY = "test-sims-token-12345678901234567890";
const HRMS_KEY = "test-hrms-token-12345678901234567890";
const LIBRARY_KEY = "test-library-token-12345678901234567";

process.env.SIMS_API_KEY = SIMS_KEY;
process.env.HRMS_API_KEY = HRMS_KEY;
process.env.LIBRARY_API_KEY = LIBRARY_KEY;

function call(
  handler,
  { method = "POST", token = SIMS_KEY, body = {}, query = {} } = {},
) {
  const req = {
    method,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    body,
    query,
  };

  const res = {
    statusCode: 200,
    payload: null,
    setHeader() {
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.payload = data;
      return this;
    },
  };

  handler(req, res);

  return {
    status: res.statusCode,
    body: res.payload,
  };
}

test("SIMS active student is verified", () => {
  const response = call(simsVerify, {
    body: {
      identifier_type: "username",
      identifier: "demo_student",
    },
  });

  assert.equal(response.status, 200);
  assert.equal(response.body.exists, true);
  assert.equal(response.body.active, true);
  assert.equal(response.body.is_system_head, false);
});

test("SIMS head is identified correctly", () => {
  const response = call(simsVerify, {
    body: {
      identifier_type: "employee_id",
      identifier: "EMP1001",
    },
  });

  assert.equal(response.body.exists, true);
  assert.equal(response.body.is_system_head, true);
});

test("Inactive student is not eligible", () => {
  const response = call(simsVerify, {
    body: {
      identifier_type: "student_id",
      identifier: "STU1002",
    },
  });

  assert.equal(response.body.exists, true);
  assert.equal(response.body.active, false);
});

test("Unknown user returns exists false", () => {
  const response = call(simsVerify, {
    body: {
      identifier_type: "username",
      identifier: "unknown_user",
    },
  });

  assert.equal(response.body.exists, false);
});

test("User from HRMS does not belong to SIMS", () => {
  const response = call(simsVerify, {
    body: {
      identifier_type: "username",
      identifier: "demo_hr_employee",
    },
  });

  assert.equal(response.body.exists, false);
});

test("Invalid API token is rejected", () => {
  const response = call(simsVerify, {
    token: "invalid-token",
    body: {
      identifier_type: "username",
      identifier: "demo_student",
    },
  });

  assert.equal(response.status, 401);
});

test("SIMS directory returns users", () => {
  const response = call(simsUsers, {
    method: "GET",
    token: SIMS_KEY,
  });

  assert.equal(response.status, 200);
  assert.equal(response.body.meta.total, 3);
});

test("User list is protected", () => {
  const response = call(simsUsers, {
    method: "GET",
    token: null,
  });

  assert.equal(response.status, 401);
});

test("Shared user exists in HRMS", () => {
  const response = call(hrmsVerify, {
    token: HRMS_KEY,
    body: {
      identifier_type: "username",
      identifier: "demo_shared_user",
    },
  });

  assert.equal(response.body.exists, true);
});

test("Shared user also exists in Library", () => {
  const response = call(libraryVerify, {
    token: LIBRARY_KEY,
    body: {
      identifier_type: "username",
      identifier: "demo_shared_user",
    },
  });

  assert.equal(response.body.exists, true);
});
