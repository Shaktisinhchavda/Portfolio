import { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <div className="text-center mb-16">
      <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--color-text-main)] mb-4">
        {title}
      </h2>
      <div className="h-[3px] w-20 bg-gradient-to-r from-[var(--color-accent-lavender)] to-[var(--color-accent-plum)] mx-auto rounded-full mb-4" />
      {subtitle && (
        <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
}
