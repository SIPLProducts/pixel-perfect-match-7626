/** Email when it contains "@"; otherwise a normalized username (lowercase), or null when not a valid username. */
export function parseSignInIdentifier(value: string): { kind: "email"; email: string } | { kind: "username"; username: string } | null {
  const v = value.trim();
  if (v.includes("@")) return { kind: "email", email: v.toLowerCase() };
  return /^[A-Za-z0-9_.]{3,30}$/.test(v) ? { kind: "username", username: v.toLowerCase() } : null;
}
export const sameUsername = (a: unknown, b: string) => typeof a === "string" && a.trim().toLowerCase() === b.trim().toLowerCase();
