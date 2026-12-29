/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import {
  NAV_ITEMS,
  SKILL_AREAS,
  SNAPSHOT_ITEMS,
  STATS,
  TICKER_SKILLS,
} from './data/content';

export default function App() {
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
    const ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (ogUrl) {
      ogUrl.setAttribute('content', canonicalUrl);
    }
  }, []);

  // Duplicate two identical halves (each repeating the 4 skills twice) so even
  // 1920px+ ultrawide screens loop seamlessly with zero empty gaps.
  const tickerHalf = [...TICKER_SKILLS, ...TICKER_SKILLS];

  return (
    <div className="min-h-screen bg-[#080808] text-[#e5e5e5]">
      {/* Minimal Navbar: Brand only on mobile; Brand + ABOUT | SKILLS on md+ */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080808]/95">
        <div className="mx-auto flex h-[52px] max-w-[1240px] items-center justify-between gap-6 px-5 min-[375px]:px-6 md:h-[62px] md:px-10 lg:h-[68px] lg:px-12 xl:px-16">
          <a
            href="#home"
            className="font-sans text-[12px] sm:text-[12.5px] lg:text-[13px] font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 text-[#f5f5f5] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
            aria-label="THEIMRANMOHAMMAD Home"
          >
            <span>THEIMRAN</span>
            <span className="font-medium text-[#9a9a9a]">MOHAMMAD</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {NAV_ITEMS.map((item, idx) => (
              <div key={item.href} className="flex items-center gap-5 lg:gap-6">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-3 w-px bg-white/[0.16]"
                  />
                )}
                <a
                  href={item.href}
                  className="font-sans text-[10.5px] lg:text-[11px] font-medium tracking-[0.22em] uppercase whitespace-nowrap shrink-0 text-[#9c9c9c] transition-colors duration-200 hover:text-[#f5f5f5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
                >
                  {item.label}
                </a>
              </div>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* SECTION 01 — HOME / HERO */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="mx-auto max-w-[1240px] md:px-10 lg:px-12 lg:py-20 xl:px-16 xl:py-24"
        >
          <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-20">
            {/* Hero Editorial Copy */}
            <div className="px-5 pt-20 pb-14 min-[375px]:px-6 min-[375px]:pt-24 md:px-0 md:pt-28 md:pb-16 lg:col-span-7 lg:py-0">
              {/* Eyebrow */}
              <div className="mb-7 flex items-start gap-3.5 sm:mb-8 sm:gap-4">
                <span
                  className="mt-[9px] h-px w-7 sm:w-8 shrink-0 bg-white/45"
                  aria-hidden="true"
                />
                <p className="font-sans text-[10px] sm:text-[11px] leading-[1.6] tracking-[0.2em] sm:tracking-[0.24em] text-[#a8a8a8] uppercase">
                  CREATIVE DEVELOPER &amp; INNOVATOR · THEIMRANMOHAMMAD
                </p>
              </div>

              {/* Main Display Heading */}
              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.65rem,12.5vw,4.5rem)] lg:text-[clamp(4rem,6vw,5.65rem)] leading-[0.98] tracking-[-0.02em] font-medium text-[#f5f5f5]"
              >
                <span className="block">Imran</span>
                <span className="block italic font-normal text-[#9e9e9e]">
                  Mohammad.
                </span>
              </h1>

              {/* Role Description */}
              <p className="mt-7 sm:mt-8 font-sans text-[10px] sm:text-[11.5px] leading-[1.85] tracking-[0.18em] sm:tracking-[0.22em] text-[#848484] uppercase">
                <span className="font-semibold text-[#f3f3f3]">
                  CREATIVE DEVELOPER
                </span>
                <span aria-hidden="true" className="mx-2 text-[#5c5c5c]">
                  &amp;
                </span>
                <span>INNOVATOR</span>
              </p>

              {/* Short Introduction */}
              <p className="mt-7 sm:mt-8 max-w-[46ch] font-serif text-[clamp(1.0625rem,2.4vw,1.25rem)] lg:text-[clamp(1.125rem,1.4vw,1.28rem)] leading-[1.7] text-[#d2d2d2]">
                I started my journey with video editing, built my skills through
                real client projects and generated over{' '}
                <strong className="font-bold text-[#f7f7f7]">
                  ₹1 lakh personally within six months
                </strong>
                . Today, I&apos;m focused on building{' '}
                <strong className="font-bold text-[#f7f7f7]">
                  technology systems, LLM-powered solutions and AI agents
                </strong>{' '}
                that help people save time.
              </p>

              {/* Hero Actions */}
              <div className="mt-9 sm:mt-10 flex flex-col items-start gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#about"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#e6e6e6] px-7 sm:px-8 py-3.5 font-sans text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#0c0c0c] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
                >
                  READ MY STORY
                  <span
                    aria-hidden="true"
                    className="ml-2.5 text-[13px] leading-none"
                  >
                    →
                  </span>
                </a>

                <a
                  href="#quote"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/[0.2] bg-transparent px-7 sm:px-8 py-3.5 font-sans text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#f0f0f0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/[0.45] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
                >
                  MY PHILOSOPHY
                </a>
              </div>
            </div>

            {/* Personal Portrait Container */}
            <div
              aria-label="Portrait of Imran Mohammad"
              className="mx-auto w-full md:max-w-[540px] lg:col-span-5 lg:max-w-[440px] lg:mx-0 lg:ml-auto"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border-y border-white/[0.08] bg-[#111111] md:border md:rounded-sm">
                <img
                  src="/assets/aistudio/image_d909f8a7.png"
                  alt="Imran Mohammad, Creative Developer and Innovator"
                  width={1024}
                  height={1536}
                  fetchPriority="high"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_30%]"
                />

                {/* Image Badge */}
                <div className="absolute bottom-4 left-3.5 right-3.5 min-[375px]:bottom-5 min-[375px]:left-4 min-[375px]:right-4 sm:bottom-6 sm:left-6 sm:right-6 lg:bottom-5 lg:left-4 lg:right-4 xl:bottom-6 xl:left-5 xl:right-5">
                  <div className="inline-flex max-w-full items-center gap-2 min-[375px]:gap-2.5 rounded-full border border-white/[0.16] bg-[#0a0a0a] px-3 py-2 min-[375px]:px-3.5 min-[375px]:py-2.5 sm:px-5 lg:px-3.5 xl:px-4">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[7.75px] min-[375px]:text-[8.5px] sm:text-[10px] lg:text-[8.25px] xl:text-[9.5px] font-medium tracking-[0.08em] min-[375px]:tracking-[0.12em] sm:tracking-[0.18em] lg:tracking-[0.1em] xl:tracking-[0.14em] text-[#eaeaea] uppercase whitespace-nowrap">
                      CREATIVE DEVELOPER · THEIMRANMOHAMMAD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Automatic Moving Skills Ticker (Supporting Element) */}
        <div
          className="border-y border-white/[0.08] bg-[#080808] py-4 sm:py-5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="skills-ticker-track">
            <div className="flex shrink-0 items-center">
              {tickerHalf.map((skill, idx) => (
                <div
                  key={`a-${skill}-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10 whitespace-nowrap"
                >
                  <span className="text-[11px] text-[#6d6d6d]">✦</span>
                  <span className="font-sans text-[10.5px] sm:text-[11px] tracking-[0.26em] text-[#929292] uppercase">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex shrink-0 items-center">
              {tickerHalf.map((skill, idx) => (
                <div
                  key={`b-${skill}-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10 whitespace-nowrap"
                >
                  <span className="text-[11px] text-[#6d6d6d]">✦</span>
                  <span className="font-sans text-[10.5px] sm:text-[11px] tracking-[0.26em] text-[#929292] uppercase">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Band (Supporting Element — 3 Requested Stats Only) */}
        <div
          aria-label="Key statistics"
          className="border-b border-white/[0.08] bg-[#0a0a0a]"
        >
          <div className="mx-auto max-w-[1240px] md:px-10 lg:px-12 xl:px-16">
            <dl className="grid grid-cols-2">
              {STATS.map((stat, idx) => {
                const isThird = idx === 2;
                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col items-center justify-center px-4 py-10 text-center sm:px-8 sm:py-12 lg:py-14 ${
                      isThird
                        ? 'col-span-2 border-t border-white/[0.08]'
                        : idx === 0
                          ? 'border-r border-white/[0.08]'
                          : ''
                    }`}
                  >
                    <dt className="font-sans text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.22em] sm:tracking-[0.26em] text-[#8a8a8a] uppercase order-2 mt-3">
                      {stat.label}
                    </dt>
                    <dd className="font-display tabular-nums text-[clamp(2.35rem,6vw,4rem)] leading-none tracking-[-0.02em] font-normal text-[#f4f4f4] order-1">
                      {stat.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {/* SECTION 02 — ABOUT / MY JOURNEY (Desktop 2-Column Editorial Composition) */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="bg-[#080808]"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-20 min-[375px]:px-6 md:px-10 md:py-24 lg:px-12 lg:py-28 xl:px-16 xl:py-32">
            {/* Section Eyebrow & Heading */}
            <div className="mb-10 md:mb-12 lg:mb-14 max-w-[68ch]">
              <p className="font-sans text-[10.5px] sm:text-[11px] tracking-[0.28em] text-[#8d8d8d] uppercase">
                01 — ABOUT
              </p>

              <h2
                id="about-heading"
                className="mt-5 font-display text-[clamp(2rem,5vw,2.75rem)] lg:text-[clamp(2.5rem,3.6vw,3.15rem)] leading-[1.14] tracking-[-0.015em] font-medium text-[#f4f4f4]"
              >
                A journey built on{' '}
                <span className="italic font-normal text-[#9c9c9c]">
                  skills, curiosity
                </span>{' '}
                and execution.
              </h2>
            </div>

            {/* Two-Column Desktop Layout: Left Narrative + Right Personal Snapshot Card */}
            <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
              {/* Left Column — Exactly Three Story Paragraphs */}
              <div className="lg:col-span-7 max-w-[62ch]">
                <div className="space-y-6 font-serif text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-[1.78] text-[#cccccc]">
                  <p>
                    My journey started with{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      video editing
                    </strong>
                    . During my{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      Class 9 final examinations
                    </strong>
                    , I watched a video by{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      Prashant Kirad
                    </strong>{' '}
                    about how to earn money. It changed the way I thought about
                    opportunities and motivated me to start learning practical
                    skills.
                  </p>

                  <p>
                    I started working as a{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      video editor for clients
                    </strong>{' '}
                    and gradually got projects through referrals. Over the next
                    six months, I personally earned more than{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      ₹1 lakh through client work
                    </strong>
                    . Along the way, I expanded my knowledge into{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      Digital Marketing, Marketing Strategy, AI and Development
                    </strong>
                    .
                  </p>

                  <p>
                    Today, I&apos;m focused on building my own{' '}
                    <strong className="font-bold text-[#f5f5f5]">
                      technology systems, exploring LLMs and developing AI
                      agents
                    </strong>{' '}
                    that help people save time and solve real-world problems. My
                    journey is still evolving, and I&apos;m continuously
                    learning, experimenting and building.
                  </p>
                </div>
              </div>

              {/* Right Column — Bordered Personal Snapshot Card (Static, Not Sticky) */}
              <aside
                aria-labelledby="snapshot-heading"
                className="mt-14 lg:col-span-5 lg:mt-1"
              >
                <div className="rounded-xl border border-white/[0.11] bg-[#0d0d0d] p-6 sm:p-8 lg:p-8 xl:p-9">
                  <h3
                    id="snapshot-heading"
                    className="mb-5 font-sans text-[10.5px] sm:text-[11px] tracking-[0.26em] text-[#8e8e8e] uppercase"
                  >
                    PERSONAL SNAPSHOT
                  </h3>

                  <dl className="divide-y divide-white/[0.08]">
                    {SNAPSHOT_ITEMS.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-1.5 py-4 min-[375px]:flex-row min-[375px]:items-start min-[375px]:justify-between min-[375px]:gap-5 first:pt-2 last:pb-1"
                      >
                        <dt className="shrink-0 pt-0.5 font-sans text-[9.5px] min-[375px]:text-[10px] sm:text-[10.5px] font-semibold tracking-[0.2em] text-[#f2f2f2] uppercase">
                          {item.label}
                        </dt>
                        <dd className="min-w-0 flex-1 font-serif text-[14.5px] sm:text-[15.5px] leading-[1.45] text-[#e0e0e0] min-[375px]:text-right">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SECTION 03 — SKILLS & TECHNOLOGY */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-t border-white/[0.08]"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-20 min-[375px]:px-6 md:px-10 md:py-24 lg:px-12 lg:py-28 xl:px-16">
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="mb-6 lg:col-span-4 lg:mb-0">
                <p className="font-sans text-[10.5px] sm:text-[11px] tracking-[0.28em] text-[#8d8d8d] uppercase lg:pt-2">
                  02 — SKILLS &amp; TECHNOLOGY
                </p>
              </div>

              <div className="lg:col-span-8">
                <h2
                  id="skills-heading"
                  className="max-w-[24ch] font-display text-[clamp(1.95rem,4.6vw,2.6rem)] lg:text-[clamp(2.35rem,3.4vw,2.9rem)] leading-[1.16] tracking-[-0.015em] font-medium text-[#f4f4f4]"
                >
                  Four areas. One continuous{' '}
                  <span className="italic font-normal text-[#9c9c9c]">
                    journey of building.
                  </span>
                </h2>

                <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {SKILL_AREAS.map((skill) => (
                    <article key={skill.index} className="py-7 sm:py-8">
                      <h3 className="font-sans text-[11px] sm:text-[11.5px] font-semibold tracking-[0.24em] text-[#f3f3f3] uppercase">
                        <span className="text-[#8e8e8e]">{skill.index}</span>
                        <span aria-hidden="true" className="mx-2.5 text-[#5c5c5c]">
                          —
                        </span>
                        <span>{skill.title}</span>
                      </h3>
                      <p className="mt-3 max-w-[60ch] font-serif text-[clamp(1.03125rem,1.35vw,1.15625rem)] leading-[1.7] text-[#c8c8c8]">
                        {skill.description}
                      </p>
                    </article>
                  ))}
                </div>

                <p className="mt-9 max-w-[62ch] font-serif text-[clamp(1.0625rem,1.35vw,1.1875rem)] leading-[1.78] text-[#cccccc]">
                  I&apos;m currently focused on building my own{' '}
                  <strong className="font-bold text-[#f5f5f5]">
                    technology systems, exploring large language models and
                    developing AI agents
                  </strong>{' '}
                  designed to save people time and solve practical problems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 — CLOSING QUOTE & FOOTER */}
        <section
          id="quote"
          aria-label="Closing quotation"
          className="border-t border-white/[0.08] bg-[#080808]"
        >
          <div className="mx-auto max-w-[1040px] px-5 py-28 text-center min-[375px]:px-6 md:px-10 md:py-36 lg:px-12 lg:py-44">
            <blockquote className="mx-auto max-w-[26ch] font-display italic font-medium text-[clamp(1.75rem,4.4vw,3.35rem)] leading-[1.24] tracking-[-0.015em] text-[#f5f5f5]">
              &ldquo;Don&apos;t let your age, background or circumstances decide
              how far you can go. Put your head down, do the work, and let your
              success define your journey.&rdquo;
            </blockquote>

            <p className="mt-10 lg:mt-12 font-sans text-[10px] sm:text-[11px] leading-[1.9] tracking-[0.22em] uppercase text-[#888888]">
              <span aria-hidden="true" className="mr-2 text-[#6b6b6b]">
                —
              </span>
              <span className="font-semibold text-[#f3f3f3]">
                IMRAN MOHAMMAD
              </span>
              <span aria-hidden="true" className="mx-2 text-[#5c5c5c]">
                ·
              </span>
              <span>THEIMRANMOHAMMAD</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#080808] px-5 py-8 text-center min-[375px]:px-6 lg:py-9">
        <p className="font-sans text-[9.5px] sm:text-[10.5px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#7a7a7a]">
          © THEIMRANMOHAMMAD — ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}
