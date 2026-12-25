"use client"

import { useState } from "react"
import type { Contact } from "@/lib/site-data"

export default function ContactList({ items }: { items: Contact[] }) {
  const [copied, setCopied] = useState<string | null>(null)

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      setTimeout(() => setCopied((c) => (c === text ? null : c)), 2000)
    } catch {
      // The address is on the page as text, so it can still be selected by hand.
    }
  }

  return (
    <ul className="rows">
      {items.map((c) => (
        <li key={c.name}>
          <h3>{c.name}</h3>
          <div>
            {c.value && <p className="contact-value">{c.value}</p>}
            {c.note && <p>{c.note}</p>}
          </div>
          <div className="row-links">
            {c.href && (
              <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {c.action}
              </a>
            )}
            {c.value && (
              <button type="button" onClick={() => copy(c.value!)}>
                <span aria-live="polite">{copied === c.value ? "Copied" : "Copy"}</span>
                <span className="sr-only"> {c.name} address</span>
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
