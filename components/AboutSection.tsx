"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useSectionTravel } from "@/lib/scroll";
import { SceneErrorBoundary } from "@/components/SceneErrorBoundary";

// dynamic-import keeps three.js + drei out of the initial chunk; the
// decorative ribbon streams in after hydration.
const RibbonView3D = dynamic(
  () =>
    import("@/components/scenes/RibbonView3D").then((m) => ({
      default: m.RibbonView3D,
    })),
  { ssr: false },
);

// css-only ribbon for touch devices. svg path with an accent gradient stroke
// that draws in as the section scrolls (stroke-dashoffset on pathLength=100)
// and drifts + scales for parallax. mirrors the 3D ribbon's grow-from-top
// behavior without the webgl cost. crucially: an internal raf loop reads a
// live progress ref and writes the path's style attrs directly, bypassing
// react reconciliation per frame so updates track scroll 1:1 without the lag
// a css transition would introduce.
function RibbonFallback({
  className,
  progress,
}: {
  className?: string;
  progress: number;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef(progress);
  // keep the ref synced every render; raf reads from it without rerendering.
  progressRef.current = progress;

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = Math.max(0, Math.min(1, progressRef.current));
      const path = pathRef.current;
      if (path) {
        const drawn = 12 + p * 88; // 12 -> 100 over scroll
        const offset = 100 - drawn;
        const driftY = -p * 14; // % shift up as you scroll past
        const scale = 0.95 + p * 0.1; // slight grow-into-view
        path.style.strokeDashoffset = `${offset}`;
        path.style.transform = `translate3d(0, ${driftY}%, 0) scale(${scale})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ssr / first paint values (matches what raf will write on its first tick).
  const initialP = Math.max(0, Math.min(1, progress));
  const initialOffset = 100 - (12 + initialP * 88);

  return (
    <div
      className={className}
      style={{
        background:
          "radial-gradient(60% 80% at 80% 10%, color-mix(in oklab, var(--color-accent) 22%, transparent), transparent 65%), radial-gradient(50% 70% at 15% 90%, color-mix(in oklab, var(--color-accent-warm) 18%, transparent), transparent 60%)",
      }}
    >
      <svg
        viewBox="0 0 100 200"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        // svg roots clip at viewBox by default; allow the path to render
        // past the left edge so it can fully start off-screen.
        style={{ overflow: "visible" }}
        aria-hidden
      >
        <defs>
          <linearGradient id="ribbon-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-accent-soft)" />
            <stop offset="55%" stopColor="var(--color-accent)" />
            <stop offset="100%" stopColor="var(--color-accent-warm)" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          // start at x=-45 (45% of viewport width off the left edge) so the
          // first ~20% of the stroke draws entirely off-screen; the visible
          // entry into the viewport happens as scroll progress passes that
          // threshold, giving the ribbon a strong "sweeping in" reveal.
          d="M -45 12 C -10 22, 25 2, 55 32 S 100 80, 70 110 S 30 165, 110 195"
          stroke="url(#ribbon-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={initialOffset}
          style={{
            filter:
              "drop-shadow(0 0 18px color-mix(in oklab, var(--color-accent) 35%, transparent))",
            transformOrigin: "50% 50%",
            willChange: "stroke-dashoffset, transform",
          }}
        />
      </svg>
    </div>
  );
}

// about + experience share a sticky 3D ribbon backdrop. progress is fed
// externally because the sticky container's own bounding rect is fixed at
// viewport top during pin, stalling internal measurement.

interface Role {
  company: string;
  title: string;
  type: string;
  location: string;
  when: string;
  body: string;
  // not every role has a headline number worth leading with - omit rather
  // than invent one (see lib/projects.ts's headlineMetric for the same rule).
  metric?: { value: string; label: string };
}

const ROLES: Role[] = [
  {
    company: "CloudSky Software",
    title: "Full Stack Engineer",
    type: "contract",
    location: "united states",
    when: "jan 2025 → present",
    body: "own and maintain 5 of 1,000+ java microservices on the network dev team - including a wiring validator, an orchestrator, and core middleware - syncing weekly with a downstream application team on contract changes and releases. debug production issues by tracing failures through logs and cloudwatch/grafana dashboards, and automate deployment and infrastructure with terraform, docker, kubernetes (eks), and jenkins. optimize postgres/redis-backed queries to cut average api latency by ~25%, and lean on github copilot and llm apis (openai, claude, azure openai) to speed up debugging, review, and docs.",
    metric: { value: "60%", label: "faster deployments" },
  },
  {
    company: "Techsara Solutions",
    title: "Full Stack Engineer",
    type: "full-time",
    location: "united states",
    when: "may 2024 → jan 2025",
    body: "built and maintained features for a network-device validation application on the networking team, running automated checks against device configurations to catch issues before they reached production networks. debugged and fixed defects reported by network engineers, tracing issues from the ui/api layer down through device-check logic to root cause, and wrote tests covering new checks and bug fixes.",
  },
  {
    company: "Capgemini",
    title: "Full Stack Developer",
    type: "client: discover financial services",
    location: "hyderabad",
    when: "jan 2020 → oct 2022",
    body: "built java backend rest apis for orion, a fraud-investigation platform with an angular frontend used by call center agents to resolve cases in real time, as part of a 20+ microservice architecture. debugged issues surfaced during the migration of legacy core java systems to microservices, wrote junit tests to ~85% coverage, and ran ci/cd through jenkins/docker/kubernetes onto pivotal cloud foundry for a platform handling 500,000+ requests daily. automated infrastructure with terraform/cloudformation to hold 99.9% availability and cut provisioning time 70%, and cut recurring incidents 30% through log analysis and root cause investigation.",
    metric: { value: "500K+", label: "daily api requests" },
  },
];

// skill categories, mirrors the resume's skill matrix.
const SKILL_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "languages",
    items: [
      "Java",
      "TypeScript",
      "JavaScript",
      "Angular",
      "React",
      "Node.js",
      "HTML/CSS",
    ],
  },
  {
    label: "backend / apis",
    items: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Microservices",
      "Hibernate",
      "JPA",
    ],
  },
  {
    label: "cloud / devops",
    items: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    label: "data / testing",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Oracle",
      "SQL Server",
      "JUnit",
      "Mockito",
      "Selenium",
    ],
  },
  {
    label: "ai / observability",
    items: [
      "GitHub Copilot",
      "LLM APIs",
      "Prometheus",
      "Grafana",
      "ELK Stack",
    ],
  },
];

export function AboutSection() {
  const { ref, progress } = useSectionTravel<HTMLElement>();
  // touch devices get the static svg ribbon instead of the r3f one; both
  // share the same sticky backdrop slot so layout doesn't shift.
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    setCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className="relative px-4 sm:px-6"
      aria-label="about"
    >
      {/* sticky ribbon backdrop. negative mb cancels the sticky's height
          so siblings stack on top. overflow-hidden is on the sticky child
          (not the section), or sticky degrades to relative per css spec. */}
      <div className="pointer-events-none sticky top-0 -mx-4 -mb-[100svh] h-[100svh] overflow-hidden sm:-mx-6">
        <div className="absolute inset-0 -my-16 sm:-my-32">
          {coarse ? (
            <RibbonFallback
              progress={progress}
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <SceneErrorBoundary
              fallback={
                <RibbonFallback
                  progress={progress}
                  className="absolute inset-0 h-full w-full"
                />
              }
            >
              <RibbonView3D
                progress={progress}
                className="absolute inset-0 h-full w-full"
              />
            </SceneErrorBoundary>
          )}
        </div>
      </div>

      {/* ───── primary about block ───── */}
      <div className="relative z-10 mx-auto max-w-7xl pt-28 sm:pt-40 md:pt-48">
        {/* frosted-glass panel keeps the index + headline + body legible on top
            of the colorful ribbon backdrop (esp. on mobile where the ribbon is
            denser per-px). matches the experience card treatment below for
            consistency. */}
        <div
          data-nav-anchor="about"
          className="relative isolate overflow-hidden rounded-[1.75rem] border border-[rgba(14,13,11,0.08)] bg-[rgba(248,247,243,0.62)] px-5 py-8 shadow-[0_18px_60px_-30px_rgba(14,13,11,0.28),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-[14px] backdrop-saturate-[1.15] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(255,255,255,0.05)_55%,rgba(255,255,255,0.22))] sm:px-8 sm:py-10 md:px-10 md:py-12">
          <p
            className="section-index"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            01 - about
          </p>

          <h2 className="display mt-6 w-full text-[clamp(3rem,11.5vw,16rem)] leading-[0.85] tracking-tight text-[var(--color-text)]">
            systems that
            <br />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1',
              }}
              className="text-[var(--color-accent)] pr-[0.1em]"
            >
              hold
            </span>{" "}
            up,
            <br />
            under load.
          </h2>

          <div className="mt-12 grid max-w-5xl gap-10 sm:mt-20 sm:grid-cols-2">
            <p className="text-xl leading-relaxed text-[var(--color-text-muted)] sm:text-2xl">
              i&apos;m a software engineer with 5+ years building backend apis
              and microservices for high-volume financial and
              fraud-management platforms, plus cloud infrastructure
              automation on aws and azure. i hold a master&apos;s in computer
              science from the university of central missouri.
            </p>
            <p className="text-xl leading-relaxed text-[var(--color-text-muted)] sm:text-2xl">
              i care about apis that stay fast under real load and
              infrastructure that doesn&apos;t page anyone at 3am.
              increasingly i lean on ai-assisted development - copilot, llm
              apis - to move faster without cutting corners. aws certified
              developer, oracle cloud gen-ai certified professional, and a jee
              full stack java certification round out the toolkit.
            </p>
          </div>
        </div>

        {/* skill matrix - grouped chips by category. */}
        <div className="mt-10 grid max-w-5xl gap-x-10 gap-y-7 sm:mt-14 sm:grid-cols-2 md:gap-x-14">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <p
                className="section-index"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {group.label}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* experience timeline - shares the sticky ribbon backdrop. */}
      <div
        id="experience"
        className="relative z-10 mx-auto max-w-7xl pt-32 pb-28 sm:pt-48 sm:pb-40"
      >
        <p className="section-index" style={{ fontFamily: "var(--font-mono)" }}>
          02 - experience
        </p>

        <h3 className="display mt-6 max-w-[14ch] text-[clamp(2.4rem,7vw,6rem)] leading-[0.9] tracking-tight text-[var(--color-text)]">
          places i&apos;ve{" "}
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1',
            }}
            className="text-[var(--color-accent)] pr-[0.1em]"
          >
            been
          </span>
          .
        </h3>

        <div className="mt-16 sm:mt-24">
          {ROLES.map((role, i) => (
            <article
              key={`${role.company}-${role.title}`}
              className={`relative isolate grid items-start gap-8 overflow-hidden rounded-[1.75rem] border border-[rgba(14,13,11,0.08)] bg-[rgba(248,247,243,0.62)] px-5 py-8 shadow-[0_18px_60px_-30px_rgba(14,13,11,0.28),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-[14px] backdrop-saturate-[1.15] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(255,255,255,0.05)_55%,rgba(255,255,255,0.22))] sm:gap-12 sm:px-8 sm:py-10 md:px-10 md:py-12 [&+article]:mt-4 sm:[&+article]:mt-5 ${role.metric ? "sm:grid-cols-[1fr_220px]" : "sm:grid-cols-1"}`}
            >
              <div>
                <p
                  className="text-[12.5px] uppercase tracking-[0.28em] text-[var(--color-text-faint)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  0{i + 1}.
                </p>
                <h4 className="display mt-3 text-[clamp(1.8rem,4vw,3.4rem)] leading-[0.95] tracking-tight text-[var(--color-text)]">
                  {role.company}{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1',
                    }}
                    className="text-[var(--color-accent)]"
                  >
                    {role.title.toLowerCase()}
                  </span>
                </h4>
                <p
                  className="mt-3 text-[13px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {role.type} · {role.location} · {role.when}
                </p>
                <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-[var(--color-text-muted)] sm:text-xl">
                  {role.body}
                </p>
              </div>
              {role.metric && (
                <div className="sm:text-right">
                  <p className="display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-none tracking-tight text-[var(--color-accent)]">
                    {role.metric.value}
                  </p>
                  <p
                    className="mt-2 text-[12.5px] uppercase tracking-[0.22em] text-[var(--color-text-faint)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {role.metric.label}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
