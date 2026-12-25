import type { Metadata } from "next"
import Comments from "@/components/Comments"
import ContactList from "@/components/contact-list"
import { contactsBest, contactsOther, KMC_INVITE } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Contact | GreenCat777",
  description: "Message GreenCat777 by email, Discord, Matrix and more.",
}

export default function SocialPage() {
  return (
    <div className="home">
      <div className="page-head">
        <h1>Contact me</h1>
        <p>
          Stuck on a jailbreak, or want my help on your project? Don&apos;t message me. For Kindle problems, ask someone
          in{" "}
          <a href={KMC_INVITE} target="_blank" rel="noopener noreferrer">
            the server
          </a>
          . I helped establish all the rules and stuff for support. I&apos;m retired from actually helping.
        </p>
      </div>
      <section className="block">
        <h2>I check these the most</h2>
        <ContactList items={contactsBest} />
      </section>
      <section className="block">
        <h2>These work too</h2>
        <ContactList items={contactsOther} />
      </section>
      <Comments />
    </div>
  )
}
