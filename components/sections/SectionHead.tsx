import Eyebrow from "@/components/sections/Eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
  /** When provided, renders the head and this action side by side. */
  action?: React.ReactNode;
};

export default function SectionHead({ eyebrow, title, titleId, description, action }: Props) {
  const head = (
    <div className="section-head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={titleId}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
  return action ? (
    <div className="section-head-row">
      {head}
      {action}
    </div>
  ) : (
    head
  );
}
