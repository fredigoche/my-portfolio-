import type { ReactNode } from "react";

type SectionHeadingProps = {
  label: string;
  children: ReactNode;
};

export function SectionHeading({ label, children }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span aria-hidden="true" />
        {label}
      </p>
      <h2>{children}</h2>
    </div>
  );
}
