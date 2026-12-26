"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { supabaseBrowser as supabase } from "@/lib/supabase-browser"

type Vouch = { id: string; name: string; body: string }

// Always shown first: Kindlemodshelfguy (KindleModShelf) and MonkeyInPrivate (MIP Wiki).
const PINNED = ["a3b8b749-eb79-40e7-93d9-0763939fae1d", "6999937c-de51-4f8e-8891-064914616074", "0c686552-f872-46c9-882a-2d1cf24b9737"]

// The pinned vouches, then the newest one. Only approved vouches that were confirmed by email.
export default function HomeVouches() {
  const [vouches, setVouches] = useState<Vouch[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    supabase
      .from("vouches")
      .select("id, name, body")
      .eq("admin_approved", true)
      .eq("user_confirmed", true)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!live) return
        const all: Vouch[] = data ?? []
        const pinned = PINNED.flatMap((id) => all.filter((v) => v.id === id))
        const newest = all.filter((v) => !PINNED.includes(v.id))
        setVouches([...pinned, ...newest].slice(0, 3))
        setLoading(false)
      })
    return () => {
      live = false
    }
  }, [])

  return (
    <>
      {(loading || vouches.length > 0) && (
        <div className="quotes" aria-busy={loading}>
          {vouches.map((v) => (
            <figure key={v.id}>
              <blockquote>{v.body}</blockquote>
              <figcaption>{v.name}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <p>
        <Link href="/vouches">Read all the vouches, or leave one</Link>
      </p>
    </>
  )
}
