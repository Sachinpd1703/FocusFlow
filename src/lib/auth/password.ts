// src/lib/auth/password.ts
import crypto from "crypto";

/**
 * Hashes a plain text password using Node's native crypto PBKDF2 function.
 * @param password The plain text password to hash
 * @returns A string in the format "salt:hash"
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verifies a plain text password against a stored "salt:hash" string.
 * @param password The plain text password to verify
 * @param storedHash The stored "salt:hash" string
 * @returns True if the password is valid, false otherwise
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [salt, originalHash] = storedHash.split(":");
    if (!salt || !originalHash) {
      return false;
    }
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
    return hash === originalHash;
  } catch (error) {
    console.error("Password verification error:", error);
    return false;
  }
}
