import { db } from "@/db"
import { todos } from "@/db/schema"
import { AddTodo } from "./add-todo"

export const dynamic = "force-dynamic"

export default async function Home() {
    const items = await db.select().from(todos)

    return (
        <main className="mx-auto max-w-md p-8">
            <h1 className="text-2xl font-bold">Todos</h1>
            <p className="mt-1 text-sm text-gray-500">
                Next.js + Drizzle + SQLite demo
            </p>
            <AddTodo />
            <ul className="mt-6 space-y-2">
                {items.map((todo) => (
                    <li
                        key={todo.id}
                        className="rounded border border-gray-200 px-3 py-2"
                    >
                        {todo.title}
                    </li>
                ))}
                {items.length === 0 && (
                    <li className="text-sm text-gray-400">No todos yet.</li>
                )}
            </ul>
        </main>
    )
}
