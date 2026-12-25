"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { booklets, contactsBest, contactsOther } from "@/lib/site-data"
import { Cover, CoverDefs } from "@/components/kindle-covers"

const FILES: Record<string, string> = {
  "about.txt":
    "I jailbreak devices and do unintended things with them. I'm fairly retired from Kindle jailbreaking. Nowadays I'm making Zelion.",
  "contact.txt": [...contactsBest, ...contactsOther]
    .map((c) => (c.value ? `${c.name}: ${c.value}` : c.name))
    .join("\n"),
  "license.txt": "The Unlicense. No rights reserved.\nIf you paid for any of this, you got scammed.",
}

const HELP = `ls           list files and booklets
cat <file>   read a file
open <name>  open a booklet
whoami       good question
snake        play snake
clear        clear the screen
exit         back to the library`

export default function Kindle() {
  // null = library, "kterm" = terminal, anything else = a booklet id
  const [view, setView] = useState<string | null>(null)
  const [refresh, setRefresh] = useState(0)
  const screenRef = useRef<HTMLDivElement>(null)
  const lastOpened = useRef<string | null>(null)

  const index = booklets.findIndex((b) => b.id === view)

  function go(next: string | null) {
    if (next) lastOpened.current = next
    setView(next)
    setRefresh((n) => n + 1)
  }

  useEffect(() => {
    const screen = screenRef.current
    if (refresh === 0 || !screen) return
    screen.scrollTop = 0
    // Put keyboard focus where the reader now is, without scrolling the page.
    const target =
      view === null
        ? `[data-booklet="${lastOpened.current}"]`
        : view === "kterm"
          ? "input"
          : `[data-page="${view}"] h2`
    screen.querySelector<HTMLElement>(target)?.focus({ preventScroll: true })
  }, [refresh, view])

  function onKeyDown(e: React.KeyboardEvent) {
    if (view === null) return
    if (e.key === "Escape") go(null)
    if (index < 0) return
    if (e.key === "ArrowRight" && index < booklets.length - 1) go(booklets[index + 1].id)
    if (e.key === "ArrowLeft" && index > 0) go(booklets[index - 1].id)
  }

  return (
    <section className="k-device" aria-label="My Kindle projects" onKeyDown={onKeyDown}>
      <CoverDefs />
      <div className="k-screen">
        <div className="k-bar">
          {view === null ? (
            <span>GreenCat&apos;s Kindle</span>
          ) : (
            <button type="button" onClick={() => go(null)}>
              Back to library
            </button>
          )}
          <span>{view === "kterm" ? "kterm" : "Jailbroken"}</span>
        </div>

        <div className="k-content" ref={screenRef}>
          <ul className="k-library" hidden={view !== null}>
            {booklets.map((b) => (
              <li key={b.id}>
                <button type="button" data-booklet={b.id} onClick={() => go(b.id)}>
                  <Cover name={b.cover} />
                  <span>{b.title}</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" data-booklet="kterm" onClick={() => go("kterm")}>
                <Cover name="kterm" />
                <span>kterm</span>
              </button>
            </li>
          </ul>

          {booklets.map((b) => (
            <article key={b.id} data-page={b.id} className="k-page" hidden={view !== b.id}>
              <p className="k-kind">{b.kind}</p>
              <h2 tabIndex={-1}>{b.title}</h2>
              {b.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <dl>
                {b.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="k-links">
                {b.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                ))}
              </div>
            </article>
          ))}

          {view === "kterm" && <Kterm open={go} />}
        </div>

        {index >= 0 && (
          <div className="k-bar k-foot">
            <button type="button" disabled={index === 0} onClick={() => go(booklets[index - 1].id)}>
              Previous
            </button>
            <span>
              {index + 1} of {booklets.length}
            </span>
            <button type="button" disabled={index === booklets.length - 1} onClick={() => go(booklets[index + 1].id)}>
              Next
            </button>
          </div>
        )}
        {refresh > 0 && <div key={refresh} className="k-refresh" aria-hidden="true" />}
      </div>
      <div className="k-chin" aria-hidden="true">
        GC777
      </div>
    </section>
  )
}

function Kterm({ open }: { open: (id: string | null) => void }) {
  const router = useRouter()
  const [lines, setLines] = useState<string[]>(["Type help to see what works."])
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(0)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const box = formRef.current?.closest(".k-content")
    if (box) box.scrollTop = box.scrollHeight
  }, [lines])

  function run(raw: string) {
    const line = raw.trim()
    const [cmd, ...rest] = line.split(/\s+/)
    const arg = rest.join(" ").toLowerCase()
    let out = ""

    switch (cmd.toLowerCase()) {
      case "":
        break
      case "help":
        out = HELP
        break
      case "ls":
        out = [...Object.keys(FILES), ...booklets.map((b) => b.id)].join("\n")
        break
      case "cat":
        if (!arg) out = "cat: which file? Try cat about.txt"
        else if (Object.keys(FILES).includes(arg)) out = FILES[arg]
        else out = `cat: ${arg}: No such file or directory`
        break
      case "open":
      case "sh": {
        const hit = booklets.find((b) => b.id === arg || b.title.toLowerCase() === arg)
        if (hit) return open(hit.id)
        out = arg ? `${cmd}: ${arg}: not found. Try ls` : `${cmd}: which one? Try ls`
        break
      }
      case "whoami":
        out = "root"
        break
      case "snake":
        return router.push("/snake")
      case "clear":
        return setLines([])
      case "exit":
        return open(null)
      default:
        out = `sh: ${cmd}: not found`
    }
    setLines((l) => [...l, `# ${line}`, ...(out ? [out] : [])])
  }

  return (
    <div
      className="k-term"
      onClick={() => {
        // Tapping anywhere types, unless they're selecting text to copy.
        if (!window.getSelection()?.toString()) formRef.current?.querySelector("input")?.focus()
      }}
    >
      <div role="log">
        {lines.map((l, i) => (
          <pre key={i}>{l}</pre>
        ))}
      </div>
      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault()
          if (input.trim()) {
            setHistory([...history, input])
            setCursor(history.length + 1)
          }
          run(input)
          setInput("")
        }}
      >
        <span aria-hidden="true">#</span>
        <input
          aria-label="Terminal command"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
            e.preventDefault()
            const next = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)))
            setCursor(next)
            setInput(history[next] ?? "")
          }}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
