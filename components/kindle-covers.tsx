import type { Booklet } from "@/lib/site-data"

const INK = "#1d1e1c"
const MID = "#7b7d78"
const LIGHT = "#b4b6b0"
const PALE = "#e4e6df"

// Grayscale covers. The dot screens copy how e-ink fakes extra shades.
export function CoverDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <pattern id="dots-a" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1.3" height="1.3" fill={INK} />
        </pattern>
        <pattern id="dots-b" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill={INK} />
          <rect width="1.2" height="1.2" fill="#d3d5ce" />
        </pattern>
      </defs>
    </svg>
  )
}

const art: Record<Booklet["cover"] | "kterm", React.ReactNode> = {
  alpine: (
    <>
      <rect width="90" height="120" fill={LIGHT} />
      <rect width="90" height="120" fill="url(#dots-a)" opacity=".45" />
      <path d="M-10 120 38 38l50 82z" fill={INK} />
      <path d="M38 38 26 59l8-4 5 7 6-6 6 6z" fill={PALE} />
      <path d="M40 120 70 70l34 50z" fill="url(#dots-b)" />
    </>
  ),
  alpine2: (
    <>
      <rect width="90" height="120" fill={INK} />
      <circle cx="62" cy="34" r="15" fill={PALE} />
      <path d="M-20 120 26 52l46 68z" fill={MID} />
      <path d="M20 120 62 66l44 54z" fill={LIGHT} />
      <path d="M20 120 62 66v54z" fill="url(#dots-a)" />
    </>
  ),
  yaac: (
    <>
      <rect width="90" height="120" fill={PALE} />
      {[3, 2, 1, 0].map((i) => (
        <path
          key={i}
          d={`M12 ${44 + i * 15}l33-22 33 22-33 22z`}
          fill={i % 2 ? "url(#dots-b)" : PALE}
          stroke={INK}
          strokeWidth="2"
        />
      ))}
    </>
  ),
  ubuntu: (
    <>
      <rect width="90" height="120" fill={MID} />
      <rect width="90" height="120" fill="url(#dots-a)" opacity=".5" />
      <circle cx="45" cy="60" r="23" fill="none" stroke={PALE} strokeWidth="9" />
      {[0, 120, 240].map((a) => (
        <circle key={a} cx="45" cy="30" r="8" fill={PALE} stroke={INK} strokeWidth="3" transform={`rotate(${a} 45 60)`} />
      ))}
    </>
  ),
  fedora: (
    <>
      <rect width="90" height="120" fill={PALE} />
      <circle cx="45" cy="60" r="33" fill={INK} />
      <path d="M59 40h-5c-7 0-11 5-11 11v22c0 6-4 9-9 9M32 59h24" fill="none" stroke={PALE} strokeWidth="7" />
    </>
  ),
  sox: (
    <>
      <rect width="90" height="120" fill={INK} />
      {[14, 30, 52, 74, 46, 62, 34, 20, 40, 16].map((h, i) => (
        <rect key={i} x={10 + i * 7.2} y={60 - h / 2} width="4" height={h} fill={i > 5 ? MID : PALE} />
      ))}
    </>
  ),
  bluetooth: (
    <>
      <rect width="90" height="120" fill={LIGHT} />
      <circle cx="45" cy="60" r="52" fill="url(#dots-a)" opacity=".5" />
      <circle cx="45" cy="60" r="34" fill={PALE} />
      <path d="M32 47l26 26-13 13V34l13 13-26 26" fill="none" stroke={INK} strokeWidth="5" />
    </>
  ),
  files: (
    <>
      <rect width="90" height="120" fill={MID} />
      <path d="M32 24h42v62H32z" fill="url(#dots-b)" />
      <path d="M25 31h42v62H25z" fill={LIGHT} stroke={INK} strokeWidth="1.5" />
      <path d="M18 38h30l12 12v50H18z" fill={PALE} stroke={INK} strokeWidth="1.5" />
      <path d="M48 38v12h12M25 62h27M25 71h27M25 80h18" fill="none" stroke={INK} strokeWidth="1.8" />
    </>
  ),
  kterm: (
    <>
      <rect width="90" height="120" fill={PALE} />
      <rect x="9" y="30" width="72" height="60" fill={INK} />
      <path d="M18 46l10 9-10 9" fill="none" stroke={PALE} strokeWidth="4" />
      <rect x="34" y="62" width="18" height="4" fill={PALE} />
    </>
  ),
}

export function Cover({ name }: { name: keyof typeof art }) {
  return (
    <svg viewBox="0 0 90 120" preserveAspectRatio="xMidYMid slice" className="k-cover" aria-hidden="true">
      {art[name]}
    </svg>
  )
}
