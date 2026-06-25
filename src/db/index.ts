import { createClient } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "@/db/schema"
import { env } from "@/env"

// Same driver for local file and Turso cloud — switch via DATABASE_URL.
const client = createClient({
    url: env.DATABASE_URL,
    authToken: env.TURSO_AUTH_TOKEN,
})

export const db = drizzle(client, { schema })
