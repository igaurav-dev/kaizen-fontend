import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Kaizen - Continuous Improvement Platform',
    description: 'Advanced continuous improvement platform with security scanning and monitoring',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className="font-sans antialiased">{children}</body>
        </html>
    )
}
