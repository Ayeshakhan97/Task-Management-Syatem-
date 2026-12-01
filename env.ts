/** Loads .env for command-line scripts (Next.js loads it by itself). */
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file: use the variables already in the environment.
}
