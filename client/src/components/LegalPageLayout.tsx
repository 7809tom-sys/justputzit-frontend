import type { ReactNode } from "react";

export type LegalTocItem = { id: string; label: string };

interface LegalPageLayoutProps {
  title: string;
  effectiveDate: string;
  intro: ReactNode;
  toc: LegalTocItem[];
  children: ReactNode;
}

/**
 * Shared chrome for customer-facing legal pages: page heading, jump links, and roomy reading cards.
 * Visible legal copy intentionally contains no draft/template review banners.
 */
export function LegalPageLayout({ title, effectiveDate, intro, toc, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl px-4 py-10 sm:py-14">
        <header className="mb-8 max-w-3xl">
          <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-orange-800">
            Legal
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm font-medium text-muted-foreground">Effective date: {effectiveDate}</p>
          <div className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <nav
              aria-label="On this page"
              className="max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-border bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
              <ul className="mt-2 space-y-1">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-lg px-2 py-1.5 text-sm text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-border pt-3">
                <p className="text-xs text-muted-foreground">Questions about this page?</p>
                <a
                  href="mailto:support@justputzit.com"
                  className="mt-1 inline-block text-sm font-medium text-primary underline underline-offset-2"
                >
                  support@justputzit.com
                </a>
              </div>
            </nav>
          </aside>

          <main className="min-w-0 space-y-5">
            <details className="rounded-2xl border border-border bg-white p-4 shadow-sm lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold text-foreground">On this page</summary>
              <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-lg px-2 py-1.5 text-sm text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

/** Consistent reading card used by each legal section. */
export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
      <h2 className="mb-3 font-display text-2xl font-bold text-foreground">{title}</h2>
      <div className="space-y-3 text-[15px] leading-7 text-foreground/85">{children}</div>
    </section>
  );
}

export const legalList = "list-disc space-y-2 pl-5 marker:text-primary";
