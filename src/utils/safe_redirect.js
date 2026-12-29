const ALLOWED_PATHS = new Set(["/dashboard", "/settings", "/billing"]);

export function safeRedirectTarget(raw) {
  if (typeof raw === "string" && ALLOWED_PATHS.has(raw)) {
    return raw;
  }
  return "/dashboard";
}
