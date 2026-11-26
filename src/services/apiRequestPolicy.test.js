import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { buildApiBaseUrl, isPublicApiRequest } from "./apiRequestPolicy.js";

test("base URL supports a host or an existing /api suffix", () => {
  for (const value of ["https://elitebnb-backend.onrender.com", "https://elitebnb-backend.onrender.com/", "https://elitebnb-backend.onrender.com/api", "https://elitebnb-backend.onrender.com/api/"]) {
    assert.equal(buildApiBaseUrl(value), "https://elitebnb-backend.onrender.com/api");
  }
  assert.equal(buildApiBaseUrl(""), "/api");
});

test("authentication and public property requests omit stored tokens", () => {
  for (const url of ["/auth/login", "/auth/register", "/auth/verify-email", "/auth/resend-verification", "/auth/forgot-password", "/auth/verify-reset-code", "/auth/reset-password"]) {
    assert.equal(isPublicApiRequest({ method: "post", url }), true);
  }
  for (const url of ["/properties?status=ACTIVE", "/api/properties", "/properties/search", "/properties/1", "/properties/1/images", "/properties/1/reviews", "/properties/1/availability"]) {
    assert.equal(isPublicApiRequest({ method: "get", url }), true);
  }
});

test("host management and all other protected requests retain JWT handling", () => {
  for (const url of ["/properties/my", "/bookings/my", "/payments/booking/1", "/user/profile", "/admin/users"]) {
    assert.equal(isPublicApiRequest({ method: "get", url }), false);
  }
  for (const method of ["post", "put", "patch", "delete"]) {
    assert.equal(isPublicApiRequest({ method, url: "/properties/1" }), false);
  }
});

test("actual interceptor removes stale public tokens and attaches protected tokens", () => {
  let interceptor;
  const source = readFileSync(new URL("./api.js", import.meta.url), "utf8")
    .replace(/^import .*;\r?\n/gm, "")
    .replace("import.meta.env.VITE_API_BASE_URL", '"https://elitebnb-backend.onrender.com"')
    .replace("export default api;", "");
  runInNewContext(source, {
    buildApiBaseUrl,
    isPublicApiRequest,
    localStorage: { getItem: () => "stored-token" },
    axios: { create: () => ({ interceptors: { request: { use: (callback) => { interceptor = callback; } } } }) },
  });
  for (const request of [{ method: "post", url: "/auth/login" }, { method: "get", url: "/properties?status=ACTIVE" }]) {
    const result = interceptor({ ...request, headers: { Authorization: "Bearer expired", authorization: "Bearer expired" } });
    assert.equal(result.headers.Authorization, undefined);
    assert.equal(result.headers.authorization, undefined);
  }
  const protectedRequest = interceptor({ method: "get", url: "/properties/my", headers: {} });
  assert.equal(protectedRequest.headers.Authorization, "Bearer stored-token");
});
