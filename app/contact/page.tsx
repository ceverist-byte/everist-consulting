import PageShell from "@/components/layout/PageShell";
import ContactClient from "./ContactClient";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Send Chris Everist a note or book 30 minutes. Based in San Diego, CA.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="relative border-b border-[var(--rule-strong)] bg-[var(--bg)] pb-16 pt-32">
        <PageShell className="relative">
          <div className="eyebrow mb-6 block">
            Contact
          </div>
          <h1
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "20px",
              maxWidth: "560px",
            }}
          >
            Get in touch.
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-primary)",
              lineHeight: 1.75,
              maxWidth: "480px",
              marginBottom: "12px",
            }}
          >
            Send me a note or book 30 minutes. If it&apos;s about a project,
            bring a recent one and we&apos;ll work through how the decisions got
            made.
          </p>
        </PageShell>
      </section>

      <section className="bg-[var(--bg)] pb-24 pt-16">
        <PageShell>
          <ContactClient />
        </PageShell>
      </section>
    </>
  );
}
