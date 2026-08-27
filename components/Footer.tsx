"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  CONTACT_EMAIL,
  GITHUB_HREF,
  LINKEDIN_HREF,
  RESUME_PDF_HREF,
} from "@/lib/site";

// decorative WebGL "period" at end of wordmark; ssr:false keeps three out of footer chunk.
const ContactBlobView = dynamic(
  () =>
    import("@/components/scenes/ContactBlobView").then((m) => ({
      default: m.ContactBlobView,
    })),
  { ssr: false },
);

// magazine-back-cover footer: oversize wordmark + three-col meta block.

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative px-4 pb-10 sm:px-6">
      <div className="mx-auto max-w-[1400px]">
        <h2
          className="display mt-4 select-none text-[clamp(3.5rem,18vw,18rem)] leading-[0.85] tracking-[-0.045em] text-[var(--color-text)] sm:mt-6"
          aria-label="naveen lakkaram."
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontVariationSettings: '"opsz" 144, "SOFT" 50',
            }}
          >
            naveen
          </span>{" "}
          {/* the blob lives INSIDE the "lakkaram" span as an absolutely-
              positioned sibling so it contributes zero width to line layout.
              anchoring it at left: 100% plants it just past the final glyph
              without consuming inline layout budget. */}
          <span
            className="relative inline-block"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            lakkaram
            <span
              className="absolute"
              style={{
                left: "100%",
                bottom: "0.05em",
                width: "max(1.5rem, 0.25em)",
                height: "max(1.5rem, 0.25em)",
              }}
              aria-hidden
            >
              <ContactBlobView className="absolute inset-0" />
            </span>
          </span>
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-12">
          <div
            className="space-y-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-faint)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <p className="text-[var(--color-text-muted)]">colophon</p>
            <p>inter · fraunces · jetbrains mono</p>
            <p>next.js · react three fiber</p>
            <p>
              design based on an{" "}
              <a
                href="https://github.com/ryanpolasky"
                target="_blank"
                rel="noreferrer noopener"
                className="underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:text-[var(--color-text)]"
                data-hoverable
              >
                open-source site
              </a>{" "}
              by ryan polasky (mit)
            </p>
          </div>

          <div
            className="space-y-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-faint)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <p className="text-[var(--color-text-muted)]">elsewhere</p>
            <a
              href={LINKEDIN_HREF}
              target="_blank"
              rel="noreferrer noopener"
              className="block transition-colors hover:text-[var(--color-text)]"
              data-hoverable
            >
              linkedin →
            </a>
            <a
              href={GITHUB_HREF}
              target="_blank"
              rel="noreferrer noopener"
              className="block transition-colors hover:text-[var(--color-text)]"
              data-hoverable
            >
              github →
            </a>
          </div>

          <div
            className="flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-faint)] sm:items-end sm:text-right"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <p className="text-[var(--color-text-muted)]">say hi</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors hover:text-[var(--color-text)]"
              data-hoverable
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={RESUME_PDF_HREF}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-[var(--color-text)]"
              data-hoverable
            >
              resume.pdf →
            </a>
            <p className="mt-4 text-[var(--color-text-faint)]">
              © {year ?? new Date().getFullYear()} st. louis, missouri
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
