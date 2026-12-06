export default function Eyebrow({
  children,
  tone = "brand",
}: {
  children: React.ReactNode;
  tone?: "brand" | "navy";
}) {
  return (
    <span
      className={`text-xs font-semibold uppercase tracking-widest ${tone === "brand" ? "text-brand-600" : "text-navy-900"}`}
    >
      {children}
    </span>
  );
}
