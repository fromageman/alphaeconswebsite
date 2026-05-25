import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { NavScroll } from "@/components/NavScroll";
import { SignupWizard } from "@/components/SignupWizard";
import { ThemeToggle } from "@/components/ThemeToggle";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alphaecons.sg";

function ArrowIcon() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#top" className="brand" aria-label="AlphaEcons home" style={footer ? { marginBottom: 16 } : undefined}>
      <span className="brand-mark" aria-hidden="true">
        <Image src="/logo-mark.png" alt="" width={40} height={40} sizes="38px" priority={!footer} />
      </span>
      <span className="brand-word">
        <span className="word-a">alpha</span>
        <span className="word-b">econs</span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="nav" id="topnav">
      <NavScroll />
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Primary">
          <a href="#how">How we teach</a>
          <a href="#syllabus">Syllabus</a>
          <a href="#results">Results</a>
        </nav>
        <div className="nav-cta">
          <ThemeToggle />
          <a href="#wizard-root" className="btn btn-primary">
            Sign up <ArrowIcon />
          </a>
        </div>
      </div>
    </header>
  );
}

function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-grid" />
      <svg viewBox="0 0 500 525" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="gSupplyStroke" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="gDemandStroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="gEqGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="60%" stopColor="var(--accent)" stopOpacity="0.10" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.25" strokeLinecap="round">
          <line x1="82" y1="68" x2="82" y2="450" />
          <line x1="82" y1="450" x2="460" y2="450" />
        </g>
        <g fill="currentColor" fillOpacity="0.40">
          <path d="M82 60 L77 70 L87 70 Z" />
          <path d="M468 450 L458 445 L458 455 Z" />
        </g>
        <circle cx="260" cy="260" r="110" fill="url(#gEqGlow)" />
        <path
          d="M 92 110 C 192 180, 346 362, 446 432"
          fill="none"
          stroke="url(#gDemandStroke)"
          strokeWidth="4"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 4px 12px color-mix(in oklab, var(--accent-2) 40%, transparent))" }}
        />
        <path
          d="M 92 432 C 192 362, 346 180, 446 110"
          fill="none"
          stroke="url(#gSupplyStroke)"
          strokeWidth="4"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 4px 12px color-mix(in oklab, var(--accent) 40%, transparent))" }}
        />
        <line x1="269" y1="271" x2="269" y2="450" stroke="currentColor" strokeOpacity="0.34" strokeDasharray="3 6" />
        <line x1="82" y1="271" x2="269" y2="271" stroke="currentColor" strokeOpacity="0.34" strokeDasharray="3 6" />
        <circle cx="269" cy="271" r="22" fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1.5">
          <animate attributeName="r" values="18;26;18" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.45;0.05;0.45" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="269" cy="271" r="9" fill="var(--text)" />
        <circle cx="269" cy="271" r="4" fill="var(--bg)" />
        <text x="58" y="56" fill="currentColor" fillOpacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="0.06em">
          Price
        </text>
        <text x="422" y="472" fill="currentColor" fillOpacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="0.06em">
          Quantity
        </text>
        <text x="72" y="275" fill="currentColor" fillOpacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" textAnchor="end">
          P*
        </text>
        <text x="269" y="472" fill="currentColor" fillOpacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" textAnchor="middle">
          Q*
        </text>
      </svg>
      <div className="tag tag-supply">
        <span className="dot" /> Supply
      </div>
      <div className="tag tag-demand">
        <span className="dot" /> Demand
      </div>
      <div className="tag tag-eq">
        <span className="dot" /> Equilibrium
      </div>
    </div>
  );
}

function HowWeTeach() {
  return (
    <section id="how" className="tight" style={{ background: "var(--surface-2)", borderBlock: "1px solid var(--line-soft)" }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">How we teach</span>
            <h2 className="title" style={{ marginTop: 12 }}>
              Intuition first. Then the exam.
            </h2>
          </div>
          <p className="body">
            Singapore&apos;s classrooms drill keywords, key phrases, and answer structures. That part still matters — but it doesn&apos;t <em>stick</em> without intuition first.
            At AlphaEcons we teach the <em>why</em> before the <em>how</em>: opportunity cost as the reason to ask her out, elasticity as the reason your favourite milk tea won&apos;t raise prices, market failure as the reason rush-hour exists. Then we drill the structures that score.
          </p>
        </div>

        <div className="syllabus-extras">
          <div className="ex-card">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <div>
              <h3>Stories before slides</h3>
              <p>Every concept begins with a real-world story. Slides come second.</p>
            </div>
          </div>
          <div className="ex-card">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <h3>Mark-by-mark debriefs</h3>
              <p>We rebuild your essays and CSQs by Cambridge&apos;s actual rubric, not vibes.</p>
            </div>
          </div>
          <div className="ex-card">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14M22 3h-6a4 4 0 0 0-4 4v14" />
              </svg>
            </div>
            <div>
              <h3>Notes you&apos;ll actually re-read</h3>
              <p>Short, visual, exam-tuned. No 60-page A4 bricks.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Syllabus() {
  return (
    <section id="syllabus" className="syllabus">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">What&apos;s covered</span>
            <h2 className="title" style={{ marginTop: 12 }}>
              Built for the Singapore-Cambridge A-Level.
            </h2>
          </div>
          <p className="body">
            Full coverage of both papers, in the order your school teaches them. We move fast on what&apos;s familiar and slow on what counts — the application bands that decide your grade.
          </p>
        </div>

        <div className="syllabus-grid">
          <article className="sy-card">
            <span className="level">H1 Economics · 8823</span>
            <h3>Foundations &amp; one-paper mastery.</h3>
            <p className="sy-tag-line">For JC students taking Economics as a contrasting subject. Focused, faster, no flab.</p>
            <ul>
              <li>The central economic problem &amp; allocation</li>
              <li>Markets, demand, supply &amp; elasticities</li>
              <li>Firms and market structures (overview)</li>
              <li>Market failure &amp; government intervention</li>
              <li>Macro objectives, AD/AS, policies</li>
              <li>Globalisation &amp; the Singapore economy</li>
            </ul>
            <div className="papers">
              <span className="chip">Paper 1 — CSQs</span>
              <span className="chip">Essay structures</span>
              <span className="chip">Timed practice</span>
            </div>
            <div className="sigil" aria-hidden="true" />
          </article>

          <article className="sy-card amber">
            <span className="level">H2 Economics · 9570</span>
            <h3>The full picture — micro, macro, both papers.</h3>
            <p className="sy-tag-line">For students going deep: every theme, every command word, every application band.</p>
            <ul>
              <li>Theory of the consumer &amp; firm (micro)</li>
              <li>Market structures &amp; strategic behaviour</li>
              <li>Market failure: externalities, public goods, info gaps</li>
              <li>National income, growth, inflation, unemployment</li>
              <li>Internal &amp; external balance, BoP, exchange rates</li>
              <li>Policy analysis &amp; evaluation (the L3 mark range)</li>
            </ul>
            <div className="papers">
              <span className="chip">Paper 1 — CSQs</span>
              <span className="chip">Paper 2 — Essays</span>
              <span className="chip">Evaluation drills</span>
              <span className="chip">Diagram banks</span>
            </div>
            <div className="sigil" aria-hidden="true" />
          </article>
        </div>

        <div className="syllabus-extras five-up">
          <ExtraCard title="Small group classes" text="2-10 students. 1.5-2 hour weekly sessions. Tight enough for everyone to speak." icon="group" />
          <ExtraCard title="Weekly 1:1 consults" text="Every student gets a private 30-minute slot each week. Bring your worst question." icon="clock" />
          <ExtraCard title="48-hour marking" text="Hand in an essay or CSQ. Get it back, fully marked, within 48 hours." icon="doc" />
          <ExtraCard title="Exam-week intensives" text="Promos & prelims sprints. Diagram fluency, timing, marker-eye review." icon="refresh" />
          <ExtraCard title="Telegram support" text="Stuck on a question at 11pm? Photograph it. We'll get back to you." icon="send" />
        </div>
      </div>
    </section>
  );
}

function ExtraCard({ title, text, icon }: { title: string; text: string; icon: "group" | "clock" | "doc" | "refresh" | "send" }) {
  const icons = {
    group: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 14l2 2 4-4" /></>,
    refresh: <path d="M21 12a9 9 0 1 1-3.5-7.1L21 3v6h-6" />,
    send: <><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></>,
  };

  return (
    <div className="ex-card">
      <div className="ico">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icons[icon]}
        </svg>
      </div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section id="results" className="testimonials">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Results &amp; voices</span>
            <h2 className="title" style={{ marginTop: 12 }}>
              Confused walking in. Confident walking out.
            </h2>
          </div>
          <p className="body">
            Past students, in their own words. They came for the grade — and left actually <em>understanding</em> what they were taught.
          </p>
        </div>

        <div className="t-grid">
          <Testimonial initial="A" school="Hwa Chong Institution · H2 Economics" jump="from C">
            I used to memorise definitions and pray. Now I actually see how the concepts link — elasticity, opportunity cost, market failure. Econs went from my most-dreaded paper to the one I looked forward to.
          </Testimonial>
          <Testimonial initial="B" school="Raffles Institution · H2 Economics" jump="from B">
            The lessons piqued my interest in a way school never did. Every concept came with a real story — you stopped feeling like you were studying. The grade jump came almost as a side effect.
          </Testimonial>
          <Testimonial initial="C" school="Eunoia Junior College · H1 Economics" jump="from D">
            They don&apos;t lecture — they ask questions until I answer my own. The intuition stuck, and so did the marks. I never thought econs could feel this natural.
          </Testimonial>
        </div>
      </div>
    </section>
  );
}

function Testimonial({ children, initial, school, jump }: { children: React.ReactNode; initial: string; school: string; jump: string }) {
  return (
    <div className="t-card">
      <div className="grade">
        A <span className="arrow-up">↑</span> <small>{jump}</small>
      </div>
      <blockquote>“{children}”</blockquote>
      <div className="who">
        <div className="avatar">{initial}</div>
        <div className="meta">
          <strong>Student {initial}</strong>
          <span>{school}</span>
        </div>
      </div>
    </div>
  );
}

function HiddenFaq() {
  return (
    <section id="faq" hidden>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="title" style={{ marginTop: 12 }}>
              Questions, answered.
            </h2>
          </div>
          <p className="body">
            If yours isn&apos;t here, ask it in the consultation. There are no bad questions — there are only questions we haven&apos;t drilled into a diagram yet.
          </p>
        </div>
        <FaqAccordion />
      </div>
    </section>
  );
}

function SignupSection() {
  return (
    <section id="signup" className="signup">
      <div className="container">
        <div className="signup-head">
          <span className="eyebrow">Free consultation</span>
          <h2 className="title">Let&apos;s talk.</h2>
          <p className="signup-lede">
            Nine quick questions. Takes a minute. We&apos;ll be in touch within 24 hours via whichever channel you prefer — and we&apos;ll book you in for a free 30-minute call from there.
          </p>
        </div>

        <div id="wizard-root">
          <SignupWizard />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot">
          <div className="col">
            <Brand footer />
            <p>Economics tuition for Singaporean JC students. Built on intuition. Drilled for the A.</p>
          </div>
          <div className="col">
            <p className="foot-heading">Pages</p>
            <ul>
              <li><a href="#how">How we teach</a></li>
              <li><a href="#syllabus">Syllabus</a></li>
              <li><a href="#results">Results</a></li>
              <li><a href="#wizard-root">Sign up</a></li>
            </ul>
          </div>
          <div className="col">
            <p className="foot-heading">Contact</p>
            <ul>
              <li><a href="mailto:hello@alphaecons.sg">hello@alphaecons.sg</a></li>
              <li><a href="https://t.me/alphaecons" target="_blank" rel="noopener">Telegram @alphaecons</a></li>
              <li><a href="https://wa.me/6500000000" target="_blank" rel="noopener">WhatsApp</a></li>
            </ul>
          </div>
          <div className="col">
            <p className="foot-heading">Social</p>
            <ul>
              <li><a href="https://instagram.com/alphaecons" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="https://tiktok.com/@alphaecons" target="_blank" rel="noopener">TikTok</a></li>
              <li><a href="https://xiaohongshu.com/" target="_blank" rel="noopener">小红书 / RedNote</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div>© 2026 AlphaEcons · Made for Singapore JC students</div>
          <div>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "AlphaEcons",
    url: siteUrl,
    description:
      "H1 and H2 A-Level Economics tuition for JC students in Singapore. Concepts taught intuitively, exam structure mastered methodically.",
    areaServed: "Singapore",
    sameAs: ["https://instagram.com/alphaecons", "https://tiktok.com/@alphaecons"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <span className="hero-eyebrow">
                  <span className="pulse" /> Now enrolling students for AY 2026
                </span>
                <h1>
                  Singapore&apos;s most <span className="accent-word">engaging</span> JC Economics tuition.
                </h1>
                <p className="lede">
                  H1 &amp; H2 Economics, taught through stories you&apos;ll <span className="ink-underline">remember</span> — not keywords you&apos;ll forget. Then drilled into the exam structures that score.
                </p>
                <div className="cta-row">
                  <a href="#wizard-root" className="btn btn-primary btn-lg">
                    Book a free consultation <ArrowIcon />
                  </a>
                  <a href="#how" className="btn btn-ghost btn-lg">
                    See how we teach
                  </a>
                </div>
                <div className="micro">
                  <span className="dot" /> Free 30-min consultation · No commitment · Online or in-person
                </div>
              </div>
              <HeroArt />
            </div>
          </div>
        </section>
        <HowWeTeach />
        <Syllabus />
        <Testimonials />
        <HiddenFaq />
        <SignupSection />
      </main>
      <Footer />
    </>
  );
}
