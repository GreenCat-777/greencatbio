// All the info on the home and contact pages lives here.
// Edit this file to add a project or change a link.

export type SiteLink = { label: string; href: string }

export type Booklet = {
  id: string
  title: string
  cover: "alpine" | "alpine2" | "yaac" | "ubuntu" | "fedora" | "sox" | "bluetooth" | "files"
  kind: string
  body: string[]
  facts: [string, string][]
  links: SiteLink[]
}

const gh = (repo: string) => `https://github.com/GreenCat-777/${repo}`
const WIKI = "https://wiki.greencat777.xyz"
const MIP = "https://mip-wiki.pages.dev/database"

// Shown inside the Kindle on the home page.
export const booklets: Booklet[] = [
  {
    id: "quickalpine",
    title: "QuickAlpine",
    cover: "alpine",
    kind: "Installer",
    body: [
      "Installs, launches and uninstalls Alpine Linux on a jailbroken Kindle, all from booklets on the home screen.",
      "Get this one if you want a user friendly experience. Copy the install script to your documents folder, then tap it.",
    ],
    facts: [
      ["Version", "4.3 (March 2026)"],
      ["Needs", "Jailbreak, Wi-Fi to install"],
    ],
    links: [
      { label: "Download", href: `${gh("QuickAlpine")}/releases/latest` },
      { label: "Docs", href: `${WIKI}/quickalpine.html` },
    ],
  },
  {
    id: "quickalpine-better",
    title: "QuickAlpine (better)",
    cover: "alpine2",
    kind: "Installer",
    body: [
      "Same idea as QuickAlpine, but it downloads the newer Alpine build, which was named Alpine (better).",
      "Is it actually better? Not really. Some people (including me) even consider it worse.",
    ],
    facts: [["Needs", "Jailbreak"]],
    links: [
      { label: "Download", href: `${gh("QuickAlpine-better-")}/releases/latest` },
      { label: "Docs", href: `${WIKI}/quick.html` },
    ],
  },
  {
    id: "quickyaacalt",
    title: "QuickYAACALT",
    cover: "yaac",
    kind: "Installer",
    body: [
      "Yet another Alpine chroot. It's a small base image that's mostly shell, for people who want to put their own stuff on top.",
      "The ALT ones can be installed next to your other Alpines.",
    ],
    facts: [
      ["Needs", "Jailbreak, armhf Kindle"],
      ["Note", "Know what you're doing first"],
    ],
    links: [
      { label: "Download", href: `${gh("QuickAlpineYAAC-ALT-")}/releases/latest` },
      { label: "Docs", href: `${WIKI}/quick.html` },
    ],
  },
  {
    id: "ubuntu",
    title: "Ubuntu for Kindle",
    cover: "ubuntu",
    kind: "Linux port",
    body: [
      "An Ubuntu shell for Kindle. You run it from KTerm.",
      "There's no GUI, I haven't figured that out yet. If you have, message me.",
    ],
    facts: [
      ["Version", "1.0"],
      ["Needs", "Jailbreak, armhf, KTerm"],
    ],
    links: [
      { label: "Download", href: `${gh("ubuntu_kindle")}/releases/latest` },
      { label: "Source", href: gh("ubuntu_kindle") },
    ],
  },
  {
    id: "fedora",
    title: "Fedora for Kindle",
    cover: "fedora",
    kind: "Linux port",
    body: [
      "A Fedora shell for Kindle, started from a booklet or from KTerm.",
      "I don't know why you would use this, but it's here.",
    ],
    facts: [
      ["Version", "1.0"],
      ["Needs", "Jailbreak, armhf"],
    ],
    links: [
      { label: "Download", href: `${gh("fedora_kindle")}/releases/latest` },
      { label: "Source", href: gh("fedora_kindle") },
    ],
  },
  {
    id: "soxui",
    title: "SoxUI",
    cover: "sox",
    kind: "App",
    body: [
      "A touch interface for the Sox media player, built with Penguins184's IllusionUtild. Works on both HF and SF Kindles.",
      "It's kinda poorly built, but cool, right?",
    ],
    facts: [
      ["Version", "1.0"],
      ["Needs", "Jailbreak, Sox"],
    ],
    links: [
      { label: "Download", href: `${gh("SoxUI")}/releases/latest` },
      { label: "Source", href: gh("SoxUI") },
    ],
  },
  {
    id: "bluetooth",
    title: "Bluetooth scripts",
    cover: "bluetooth",
    kind: "Scriptlets",
    body: [
      "Amazon hides the Bluetooth setting if your Kindle is deregistered or set to a region without Audible. The hardware is still in there.",
      "These add booklets that turn it on and off.",
    ],
    facts: [["Needs", "Jailbreak, Kindle with Bluetooth"]],
    links: [{ label: "Guide and download", href: `${MIP}/bluetooth/` }],
  },
  {
    id: "scriptlets",
    title: "Small scriptlets",
    cover: "files",
    kind: "Scriptlets",
    body: [
      "Copy one to your documents folder and it shows up as a book. Tap it to run it.",
      "Fake registration adapts Hanspeter's original script, so you can use a Kindle without an Amazon account or the pop-ups.",
    ],
    facts: [["Needs", "Jailbreak"]],
    links: [
      { label: "SF or HF checker", href: "https://kindlemodshelf.me/architecture-detector" },
      { label: "Keep files when deregistering", href: `${MIP}/preservefilesonderegister/` },
      { label: "Turn off crash logs", href: `${MIP}/crashlog/` },
      { label: "Fake registration", href: "https://kindlemodshelf.me/othercoolstuff" },
    ],
  },
]

export const webTools: { name: string; text: string; links: SiteLink[] }[] = [
  {
    name: "Audiobook Player",
    text: "I needed an audiobook player for PC, so I built one. It runs in a browser, and now I made an app for PC and Mac.",
    links: [
      { label: "Open", href: "https://audiobookplayer.greencat777.xyz" },
      { label: "Get the app", href: `${gh("audiobookplayerapp")}/releases/latest` },
    ],
  },
  {
    name: "QR Beam",
    text: "Moves files from one device to another by scanning QR codes with the camera. I made this because of a stupid LinkedIn post.",
    links: [
      { label: "Open", href: "https://qrtransfer-omega.vercel.app" },
      { label: "Source", href: gh("qrtransfer") },
    ],
  },
  {
    name: "QR Generator",
    text: "The QR code I was making turned out to be a stupid redirect, so I made my own generator.",
    links: [
      { label: "Open", href: "https://qr.maker.greencat777.xyz" },
      { label: "Source", href: gh("QR.MAKER") },
    ],
  },
  {
    name: "Sketch Colorizer",
    text: "Adds color to monochrome sketches. Only two colors.",
    links: [
      { label: "Open", href: "https://sketch.colorizer.greencat777.xyz" },
      { label: "Source", href: gh("Sketch.colorizer") },
    ],
  },
  {
    name: "Crop Studio",
    text: "Crops images and makes SVGs. Still kinda a work in progress.",
    links: [
      { label: "Open", href: "https://crop-studio.greencat777.xyz" },
      { label: "Source", href: gh("crop-studio") },
    ],
  },
]

export const KMC_INVITE = "https://discord.kindlemodding.org/"

export const community: { name: string; href: string; text: string; archived?: boolean }[] = [
  {
    name: "KMC",
    href: KMC_INVITE,
    text: "I'm a Helper on the Kindle Modding Community Discord and KindleTweaks (a beta tester here as well) Discord servers and I helped people personally as well.",
  },
  {
    name: "MIP Wiki",
    href: "https://mip-wiki.pages.dev/",
    archived: true,
    text: "Tester and writer. I wrote the guides for scriptlets, Bluetooth, updating the hotfix and keeping your files, plus a good chunk of the Alpine page.",
  },
  {
    name: "KindleModShelf",
    href: "https://kindlemodshelf.me/",
    text: "Major contributor. I made the page listing every Kindle Linux chroot, added a lot of others, and was the first to test the page builder.",
  },
  {
    name: "Sanctuary",
    href: "https://kindlemodding.org/jailbreaking/Sanctuary/",
    text: "Beta tested this jailbreak on a PW6 before it came out.",
  },
  {
    name: "KindleForge",
    href: "https://github.com/KindleTweaks/KindleForge",
    archived: true,
    text: "Beta tester. I added the Alpine Linux and RAnki packages to its repository.",
  },
  {
    name: "KNotes",
    href: "https://github.com/crizmo/KNotes",
    text: "I made the icon.",
  },
]

export type Contact = {
  name: string
  note?: string
  value?: string // shown as text, with a copy button
  href?: string
  action?: string
}

export const contactsBest: Contact[] = [
  {
    name: "Email",
    value: "greencat777456@gmail.com",
    href: "mailto:greencat777456@gmail.com",
    action: "Write an email",
    note: "Google Chat on this address works too.",
  },
  {
    name: "Discord",
    href: "https://discord.com/users/902006605791494255",
    action: "Open Discord",
  },
]

export const contactsOther: Contact[] = [
  { name: "Private message", href: "/pm", action: "Sign in and write", note: "Built into this site. Needs an account here." },
  {
    name: "Matrix",
    value: "@greencat777:matrix.org",
    href: "https://matrix.to/#/@greencat777:matrix.org",
    action: "Open Matrix",
  },
  { name: "Fluxer", value: "GreenCat777#1704" },
  {
    name: "Stoat",
    href: "https://stoat.chat/qr?v2Zmb3JtYXRqcnFyJHVzZXIkMGZhdmF0YXJ4KndLRWZTNlRlMW5fakU2UUZtbVVJNmNIOV91RFNkeUVYelV5Njg4WUpfaGtkaXNwbGF5TmFtZXgaMDFKRFpSREQxWVo4NEhBOEVTVDJFNUdWWFRodXNlcm5hbWVrR3JlZW5DYXQ3NzdtZGlzY3JpbWluYXRvcmQ0NzUxYmlkeBowMUtIQ0pTS0ZYQlRTMEZZREtBVzUxWjJXOf8=",
    action: "Open Stoat",
  },
  {
    name: "Reddit",
    href: "https://reddit.com/chat/user/t2_7xj0jz7m5",
    action: "Open a chat",
    note: "Send me a DM. You need to be signed in to Reddit.",
  },
]
