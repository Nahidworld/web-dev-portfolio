import type { ReactNode } from 'react';

type SectionHeadingProps = {
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
};

export function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-heading__meta">
        <span>{number}</span>
        <span>{label}</span>
      </p>
      <div className="section-heading__content">
        <h2 className="section-heading__title">{title}</h2>
        {description ? (
          <p className="section-heading__description">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
