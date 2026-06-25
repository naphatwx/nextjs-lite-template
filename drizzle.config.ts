import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

// drizzle-kit does not read .env.local on its own (that is a Next.js feature).
config({ path: ".env.local" })
config({ path: ".env" })

export default defineConfig({
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    dialect: "turso",
    dbCredentials: {
        url: process.env.DATABASE_URL ?? "file:./dev.db",
        authToken: process.env.TURSO_AUTH_TOKEN,
    },
})
