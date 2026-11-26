export function buildApiBaseUrl(value = "") {
  const base = value.trim().replace(/\/+$/, "");
  return base.endsWith("/api") ? base : `${base}/api`;
}

export function isPublicApiRequest(config) {
  const method = (config.method || "get").toLowerCase();
  const path = (config.url || "").split(/[?#]/)[0].replace(/^\/api(?=\/)/, "");
  if (method === "post") {
    return /^\/auth\/(login|register|verify-email|resend-verification|forgot-password|verify-reset-code|reset-password)$/.test(path);
  }
  // Match known public reads explicitly; /properties/my still needs a host JWT.
  return method === "get" && (
    path === "/properties" || path === "/properties/search" ||
    /^\/properties\/\d+(?:\/(images|reviews|availability))?$/.test(path)
  );
}
