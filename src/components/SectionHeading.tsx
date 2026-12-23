// Section heading: first word white, the rest in the moving signature gradient.
export default function SectionHeading({
  id,
  first,
  rest,
  className = "",
}: {
  id: string;
  first: string;
  rest: string;
  className?: string;
}) {
  return (
    <h2 id={id} className={`text-4xl font-bold tracking-tight md:text-5xl ${className}`}>
      {first} <span className="text-grad">{rest}</span>
    </h2>
  );
}
