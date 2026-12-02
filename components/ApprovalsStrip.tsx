import { ArrowRight, BadgeCheck } from "lucide-react";
import { servicePageCopy } from "@/data/home/core";
import { localePath, type Locale } from "@/lib/i18n";

// The three authority approvals with their certificate numbers. One block, used on
// every service page and, with a heading and a link to the certificates, as the last
// thing on the home page before the quote form.
export function ApprovalsCard({ locale }: { locale: Locale }) {
  const t = servicePageCopy[locale];
  return (
    <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 via-ink-900/60 to-ink-900/80 p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {t.approvals.map(([title, body]) => (
        <div key={title} className="flex items-start gap-3">
          <BadgeCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden />
          <div>
            <div className="font-display font-semibold text-slate-100">{title}</div>
            <div className="text-sm text-slate-400">{body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Home page section: replaces the old "Excellence" globe artwork, whose text was
    baked into an image. This says only what the certificates say. */
export default function ApprovalsStrip({ locale = "en" }: { locale?: Locale }) {
  const t = servicePageCopy[locale];
  return (
    <section id="approvals" className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-accent/50" />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-accent">{t.approvalsEyebrow}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-slate-100 max-w-2xl">
              {t.approvalsTitle}
            </h2>
          </div>
          <a
            href={localePath(locale, "/#certifications")}
            className="press group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright rounded"
          >
            {t.approvalsLink}
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
        <div className="mt-8">
          <ApprovalsCard locale={locale} />
        </div>
      </div>
    </section>
  );
}
