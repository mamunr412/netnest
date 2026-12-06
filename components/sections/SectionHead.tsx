import Eyebrow from "@/components/sections/Eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
  /** When provided, renders the head and this action side by side (left aligned). */
  action?: React.ReactNode;
  tone?: "brand" | "navy";
};

export default function SectionHead({ eyebrow, title, titleId, description, action, tone = "brand" }: Props) {
  const head = (
    <div className={action ? "max-w-2xl" : "mx-auto mb-16 max-w-3xl text-center"}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={titleId} className="mb-4 mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-base text-ink-soft sm:text-lg">{description}</p>}
    </div>
  );
  return action ? (
    <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      {head}
      {action}
    </div>
  ) : (
    head
  );
}
