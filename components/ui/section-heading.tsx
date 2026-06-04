import { ButtonLink } from "@/components/ui/button";

export function SectionHeading({
  eyebrow,
  title,
  description,
  cta
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="mb-2 text-sm font-semibold text-violet">{eyebrow}</p> : null}
        <h2 className="text-2xl font-semibold tracking-normal text-foreground sm:text-3xl">{title}</h2>
        {description ? <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">{description}</p> : null}
      </div>
      {cta ? (
        <ButtonLink href={cta.href} variant="secondary" className="w-fit">
          {cta.label}
        </ButtonLink>
      ) : null}
    </div>
  );
}