import path from "node:path";

const BASE_DIR = path.resolve("/srv/uploads");

export function resolveSafeUploadPath(fileName) {
  const resolved = path.resolve(BASE_DIR, path.basename(String(fileName)));
  if (!resolved.startsWith(BASE_DIR + path.sep)) {
    throw new Error("Invalid file path");
  }
  return resolved;
}
