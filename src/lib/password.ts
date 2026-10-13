export type Strength = "weak" | "medium" | "strong";

export function passwordStrength(password: string): Strength {
  if (password.length < 6) return "weak";
  if (password.length < 12) return "medium";
  const classes = [/[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) =>
    r.test(password)
  ).length;
  return classes >= 3 ? "strong" : "medium";
}

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

export function generatePassword(length = 20): string {
  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (v) => CHARS[v % CHARS.length]).join("");
}
