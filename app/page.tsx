import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Christopher Everist: Design Management and Project Delivery",
  description:
    "Chris Everist keeps design decisions ahead of the work in the field. Nine years in design practice, 16 at Turner and BNBuilders. San Diego.",
  path: "/",
});

const pageBg = "var(--bg)";
const pageFg = "var(--fg)";
const pageText = "var(--text-primary)";
const pageMuted = "var(--text-secondary)";
const pageRule = "var(--rule)";
const pageRuleStrong = "var(--rule-strong)";
const pageAccent = "var(--accent)";

const sectionStyle = {
  background: pageBg,
  borderTop: `1px solid ${pageRuleStrong}`,
  padding: "72px 0",
};

const contentWrapStyle = {
  maxWidth: "1120px",
  margin: "0 auto",
};

const eyebrowStyle = {
  color: pageAccent,
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  lineHeight: 1,
  marginBottom: "18px",
  textTransform: "uppercase" as const,
};

const h2Style = {
  color: pageText,
  fontFamily: "var(--font-sans)",
  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
  fontWeight: 700,
  letterSpacing: "-0.025em",
  lineHeight: 1.12,
};

const bodyTextStyle = {
  color: pageText,
  fontSize: "1rem",
  fontWeight: 400,
  lineHeight: 1.65,
};

const h3Style = {
  color: pageText,
  fontFamily: "var(--font-sans)",
  fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
  marginBottom: "12px",
};

const textLinkStyle = {
  color: pageText,
  fontSize: "0.9375rem",
  fontWeight: 600,
  textDecoration: "none",
  borderBottom: `1px solid ${pageRule}`,
  paddingBottom: "2px",
  display: "inline-block",
};

const primaryCtaStyle = {
  background: pageFg,
  border: `1px solid ${pageFg}`,
  borderRadius: "3px",
  color: pageBg,
  display: "inline-block",
  fontSize: "0.875rem",
  fontWeight: 700,
  letterSpacing: "0.02em",
  lineHeight: 1,
  padding: "14px 22px",
  textDecoration: "none",
  textTransform: "uppercase" as const,
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        style={{
          background: pageBg,
          borderBottom: `1px solid ${pageRuleStrong}`,
          display: "flex",
          alignItems: "center",
          position: "relative",
          minHeight: "78vh",
          padding: "120px 0 64px",
        }}
      >
        <PageShell className="relative w-full">
          <div style={contentWrapStyle}>
            <div className="flex items-center gap-3" style={eyebrowStyle}>
              Design Management · Project Delivery
              <span
                className="hidden md:inline-block"
                style={{
                  width: "40px",
                  height: "1px",
                  background: pageRuleStrong,
                }}
              />
            </div>
            <h1
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                color: pageText,
                maxWidth: "820px",
                marginBottom: "32px",
              }}
            >
              Keep design decisions ahead of the work in the&nbsp;field.
            </h1>
            <div style={{ maxWidth: "640px" }}>
              <p style={{ ...bodyTextStyle, fontSize: "1.0625rem" }}>
                I&apos;m Chris Everist. I spent nine years in design practice, where the assumptions get made, and 16 years at general contractors, Turner and BNBuilders, where those assumptions turn up as problems. What I enjoy is getting the right people together early to work out what has to be locked now, what can wait, and who makes the call.
              </p>
              <div className="flex flex-wrap gap-6" style={{ marginTop: "24px" }}>
                <Link href="/work" style={textLinkStyle}>
                  <span style={{ color: pageAccent }}>Selected work</span> →
                </Link>
                <Link href="/about" style={textLinkStyle}>
                  <span style={{ color: pageAccent }}>About</span> →
                </Link>
              </div>
            </div>
          </div>
        </PageShell>
      </section>

      {/* What I do */}
      <section style={{ ...sectionStyle, borderTop: "none" }}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>What I do</div>
            <h2 style={{ ...h2Style, marginBottom: "24px", maxWidth: "820px" }}>
              Some decisions hold up the work. Those come first.
            </h2>
            <p style={{ ...bodyTextStyle, maxWidth: "720px" }}>
              I work out which design decisions release which work, get the people who own them talking, and track each one until it has an answer. When the drawings don&apos;t settle a question, I model the condition so everyone is looking at the same thing. VDC and lean planning are the tools I use most.
            </p>
          </div>
        </PageShell>
      </section>

      {/* Selected work */}
      <section style={sectionStyle}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Selected work</div>
            <h2 style={{ ...h2Style, marginBottom: "32px", maxWidth: "820px" }}>
              Two recent engagements.
            </h2>
            <div style={{ maxWidth: "720px" }}>
              <h3 style={h3Style}>Overhead coordination on a hotel renovation</h3>
              <p style={{ ...bodyTextStyle, marginBottom: "16px" }}>
                Steel, ductwork and ceilings were competing for the same few inches, with rough-in nine weeks out. Working with the field team, I modeled the conditions they were worried about. Five that would have failed at installation were found, measured and documented before rough-in.
              </p>
              <Link
                href="/work/overhead-mep-sectional-study"
                style={{ ...textLinkStyle, marginBottom: "40px" }}
              >
                <span style={{ color: pageAccent }}>Read the first engagement</span> →
              </Link>
              <h3 style={h3Style}>Four floors with no coordination model</h3>
              <p style={{ ...bodyTextStyle, marginBottom: "16px" }}>
                I scoped the scan, built the model and took it through coordination with the trades. Open items went onto one list with names and dates. One condition couldn&apos;t be solved in the field, so it went back to the design team.
              </p>
              <Link href="/work/scan-anchored-overhead-coordination" style={textLinkStyle}>
                <span style={{ color: pageAccent }}>Read the second engagement</span> →
              </Link>
            </div>
          </div>
        </PageShell>
      </section>

      {/* Design management */}
      <section style={sectionStyle}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Design management</div>
            <h2 style={{ ...h2Style, marginBottom: "24px", maxWidth: "820px" }}>
              Six functions, each with an owner.
            </h2>
            <p style={{ ...bodyTextStyle, marginBottom: "16px", maxWidth: "720px" }}>
              Alignment, design planning, constructability, communication, cost and quality all need managing from the day the team forms. Most teams can name them. Fewer can say who owns each one.
            </p>
            <Link href="/design-management" style={textLinkStyle}>
              <span style={{ color: pageAccent }}>How I approach design management</span> →
            </Link>
          </div>
        </PageShell>
      </section>

      {/* Background */}
      <section style={sectionStyle}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Background</div>
            <h2 style={{ ...h2Style, marginBottom: "24px", maxWidth: "820px" }}>
              Nine years in design, 16 with general contractors.
            </h2>
            <p style={{ ...bodyTextStyle, marginBottom: "16px", maxWidth: "720px" }}>
              Architect by training. My design work included healthcare, lab and federal buildings. At Turner I coached project teams in VDC and Lean in the U.S. and four countries in Asia. At BNBuilders I built and led the San Diego VDC practice for 10 years, a team of eight. The work covered labs, cGMP manufacturing, healthcare and higher education. I founded Everist Consulting in 2026.
            </p>
            <Link href="/about" style={textLinkStyle}>
              <span style={{ color: pageAccent }}>Full background</span> →
            </Link>
          </div>
        </PageShell>
      </section>

      {/* Notes */}
      <section style={sectionStyle}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Notes</div>
            <h2 style={{ ...h2Style, marginBottom: "36px", maxWidth: "820px" }}>
              Published thinking.
            </h2>
            <div style={{ maxWidth: "820px" }}>
              {[
                {
                  num: "Note 08",
                  title: "Products, Not Projects",
                  opener:
                    "A serial builder who runs a portfolio as disconnected projects has built a system that cannot improve. Stabilize before you scale.",
                  href: "/notes/products-not-projects",
                },
                {
                  num: "Note 12",
                  title: "The Same Ledger",
                  opener:
                    "Constructability review and value engineering are the same discipline, run as two separate exercises, both too late.",
                  href: "/notes/the-same-ledger",
                },
                {
                  num: "Note 13",
                  title: "Whose Decision Is It, Actually",
                  opener:
                    "When a contractor punts its own means-and-methods decision to the owner, the delay isn't caution. It's a conviction nobody has formed yet.",
                  href: "/notes/whose-decision-is-it-actually",
                },
              ].map((note, i) => (
                <Link
                  key={note.href}
                  href={note.href}
                  style={{
                    display: "block",
                    textDecoration: "none",
                    padding: i === 0 ? "0 0 24px" : "24px 0",
                    borderTop: i === 0 ? "none" : `1px solid ${pageRule}`,
                  }}
                >
                  <div style={{ ...eyebrowStyle, marginBottom: "10px" }}>{note.num}</div>
                  <div style={{ ...h3Style, marginBottom: "8px" }}>{note.title}</div>
                  <p style={{ ...bodyTextStyle, maxWidth: "640px" }}>{note.opener}</p>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: "8px" }}>
              <Link href="/notes" style={textLinkStyle}>
                <span style={{ color: pageAccent }}>All notes</span> →
              </Link>
            </div>
          </div>
        </PageShell>
      </section>

      {/* Notes by email */}
      <section style={{ ...sectionStyle, borderTop: "none", paddingTop: 0 }}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Notes by Email</div>
            <p style={{ ...bodyTextStyle, marginBottom: "16px", maxWidth: "560px" }}>
              New notes when they publish.
            </p>
            <form
              action="https://buttondown.com/api/emails/embed-subscribe/EveristConsulting"
              method="post"
              style={{ maxWidth: "480px" }}
            >
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <input
                  type="email"
                  name="email"
                  id="bd-email"
                  placeholder="your@email.com"
                  required
                  style={{
                    flex: 1,
                    minWidth: "200px",
                    background: pageBg,
                    border: `1px solid ${pageRuleStrong}`,
                    borderRadius: "3px",
                    color: pageText,
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.9375rem",
                    padding: "12px 14px",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: pageFg,
                    border: `1px solid ${pageFg}`,
                    borderRadius: "3px",
                    color: pageBg,
                    cursor: "pointer",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    lineHeight: 1,
                    padding: "12px 20px",
                    textTransform: "uppercase" as const,
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  Subscribe
                </button>
              </div>
              <p style={{ marginTop: "10px", fontSize: "0.75rem", color: pageMuted }}>
                <a
                  href="https://buttondown.com/refer/EveristConsulting"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: pageMuted, textDecoration: "none" }}
                >
                  Powered by Buttondown
                </a>
              </p>
            </form>
          </div>
        </PageShell>
      </section>

      {/* Contact */}
      <section style={{ ...sectionStyle, paddingBottom: "96px" }}>
        <PageShell>
          <div style={contentWrapStyle}>
            <div style={eyebrowStyle}>Contact</div>
            <h2 style={{ ...h2Style, marginBottom: "20px", maxWidth: "820px" }}>
              Get in touch.
            </h2>
            <p
              style={{
                ...bodyTextStyle,
                fontSize: "1.0625rem",
                marginBottom: "32px",
                maxWidth: "640px",
              }}
            >
              I work with general contractors through Everist Consulting, based in San Diego.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" style={primaryCtaStyle}>
                Get in touch
              </Link>
              <a
                href="mailto:chris@everistconsulting.com"
                style={{
                  fontSize: "1rem",
                  color: pageAccent,
                  textDecoration: "none",
                  fontWeight: 600,
                  borderBottom: `1px solid ${pageAccent}`,
                  paddingBottom: "2px",
                }}
              >
                chris@everistconsulting.com
              </a>
              <Link href="/services" style={{ ...textLinkStyle, fontSize: "1rem" }}>
                Services
              </Link>
            </div>
          </div>
        </PageShell>
      </section>
    </>
  );
}
