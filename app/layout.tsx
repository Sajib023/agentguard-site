import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'AgentGuard — Runtime Security & Governance for AI Agents',
  description: 'Local-first runtime security firewall, Threat-Intelligence RAG + GraphRAG lineage engine, Circuit Breaker, and Model Context Protocol (MCP) Hub for agentic coding tools.',
  keywords: ['AgentGuard', 'AI agent security', 'runtime firewall', 'Threat-RAG', 'GraphRAG', 'circuit breaker', 'MCP server', 'OpenCode', 'Claude Code', 'Codex CLI', 'Google Antigravity', 'OpenClaw'],
  authors: [{ name: 'AgentGuard Team' }],
  openGraph: {
    title: 'AgentGuard — Runtime Security & Governance for AI Agents',
    description: 'Local-first runtime security firewall, Threat-Intelligence RAG + GraphRAG lineage engine, Circuit Breaker, and Model Context Protocol (MCP) Hub.',
    type: 'website',
    url: 'https://github.com/Sajib023/AgentGuard',
    siteName: 'AgentGuard',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentGuard — Runtime Security & Governance for AI Agents',
    description: 'Local-first runtime security firewall, Threat-Intelligence RAG + GraphRAG lineage engine, Circuit Breaker, and Model Context Protocol (MCP) Hub.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
