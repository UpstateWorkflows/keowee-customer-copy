import { cn } from "@/lib/utils";

// The logo's "——— MARKET & ———" lockup, reused as every section's eyebrow.
export function SectionLabel({
  children,
  align = "center",
  className,
}: {
  children: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <p className={cn("t-eyebrow rule-label", align === "left" ? "left" : "justify-center", className)}>
      <span>{children}</span>
    </p>
  );
}
