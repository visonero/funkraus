import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { PRICE } from "@/lib/pricing";

// Landing page for the TikTok and Instagram bio links: phone first, one goal (the free account), no site navigation.
const SIGNUP_HREF = "/login?mode=signup";
const DESCRIPTION = "Übe deinen Funkspruch mit dem KI-Tower: sprechen, Antwort hören, Feedback bekommen. Kostenlos testen, für BZF I & II.";

export const metadata: Metadata = {
  title: "KI-Tower kostenlos testen | funkraus",
  description: DESCRIPTION,
  // Kept out of search results, so it does not compete with the homepage and /ki-tower.
  robots: { index: false, follow: true },
  alternates: { canonical: "/start" },
  openGraph: { type: "website", locale: "de_DE", url: "/start", siteName: "funkraus", title: "KI-Tower kostenlos testen", description: DESCRIPTION },
};

const STEPS = [
  { title: "Sprechtaste halten", text: "Du sprichst deinen Funkspruch wie im Cockpit." },
  { title: "Der Tower antwortet", text: "Mit Stimme, wie eine Bodenfunkstelle." },
  { title: "Feedback bekommen", text: "Sterne, was gefehlt hat und der richtige Funkspruch." },
];

const FREE = ["1 Probe-Übung im KI-Funktraining", "Die ersten 2 Module komplett", "Keine Zahlungsdaten nötig"];

function Cta({ loc }: { loc: string }) {
  return (
    <div data-loc={loc} style={{ textAlign: "center" }}>
      <Link href={SIGNUP_HREF} className="btn-accent" style={{ display: "block", padding: "16px 24px", borderRadius: 999, fontSize: 16 }}>
        Kostenlos registrieren &amp; testen
      </Link>
      <p style={{ marginTop: 10, fontSize: 13, color: "var(--text-faint)" }}>Ohne Zahlungsdaten · kein Abo</p>
    </div>
  );
}

export default function StartPage() {
  return (
    <div className="sky-wash" style={{ minHeight: "100vh", width: "100%", overflowX: "hidden" }}>
      <main style={{ maxWidth: 520, margin: "0 auto", padding: "20px 20px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Logo size={26} />
          <Link href="/login" className="nav-link" style={{ fontSize: 14 }}>Anmelden</Link>
        </div>

        <div style={{ marginTop: 32, textAlign: "center" }}>
          <span className="label" style={{ color: "var(--sky)" }}>KI-Funktraining für BZF I &amp; II</span>
          <h1 style={{ marginTop: 10, fontSize: "clamp(28px,8vw,40px)", fontWeight: 800, lineHeight: 1.15 }}>
            Übe deinen Funkspruch, <span className="grad">bevor es ernst wird.</span>
          </h1>
          <p style={{ marginTop: 14, fontSize: 16.5, lineHeight: 1.6, color: "var(--text-dim)" }}>
            Du sprichst, der KI-Tower antwortet dir mit Stimme und sagt dir danach, was noch gefehlt hat.
          </p>
        </div>

        <div style={{ marginTop: 22 }}>
          <Cta loc="start_top" />
        </div>

        <video
          controls
          playsInline
          preload="none"
          poster="/videos/tower-demo-poster.webp"
          width={1280}
          height={720}
          aria-label="Demo: Funktraining mit dem KI-Tower (35 Sekunden)"
          style={{ display: "block", width: "100%", height: "auto", marginTop: 22, borderRadius: 18, border: "1px solid var(--line)" }}
        >
          <source src="/videos/tower-demo.mp4" type="video/mp4" />
        </video>

        <ol style={{ marginTop: 32, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
          {STEPS.map((s, i) => (
            <li key={s.title} className="glass-strong" style={{ borderRadius: 18, padding: "16px 18px", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span className="grad" style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, flex: "none" }}>{i + 1}</span>
              <span>
                <span style={{ display: "block", fontWeight: 700, fontSize: 15.5 }}>{s.title}</span>
                <span style={{ display: "block", marginTop: 3, fontSize: 14, color: "var(--text-dim)" }}>{s.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="glass-strong" style={{ marginTop: 28, borderRadius: 22, padding: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>Das bekommst du kostenlos</h2>
          <ul style={{ marginTop: 14, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
            {FREE.map((text) => (
              <li key={text} style={{ display: "flex", gap: 9, fontSize: 14.5, color: "var(--text-dim)" }}>
                <span style={{ color: "var(--sky)", fontWeight: 800, flex: "none" }}>✓</span>
                {text}
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)", fontSize: 14, color: "var(--text-dim)" }}>
            Der komplette Kurs für BZF I &amp; II kostet €{PRICE} einmalig, mit 12 Monaten Zugriff. Du entscheidest erst, wenn du ihn kennst.
          </p>
        </div>

        <div style={{ marginTop: 26 }}>
          <Cta loc="start_bottom" />
        </div>

        <nav aria-label="Rechtliches" style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", fontSize: 13 }}>
          <Link href="/" className="nav-link">Mehr über funkraus</Link>
          <Link href="/impressum" className="nav-link">Impressum</Link>
          <Link href="/datenschutz" className="nav-link">Datenschutz</Link>
          <Link href="/agb" className="nav-link">AGB</Link>
          <CookieSettingsLink />
        </nav>
      </main>
    </div>
  );
}
