import { useEffect, useRef, useState, type FormEvent } from "react";

/* ---------- Inline SVG icons (no external deps) ---------- */
const Icon = {
  Logo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path
        d="M16 2 L29 9 V23 L16 30 L3 23 V9 Z"
        stroke="url(#lg)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 9 L23 13 V21 L16 25 L9 21 V13 Z" fill="url(#lg)" opacity="0.85" />
      <circle cx="16" cy="17" r="2.4" fill="#0b0e22" />
    </svg>
  ),
  Bolt: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" />
    </svg>
  ),
  Shield: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3 L20 6 V12 C20 17 16.5 20.5 12 22 C7.5 20.5 4 17 4 12 V6 Z" />
      <path d="M9 12 L11 14 L15 10" />
    </svg>
  ),
  Layers: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3 L21 8 L12 13 L3 8 Z" />
      <path d="M3 12 L12 17 L21 12" />
      <path d="M3 16 L12 21 L21 16" />
    </svg>
  ),
  Sparkles: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3 V8 M12 16 V21 M3 12 H8 M16 12 H21 M5.5 5.5 L8 8 M16 16 L18.5 18.5 M5.5 18.5 L8 16 M16 8 L18.5 5.5" />
    </svg>
  ),
  Globe: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12 H21 M12 3 C15 6 15 18 12 21 M12 3 C9 6 9 18 12 21" />
    </svg>
  ),
  Chart: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21 H21" />
      <path d="M5 17 V11 M10 17 V7 M15 17 V13 M20 17 V5" />
    </svg>
  ),
  Check: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12 L10 17 L19 7" />
    </svg>
  ),
  Arrow: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12 H19 M13 6 L19 12 L13 18" />
    </svg>
  ),
  Star: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2 L14.6 8.6 L21.6 9.2 L16.3 13.9 L17.9 20.8 L12 17.1 L6.1 20.8 L7.7 13.9 L2.4 9.2 L9.4 8.6 Z" />
    </svg>
  ),
  Menu: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
    </svg>
  ),
  Close: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M6 6 L18 18 M18 6 L6 18" />
    </svg>
  ),
};

/* ---------- Reveal-on-scroll hook ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Header ---------- */
const NAV = [
  { id: "features", label: "Features" },
  { id: "testimonials", label: "Testimonials" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // active section detection
      let current = "";
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-ink-950/70 border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/20 to-violet-500/20 ring-1 ring-white/10 group-hover:ring-accent-400/40 transition">
            <Icon.Logo className="h-6 w-6" />
          </span>
          <span className="text-lg font-bold tracking-tight">Lumen</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                active === n.id
                  ? "text-white"
                  : "text-ink-300 hover:text-white"
              }`}
            >
              {n.label}
              {active === n.id && (
                <span className="absolute inset-0 -z-10 rounded-full bg-white/5 ring-1 ring-white/10" />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#cta"
            className="text-sm font-medium text-ink-200 hover:text-white transition px-3 py-2"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="btn-shine inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-500 to-violet-500 px-4 py-2 text-sm font-semibold text-ink-950 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.6)] hover:shadow-[0_12px_32px_-8px_rgba(139,92,246,0.7)] hover:-translate-y-0.5 transition"
          >
            Get Started <Icon.Arrow className="h-4 w-4" />
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-white/10 bg-white/5 text-white"
        >
          {open ? <Icon.Close className="h-5 w-5" /> : <Icon.Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-ink-950/95 backdrop-blur-xl border-b border-white/5`}
      >
        <nav className="px-5 py-4 flex flex-col gap-1">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="px-3 py-3 rounded-xl text-ink-100 hover:bg-white/5 transition"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-500 to-violet-500 px-4 py-3 text-sm font-semibold text-ink-950"
          >
            Get Started <Icon.Arrow className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[820px] max-w-full rounded-full bg-accent-500/20 blur-[120px] -z-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <a
            href="#features"
            className="reveal inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs sm:text-sm text-ink-200 backdrop-blur hover:bg-white/10 transition"
          >
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent-400 animate-ping opacity-75" />
              <span className="relative inline-block h-2 w-2 rounded-full bg-accent-400" />
            </span>
            New · Lumen 3.0 with AI workflows
            <Icon.Arrow className="h-3.5 w-3.5" />
          </a>

          <h1 className="reveal mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            Build beautiful products,
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">faster than ever.</span>
          </h1>

          <p className="reveal mt-6 max-w-2xl text-base sm:text-lg text-ink-300 leading-relaxed">
            Lumen is the all-in-one platform for modern product teams. Plan, design,
            ship, and measure — without ever leaving your flow.
          </p>

          <div className="reveal mt-9 flex flex-col sm:flex-row items-center gap-3">
            <a
              href="#cta"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-500 to-violet-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-ink-950 shadow-[0_12px_40px_-12px_rgba(34,211,238,0.7)] hover:-translate-y-0.5 transition"
            >
              Start building free
              <Icon.Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-white/10 transition"
            >
              See how it works
            </a>
          </div>

          <p className="reveal mt-5 text-xs text-ink-400">
            Free 14-day trial · No credit card required · Cancel anytime
          </p>
        </div>

        {/* Hero visual / mock dashboard */}
        <div className="reveal mt-14 sm:mt-20 relative">
          <div className="relative mx-auto max-w-5xl rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2 sm:p-3 shadow-[0_30px_120px_-20px_rgba(34,211,238,0.25)]">
            <div className="rounded-xl sm:rounded-2xl bg-ink-900/80 backdrop-blur overflow-hidden border border-white/5">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-ink-900/60">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-green-400/70" />
                <div className="ml-3 flex-1 max-w-md mx-auto">
                  <div className="rounded-md bg-white/5 px-3 py-1 text-xs text-ink-400 text-center">
                    app.lumen.dev / dashboard
                  </div>
                </div>
              </div>
              {/* Dashboard mock */}
              <div className="grid grid-cols-12 gap-3 sm:gap-4 p-4 sm:p-6">
                {/* Sidebar */}
                <div className="col-span-3 hidden sm:flex flex-col gap-2">
                  {["Overview", "Projects", "Insights", "Team", "Settings"].map((s, i) => (
                    <div
                      key={s}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                        i === 0
                          ? "bg-gradient-to-r from-accent-500/20 to-violet-500/10 text-white ring-1 ring-accent-400/30"
                          : "text-ink-400"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                      {s}
                    </div>
                  ))}
                </div>
                {/* Main */}
                <div className="col-span-12 sm:col-span-9 flex flex-col gap-3 sm:gap-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { l: "Active users", v: "24,891", d: "+12.4%" },
                      { l: "Revenue", v: "$48.2k", d: "+8.1%" },
                      { l: "Conversion", v: "3.92%", d: "+0.6%" },
                    ].map((k) => (
                      <div
                        key={k.l}
                        className="rounded-xl bg-white/[0.03] border border-white/5 p-3 sm:p-4"
                      >
                        <div className="text-[10px] sm:text-xs text-ink-400">{k.l}</div>
                        <div className="mt-1 text-base sm:text-xl font-bold text-white">{k.v}</div>
                        <div className="text-[10px] sm:text-xs text-emerald-400">{k.d}</div>
                      </div>
                    ))}
                  </div>
                  {/* Chart */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4 flex-1 min-h-[160px]">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs sm:text-sm font-medium text-white">Weekly performance</div>
                      <div className="text-[10px] sm:text-xs text-ink-400">Last 7 days</div>
                    </div>
                    <svg viewBox="0 0 400 120" className="w-full h-24 sm:h-32">
                      <defs>
                        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,90 C40,70 60,80 90,60 C120,40 150,55 180,40 C210,25 240,45 270,30 C300,15 330,35 360,20 L400,15 L400,120 L0,120 Z"
                        fill="url(#area)"
                      />
                      <path
                        d="M0,90 C40,70 60,80 90,60 C120,40 150,55 180,40 C210,25 240,45 270,30 C300,15 330,35 360,20 L400,15"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating accents */}
          <div className="hidden sm:block absolute -left-6 top-1/3 animate-float-slow">
            <div className="rounded-2xl border border-white/10 bg-ink-900/80 backdrop-blur px-4 py-3 shadow-2xl">
              <div className="flex items-center gap-2 text-xs text-ink-200">
                <Icon.Sparkles className="h-4 w-4 text-accent-400" />
                AI suggested 3 fixes
              </div>
            </div>
          </div>
          <div className="hidden sm:block absolute -right-4 bottom-10 animate-float-slow" style={{ animationDelay: "1.5s" }}>
            <div className="rounded-2xl border border-white/10 bg-ink-900/80 backdrop-blur px-4 py-3 shadow-2xl">
              <div className="flex items-center gap-2 text-xs text-ink-200">
                <Icon.Check className="h-4 w-4 text-emerald-400" />
                Deploy succeeded in 12s
              </div>
            </div>
          </div>
        </div>

        {/* Logo strip */}
        <div className="reveal mt-16 sm:mt-20">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-400">
            Trusted by 12,000+ teams worldwide
          </p>
          <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex w-max animate-marquee gap-12 sm:gap-16 opacity-70">
              {[...Array(2)].map((_, dup) => (
                <div key={dup} className="flex gap-12 sm:gap-16 items-center">
                  {["Northwind", "Acme Co", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne"].map((b) => (
                    <span key={b + dup} className="text-xl sm:text-2xl font-bold tracking-tight text-ink-300/80 whitespace-nowrap">
                      {b}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
const FEATURES = [
  {
    icon: Icon.Bolt,
    title: "Lightning fast",
    desc: "Sub-50ms response times powered by an edge-first architecture. Your users feel the difference instantly.",
    accent: "from-accent-500/20 to-accent-500/0",
  },
  {
    icon: Icon.Layers,
    title: "Composable workflows",
    desc: "Mix and match building blocks to design workflows that match how your team actually ships.",
    accent: "from-violet-500/20 to-violet-500/0",
  },
  {
    icon: Icon.Shield,
    title: "Enterprise-grade security",
    desc: "SOC 2 Type II, end-to-end encryption, and granular role-based access — secure by default.",
    accent: "from-emerald-500/20 to-emerald-500/0",
  },
  {
    icon: Icon.Sparkles,
    title: "AI-native assistant",
    desc: "Built-in AI helps you draft, summarize, and automate repetitive work without leaving your tools.",
    accent: "from-fuchsia-500/20 to-fuchsia-500/0",
  },
  {
    icon: Icon.Globe,
    title: "Global by design",
    desc: "Localized in 30+ languages with regional data residency options for every market you serve.",
    accent: "from-sky-500/20 to-sky-500/0",
  },
  {
    icon: Icon.Chart,
    title: "Insights that matter",
    desc: "Beautiful dashboards and real-time analytics so you can act on data, not dashboards full of noise.",
    accent: "from-amber-500/20 to-amber-500/0",
  },
];

function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Features
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Everything you need.{" "}
            <span className="text-ink-400">Nothing you don't.</span>
          </h2>
          <p className="reveal mt-4 text-ink-300 text-base sm:text-lg">
            A thoughtfully designed toolkit that grows with your team — from your
            first prototype to your thousandth release.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="reveal card-glow group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.04] hover:border-white/20"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.accent} ring-1 ring-white/10 text-white`}
              >
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.desc}</p>
              <div className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-accent-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition">
                Learn more <Icon.Arrow className="h-3.5 w-3.5" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats / Social proof ---------- */
function Stats() {
  const stats = [
    { v: "12k+", l: "Active teams" },
    { v: "99.99%", l: "Uptime SLA" },
    { v: "4.9/5", l: "Customer rating" },
    { v: "60+", l: "Integrations" },
  ];
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 sm:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.l} className="text-center lg:text-left">
                <div className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gradient">
                  {s.v}
                </div>
                <div className="mt-2 text-sm text-ink-300">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
const TESTIMONIALS = [
  {
    quote:
      "Lumen replaced four tools for us in the first week. Our team ships twice as fast and the design system alone was worth it.",
    name: "Maya Chen",
    role: "VP of Product, Northwind",
    initials: "MC",
    color: "from-accent-500 to-violet-500",
  },
  {
    quote:
      "The polish is unreal. Every interaction feels considered. Our designers and engineers actually want to use it.",
    name: "Jordan Reyes",
    role: "Engineering Lead, Acme Co",
    initials: "JR",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    quote:
      "We onboarded our entire 80-person org in an afternoon. Adoption has never been this easy to drive company-wide.",
    name: "Priya Patel",
    role: "Head of Operations, Globex",
    initials: "PP",
    color: "from-emerald-500 to-teal-500",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Loved by teams
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Don't take our word for it.
          </h2>
        </div>

        <div className="mt-12 sm:mt-16 grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="reveal card-glow relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 hover:-translate-y-1 hover:bg-white/[0.04] transition"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Icon.Star key={idx} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 text-ink-100 leading-relaxed">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-sm font-semibold text-ink-950`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-ink-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing teaser ---------- */
function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "/forever",
      desc: "For individuals exploring Lumen.",
      features: ["Up to 3 projects", "Community support", "Core integrations"],
      cta: "Get started",
      featured: false,
    },
    {
      name: "Pro",
      price: "$24",
      period: "/user / mo",
      desc: "For growing product teams.",
      features: [
        "Unlimited projects",
        "AI assistant included",
        "Priority support",
        "Advanced analytics",
      ],
      cta: "Start free trial",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "For organizations at scale.",
      features: ["SSO & SCIM", "Dedicated CSM", "Custom SLAs", "On-prem option"],
      cta: "Talk to sales",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Pricing
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Simple plans that scale with you.
          </h2>
          <p className="reveal mt-4 text-ink-300">
            Start free. Upgrade when you're ready. No surprises.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-3">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`reveal relative rounded-2xl p-6 sm:p-8 transition duration-300 hover:-translate-y-1 ${
                p.featured
                  ? "border border-accent-400/40 bg-gradient-to-b from-accent-500/10 to-violet-500/5 shadow-[0_20px_60px_-20px_rgba(34,211,238,0.4)]"
                  : "border border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent-500 to-violet-500 px-3 py-1 text-xs font-semibold text-ink-950">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-400">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{p.price}</span>
                <span className="text-sm text-ink-400">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-200">
                    <Icon.Check className="h-4 w-4 mt-0.5 text-accent-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-7 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  p.featured
                    ? "btn-shine bg-gradient-to-r from-accent-500 to-violet-500 text-ink-950 hover:-translate-y-0.5"
                    : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    {
      q: "Do I need a credit card to start?",
      a: "Nope. The Starter plan is free forever, and Pro comes with a 14-day trial — no card required up front.",
    },
    {
      q: "Can I switch plans later?",
      a: "Absolutely. You can upgrade, downgrade, or cancel at any time from your billing dashboard.",
    },
    {
      q: "Is my data secure?",
      a: "Yes. We're SOC 2 Type II certified, encrypt all data in transit and at rest, and offer regional data residency on Enterprise.",
    },
    {
      q: "Do you offer discounts for non-profits?",
      a: "We do! Reach out to our team and we'll set you up with a meaningful discount on Pro or Enterprise.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            FAQ
          </p>
          <h2 className="reveal mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Questions, answered.
          </h2>
        </div>
        <div className="mt-10 sm:mt-14 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="reveal">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-white/[0.02] transition"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-medium text-white">{it.q}</span>
                  <span
                    className={`h-7 w-7 shrink-0 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-ink-200 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M12 5 V19 M5 12 H19" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-ink-300 leading-relaxed">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA / Newsletter ---------- */
function CTA() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      inputRef.current?.focus();
      return;
    }
    if (!validate(email)) {
      setError("Please enter a valid email address.");
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setSuccess(true);
  };

  return (
    <section id="cta" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800/80 via-ink-900/80 to-ink-950 p-8 sm:p-14">
          {/* Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Ready to ship something{" "}
                <span className="text-gradient">remarkable?</span>
              </h2>
              <p className="mt-4 text-ink-300 text-base sm:text-lg max-w-xl">
                Join 12,000+ teams already building faster with Lumen. Get product
                updates, tips, and early access to new features.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-200">
                {["Free 14-day Pro trial", "No credit card required", "Cancel anytime"].map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-500/20 text-accent-300">
                      <Icon.Check className="h-3 w-3" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {success ? (
                <div
                  role="status"
                  className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Icon.Check className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-base font-semibold text-white">Thank you for subscribing!</div>
                      <div className="text-sm text-emerald-200/80">
                        We've sent a confirmation to {email}.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-3">
                  <label htmlFor="email" className="block text-sm font-medium text-ink-200">
                    Email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <input
                        ref={inputRef}
                        id="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        aria-invalid={!!error}
                        aria-describedby={error ? "email-error" : undefined}
                        className={`w-full rounded-xl bg-white/5 border px-4 py-3.5 text-sm text-white placeholder:text-ink-400 outline-none transition focus:bg-white/10 ${
                          error
                            ? "border-red-400/60 focus:border-red-400 focus:ring-2 focus:ring-red-400/30"
                            : "border-white/10 focus:border-accent-400 focus:ring-2 focus:ring-accent-400/30"
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-shine inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-500 to-violet-500 px-5 py-3.5 text-sm font-semibold text-ink-950 hover:-translate-y-0.5 transition"
                    >
                      Get started <Icon.Arrow className="h-4 w-4" />
                    </button>
                  </div>
                  {error && (
                    <p id="email-error" className="text-sm text-red-400 flex items-center gap-1.5">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-400" />
                      {error}
                    </p>
                  )}
                  <p className="text-xs text-ink-400">
                    By subscribing you agree to our Terms and Privacy Policy.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
    { title: "Company", links: ["About", "Customers", "Careers", "Contact"] },
    { title: "Resources", links: ["Docs", "Guides", "Blog", "Community"] },
    { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
  ];
  return (
    <footer className="relative border-t border-white/5 bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/20 to-violet-500/20 ring-1 ring-white/10">
                <Icon.Logo className="h-6 w-6" />
              </span>
              <span className="text-lg font-bold tracking-tight">Lumen</span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-ink-400 leading-relaxed">
              The all-in-one platform for modern product teams. Built with care in
              San Francisco, Berlin, and Tokyo.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {["Twitter", "GitHub", "LinkedIn", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-ink-300 hover:text-white hover:bg-white/10 transition"
                >
                  <span className="text-[10px] font-bold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold text-white">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ink-400 hover:text-white transition"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} Lumen Labs, Inc. All rights reserved.
          </p>
          <p className="text-xs text-ink-400">
            Made with <span className="text-accent-400">♥</span> for product teams.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- App ---------- */
export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-ink-950 text-ink-100 selection:bg-accent-500/40">
      <Header />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}