// DB connection from env. Local dev falls back to a SQLite file.
export const env = {
    DATABASE_URL: process.env.DATABASE_URL ?? "file:./dev.db",
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN,
}
