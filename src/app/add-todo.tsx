"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export function AddTodo() {
    const router = useRouter()
    const [title, setTitle] = useState("")
    const [pending, setPending] = useState(false)

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault()
        if (!title.trim()) return
        setPending(true)
        await fetch("/api/todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title }),
        })
        setTitle("")
        setPending(false)
        router.refresh()
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
            <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="New todo"
                className="flex-1 rounded border border-gray-300 px-3 py-2"
            />
            <button
                type="submit"
                disabled={pending}
                className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
            >
                Add
            </button>
        </form>
    )
}
