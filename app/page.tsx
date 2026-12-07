
import type { CSSProperties } from "react";

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Managed IT Support",
    description:
      "Dependable, proactive IT support that keeps your people productive and your business moving.",
    features: ["Remote & onsite support", "Monitoring & maintenance"],
  },
  {
    number: "02",
    icon: "◇",
    title: "Cyber Security",
    description:
      "Practical security solutions designed to protect your users, devices and business data.",
    features: ["Endpoint protection", "Identity & email security"],
  },
  {
    number: "03",
    icon: "▦",
    title: "Microsoft 365",
    description:
      "Make the most of Microsoft 365 with secure configuration, licensing and ongoing support.",
    features: ["Teams & SharePoint", "Licensing & migrations"],
  },
  {
    number: "04",
    icon: "↗",
    title: "Backup & Recovery",
    description:
      "Protect your critical information with reliable backups and a clear plan for recovery.",
    features: ["Cloud & local backup", "Business continuity"],
  },
];

const benefits = [
  {
    title: "Responsive support",
    description:
      "Clear communication and practical solutions when your business needs help.",
  },
  {
    title: "Security first",
    description:
      "Protection, monitoring and good security practices built into our approach.",
  },
  {
    title: "A genuine partnership",
    description:
      "IT support that understands your business, not just your technology.",
  },
];

const process = [
  {
    step: "01",
    title: "Understand your business",
    description:
      "We discuss your current IT setup, challenges and what you need from a support partner.",
  },
  {
    step: "02",
    title: "Plan a smooth transition",
    description:
      "We review your systems, coordinate the handover and prepare your support environment.",
  },
  {
    step: "03",
    title: "Support your growth",
    description:
      "With onboarding complete, we provide ongoing support, monitoring and guidance.",
  },
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Client Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Home() {
  return (
    <main
      id="home"
      className="min-h-screen overflow-x-hidden bg-[#090D12] text-white"
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes ambientFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(35px, -30px, 0);
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-enter {
          animation: fadeUp 0.8s ease-out both;
        }

        .hero-enter-delay {
          animation: fadeUp 0.9s 0.15s ease-out both;
        }

        .ambient-glow {
          animation: ambientFloat 18s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .hero-enter,
          .hero-enter-delay,
          .ambient-glow {
            animation: none;
          }
        }
      `}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="ambient-glow absolute -right-48 top-0 h-[650px] w-[650px] rounded-full bg-emerald-400/10 blur-[150px]" />
        <div className="absolute -left-48 top-[450px] h-[650px] w-[650px] rounded-full bg-blue-600/10 blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[150px]" />
      </div>

      <div className="relative z-10">
        {/* HEADER */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090D12]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
            <a href="#home" aria-label="Mainstay IT home">
              <img
                src="/mainstay-logo.png"
                alt="Mainstay IT"
                className="h-12 w-auto object-contain md:h-14"
              />
            </a>

            {/* DESKTOP NAVIGATION */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-zinc-400 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-4 lg:flex">
              <a
                href="https://www.instagram.com/mainstay.it/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mainstay IT Instagram"
                className="text-zinc-400 transition hover:text-emerald-400"
              >
                <InstagramIcon />
              </a>

              <a
                href="/client-login"
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
              >
                Client Portal
              </a>

              <a
                href="#contact"
                className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#090D12] transition hover:bg-emerald-300"
              >
                Get in touch
              </a>
            </div>

            {/* MOBILE MENU */}
            <details className="group relative lg:hidden">
              <summary
                aria-label="Open navigation menu"
                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-white/15 text-xl text-white [&::-webkit-details-marker]:hidden"
              >
                <span className="group-open:hidden">☰</span>
                <span className="hidden group-open:inline">×</span>
              </summary>

              <nav
                aria-label="Mobile navigation"
                className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-white/10 bg-[#171D25] p-4 shadow-2xl"
              >
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-lg px-4 py-3 text-sm text-zinc-200 hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="my-3 border-t border-white/10" />

                <a
                  href="/client-login"
                  className="block rounded-lg px-4 py-3 text-sm text-emerald-300"
                >
                  Client Portal
                </a>

                <a
                  href="https://www.instagram.com/mainstay.it/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-4 py-3 text-sm text-zinc-200"
                >
                  Instagram
                </a>

                <a
                  href="tel:01603555820"
                  className="block rounded-lg px-4 py-3 text-sm text-zinc-200"
                >
                  01603 555820
                </a>
              </nav>
            </details>
          </div>
        </header>

        {/* HERO */}
        <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-28 pt-24 md:px-8 lg:grid-cols-2 lg:pb-36 lg:pt-36">
          <div className="hero-enter">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium tracking-wide text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              NORWICH-BASED MANAGED IT SERVICES
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
              IT that works.
              <br />
              <span className="text-emerald-400">
                Support you
                <br />
                can depend on.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
              Reliable IT support, cyber security and Microsoft 365
              solutions that help your business stay productive,
              protected and prepared for what&apos;s next.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full bg-emerald-400 px-7 py-4 font-semibold text-[#090D12] transition hover:-translate-y-1 hover:bg-emerald-300"
              >
                Talk to Mainstay IT
                <ArrowIcon />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-white/40 hover:bg-white/5"
              >
                Explore our services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-zinc-500">
              <span>✓ Business-focused support</span>
              <span>✓ Security-first approach</span>
              <span>✓ Norfolk & beyond</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-enter-delay relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-emerald-400/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#151C24] p-5 shadow-2xl md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    The Mainstay approach
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">
                    Technology, taken care of.
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-2xl text-emerald-300">
                  ✓
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Reliable IT support",
                    subtitle: "Keeping your team productive",
                    icon: "01",
                  },
                  {
                    title: "Business protection",
                    subtitle: "Security built into your IT",
                    icon: "02",
                  },
                  {
                    title: "Cloud & Microsoft 365",
                    subtitle: "Connected and collaborative",
                    icon: "03",
                  },
                  {
                    title: "Backup & continuity",
                    subtitle: "Prepared for the unexpected",
                    icon: "04",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.04] p-5 transition hover:border-emerald-400/30 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-sm font-semibold text-emerald-300">
                      {item.icon}
                    </div>

                    <div className="flex-1">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-zinc-500">
                        {item.subtitle}
                      </p>
                    </div>

                    <span className="text-emerald-400">✓</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-emerald-400/10 p-5">
                <div>
                  <p className="font-semibold text-emerald-300">
                    Your IT. Our priority.
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    A dependable partner for your business
                  </p>
                </div>
                <span className="text-2xl text-emerald-300">↗</span>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE STRIP */}
        <section className="border-y border-white/10 bg-white/[0.025]">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 py-9 text-center md:grid-cols-3 md:px-8">
            {[
              "Responsive & practical support",
              "Secure by design",
              "A partner you can rely on",
            ].map((item) => (
              <p
                key={item}
                className="text-sm font-medium tracking-wide text-zinc-300"
              >
                <span className="mr-3 text-emerald-400">✦</span>
                {item}
              </p>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                What we do
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
                Everything your business needs to stay connected.
              </h2>
            </div>

            <p className="max-w-sm leading-7 text-zinc-400">
              Practical IT services designed around your business,
              without unnecessary complexity.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <a
                key={service.number}
                href="#contact"
                className="group rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-white/[0.065]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-3xl text-emerald-300">
                    {service.icon}
                  </div>

                  <span className="text-sm text-zinc-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-md leading-7 text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  Enquire about this service
                  <ArrowIcon />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT / WHY MAINSTAY */}
        <section
          id="about"
          className="scroll-mt-28 border-y border-white/10 bg-[#10161D]"
        >
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:px-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Why Mainstay IT
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                More than IT support.
                <br />
                <span className="text-zinc-500">
                  A partner in your business.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-lg leading-8 text-zinc-400">
                Technology should help your business move forward,
                not hold it back. We focus on building dependable
                relationships, solving problems efficiently and
                helping businesses make better use of their IT.
              </p>

              <a
                href="#contact"
                className="mt-9 inline-flex items-center gap-3 font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Start a conversation
                <ArrowIcon />
              </a>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="text-sm font-semibold text-emerald-400">
                    0{index + 1}
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 leading-7 text-zinc-400">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SWITCHING PROVIDERS */}
        <section className="mx-auto max-w-7xl px-6 py-28 md:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Switching IT providers
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
              Changing IT support shouldn't disrupt your business.
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              We understand that changing IT providers is a big
              decision. Our structured approach helps make the
              transition straightforward and reassuring.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8"
              >
                <span className="text-5xl font-bold text-emerald-400/40">
                  {item.step}
                </span>

                <h3 className="mt-8 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CLIENT TESTIMONIAL */}
        <section
          id="testimonials"
          className="scroll-mt-28 border-y border-white/10 bg-[#10161D]"
        >
          <div className="mx-auto max-w-7xl px-6 py-28 md:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Client Stories
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
              Trust built through great service.
            </h2>

            <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#171D25] p-8 md:p-12">
              <div className="mb-8 text-6xl leading-none text-emerald-400">
                “
              </div>

              <blockquote className="space-y-6 text-base leading-8 text-zinc-200 md:text-lg md:leading-9">
                <p>
                  Changing your IT provider can be a daunting prospect
                  for any business, particularly when you rely so
                  heavily on your IT infrastructure. Taking the risk
                  of making a change can feel nerve-racking, but
                  Mainstay made the entire process reassuring and
                  straightforward. The transition was seamless, with
                  no disruption to our services. Mainstay delivered
                  fantastic service while helping us achieve cost
                  savings in an incredibly challenging market.
                </p>

                <p>
                  Since establishing our partnership, we’ve found
                  their support to be responsive, clear and efficient,
                  with issues resolved quickly and effectively.
                  This allows us to focus on what matters most –
                  running our business. It’s reassuring to have an
                  IT partner we can truly rely on, and we would
                  highly recommend Mainstay IT to any business
                  looking for dependable, professional IT support.
                </p>
              </blockquote>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8">
                <div>
                  <p className="text-lg font-semibold">
                    Pentaco Construction
                  </p>

                  <p className="mt-1 text-sm text-zinc-400">
                    Mainstay IT Client
                  </p>
                </div>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium text-emerald-300">
                  Client testimonial
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 md:px-8"
        >
          <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-[#171D25] lg:grid-cols-2">
            <div className="bg-[#111A20] p-8 md:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Let's talk
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Ready for IT support that works for you?
              </h2>

              <p className="mt-7 max-w-lg leading-8 text-zinc-400">
                Whether you're looking to change providers, improve
                security or discuss your IT requirements, we'd be
                happy to hear from you.
              </p>

              <div className="mt-12 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Email
                  </p>
                  <a
                    href="mailto:support@mainstayit.co.uk"
                    className="mt-2 block break-all font-medium hover:text-emerald-400"
                  >
                    support@mainstayit.co.uk
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Telephone
                  </p>
                  <a
                    href="tel:01603555820"
                    className="mt-2 block font-medium hover:text-emerald-400"
                  >
                    01603 555820
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    Location
                  </p>
                  <p className="mt-2 font-medium">
                    Norwich, Norfolk
                  </p>
                </div>
              </div>
            </div>

            {/* EXISTING FORMSPREE INTEGRATION */}
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-semibold">
                Send us an enquiry
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Tell us a little about your business and how we can help.
              </p>

              <form
                action="https://formspree.io/f/xrernwkk"
                method="POST"
                className="mt-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Full name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.co.uk"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Company
                  </label>

                  <input
                    id="contact-company"
                    type="text"
                    name="company"
                    placeholder="Company name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    How can we help?
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your IT requirements..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-emerald-400 px-6 py-4 font-semibold text-[#090D12] transition hover:bg-emerald-300"
                >
                  Send enquiry
                  <ArrowIcon />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-[#070A0E]">
          <div className="mx-auto max-w-7xl px-6 py-12 md:px-8">
            <div className="flex flex-col justify-between gap-10 md:flex-row">
              <div className="max-w-sm">
                <img
                  src="/mainstay-logo.png"
                  alt="Mainstay IT"
                  className="h-14 w-auto object-contain"
                />

                <p className="mt-5 text-sm leading-7 text-zinc-500">
                  Dependable IT support, cyber security and cloud
                  solutions for businesses across Norfolk and beyond.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-12">
                <div>
                  <h3 className="mb-5 text-sm font-semibold">
                    Explore
                  </h3>

                  <div className="space-y-3">
                    {navigation.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block text-sm text-zinc-500 transition hover:text-white"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-5 text-sm font-semibold">
                    Connect
                  </h3>

                  <div className="space-y-3">
                    <a
                      href="/client-login"
                      className="block text-sm text-zinc-500 hover:text-white"
                    >
                      Client Portal
                    </a>

                    <a
                      href="https://www.instagram.com/mainstay.it/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm text-zinc-500 hover:text-white"
                    >
                      Instagram
                    </a>

                    <a
                      href="mailto:support@mainstayit.co.uk"
                      className="block text-sm text-zinc-500 hover:text-white"
                    >
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-zinc-600 md:flex-row">
              <p>
                © {new Date().getFullYear()} Mainstay IT Ltd.
                All rights reserved.
              </p>

              <p>Professional IT support. Norwich, Norfolk.</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
