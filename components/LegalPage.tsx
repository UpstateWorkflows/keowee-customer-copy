import { SectionLabel } from "@/components/SectionLabel";

// Shared shell for /privacy: cream page, readable measure, plain headings.
export function LegalPage({ label, title, updated, children }: { label: string; title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="on-cream min-h-screen pt-[72px]">
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-16 md:pt-24">
        <SectionLabel align="left">{label}</SectionLabel>
        <h1 className="t-display mt-6">{title}</h1>
        <p className="t-meta muted mt-4">Last updated {updated}</p>
        <div className="legal mt-12">{children}</div>
      </div>
    </section>
  );
}
