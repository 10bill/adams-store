import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Connexion admin très simple : un mot de passe défini dans .env.local (ADMIN_PASSWORD).
// Après connexion, un cookie contient une empreinte (SHA-256) du mot de passe et du secret.

export const ADMIN_COOKIE = "adams_admin";

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function sessionToken() {
  const data = new TextEncoder().encode(
    `${process.env.ADMIN_PASSWORD || ""}:${process.env.ADMIN_SECRET || ""}`
  );
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function checkPassword(input) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  return safeEqual(input, expected);
}

export async function createSessionValue() {
  return sessionToken();
}

export async function isAdmin() {
  // cookies() est lu en premier pour que Next traite toujours ces pages comme dynamiques.
  const jar = await cookies();
  if (!process.env.ADMIN_PASSWORD) return false;
  const value = jar.get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  return safeEqual(value, await sessionToken());
}

// À appeler en haut de chaque page admin.
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
