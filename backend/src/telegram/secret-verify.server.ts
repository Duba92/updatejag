import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const EPHEMERAL_HMAC_KEY = randomBytes(32);

export function constantTimeSecretEquals(
  expected: string | undefined,
  provided: string | undefined,
): boolean {
  const cleanExpected = expected?.trim() ?? "";
  const cleanProvided = provided?.trim() ?? "";
  if (!cleanExpected || !cleanProvided) return false;

  const expectedDigest = createHmac("sha256", EPHEMERAL_HMAC_KEY)
    .update(cleanExpected, "utf8")
    .digest();
  const providedDigest = createHmac("sha256", EPHEMERAL_HMAC_KEY)
    .update(cleanProvided, "utf8")
    .digest();

  return timingSafeEqual(expectedDigest, providedDigest);
}
