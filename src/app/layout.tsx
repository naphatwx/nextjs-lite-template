import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: "Next.js Lite Template",
    description: "Minimal Next.js + Drizzle + SQLite starter",
}

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
