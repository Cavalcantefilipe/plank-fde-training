import "server-only";

/** Public deployment information. Keep all environment reads in this module. */
export const config = {
  environment: process.env.VERCEL_ENV || "local",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
} as const;
