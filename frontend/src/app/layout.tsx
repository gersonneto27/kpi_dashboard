import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { AuthProvider } from "@/hooks/use-auth"
import "./globals.css"
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ecosistema ACI",
  description: "Visão geral do desempenho dos parceiros",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
