import { NextResponse } from "next/server"
import { db } from "@/db"
import { todos } from "@/db/schema"

export async function GET() {
    const rows = await db.select().from(todos)
    return NextResponse.json(rows)
}

export async function POST(request: Request) {
    const body = (await request.json()) as { title?: string }
    if (!body.title?.trim()) {
        return NextResponse.json(
            { error: "title is required" },
            { status: 400 },
        )
    }
    const [created] = await db
        .insert(todos)
        .values({ title: body.title.trim() })
        .returning()
    return NextResponse.json(created, { status: 201 })
}
