import Link from "next/link"
import Kindle from "@/components/kindle"
import HomeVouches from "@/components/home-vouches"
import { community, webTools } from "@/lib/site-data"

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>I jailbreak Kindles and put Linux on them.</h1>
          <p>
            Hi, I&apos;m GreenCat777. I enjoy doing unintended things with devices. I&apos;ve made a bunch of
            scriptlets, packages and Linux ports for the Kindle. I wrote docs and helped people as well.
          </p>
          <p>
            I&apos;m fairly retired from Kindle jailbreaking, but I still check on it from time to time. Nowadays
            I&apos;m making a game called{" "}
            <a href="https://playzelion.com/" target="_blank" rel="noopener noreferrer">
              Zelion
            </a>
            .
          </p>
          <div className="actions">
            <Link className="btn btn-main" href="/social">
              Contact
            </Link>
            <a className="btn" href="https://wiki.greencat777.xyz/" target="_blank" rel="noopener noreferrer">
              My wiki
            </a>
            <a className="btn" href="https://github.com/GreenCat-777" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <p className="hero-hint">My Kindle projects are on this Kindle. Tap a cover to open it.</p>
        </div>
        <Kindle />
      </section>

      <section className="zelion">
        <iframe
          src="https://www.youtube-nocookie.com/embed/RRlo77petqE"
          title="Zelion trailer"
          loading="lazy"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
        <div>
          <h2>I&apos;m making a game</h2>
          <p>
            Zelion is a dark fantasy adventure with five dungeons, four medallions, and a king who wants you to fetch
            the medallion. Coming soon to Windows, macOS and Linux.
          </p>
          <div className="row-links">
            <a href="https://playzelion.com/" target="_blank" rel="noopener noreferrer">
              PlayZelion.com
            </a>
            <a href="https://www.youtube.com/@greencat77745" target="_blank" rel="noopener noreferrer">
              Trailers on my YouTube
            </a>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>Web tools</h2>
        <ul className="rows">
          {webTools.map((t) => (
            <li key={t.name}>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              <div className="row-links">
                {t.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${t.name}`}>
                    {l.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Where I helped out</h2>
        <p className="intro">
          I got into Kindle Modding from <a href="https://youtu.be/Qtk7ERwlIAk" target="_blank" rel="noopener noreferrer">Jeff&apos;s video</a>.
          I read all the docs, then found out WinterBreak needed a firmware below 5.18.1. I was on 5.18.4. So I kept
          reading, jailbroke with AdBreak instead, and started helping other people do it.
        </p>
        <ul className="rows rows-two">
          {community.map((c) => (
            <li key={c.name}>
              <h3>
                <a href={c.href} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
                {c.archived && <span className="archived"> (Archived)</span>}
              </h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>From people I&apos;ve helped</h2>
        <HomeVouches />
      </section>

      <section className="scam">
        <h2>If you paid for any of my Kindle work or similar, you most likely got scammed.</h2>
        <p>
          All my projects (not my documentation) are under The Unlicense, no rights reserved. Credit is appreciated but
          not required. If you want to give something anyway, there&apos;s{" "}
          <a href="https://ko-fi.com/gc777" target="_blank" rel="noopener noreferrer">
            my Ko-fi
          </a>{" "}
          and <Link href="/kofi-wall">a wall of other Kindle people</Link> to support.
        </p>
      </section>
    </div>
  )
}
