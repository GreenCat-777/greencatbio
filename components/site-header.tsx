"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/social", label: "Contact" },
  { href: "/vouches", label: "Vouches" },
  { href: "/kofi-wall", label: "Ko-fi wall" },
  { href: "/pm", label: "Messages" },
]

export default function SiteHeader() {
  const path = usePathname()
  return (
    <header className="site-header">
      <Link href="/" className="site-brand">
        <Image src="/pfp.png" alt="" width={36} height={36} unoptimized priority />
        GreenCat777
      </Link>
      <nav aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path?.startsWith(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
