export default function SectionHeading({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      {eyebrow && <p className="mt-3 text-sm uppercase tracking-wider text-muted">{eyebrow}</p>}
    </div>
  );
}
