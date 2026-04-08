"use client";

import type { ReactNode } from "react";

type QuestionCardProps = {
  title: string;
  children: ReactNode;
  stepLabel?: string;
};

export function QuestionCard({ title, children, stepLabel }: QuestionCardProps) {
  return (
    <div className="flex flex-col gap-8">
      {stepLabel ? (
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          {stepLabel}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-3xl">
        {title}
      </h2>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}
