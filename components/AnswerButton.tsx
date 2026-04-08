"use client";

type AnswerButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export function AnswerButton({ label, onClick, disabled }: AnswerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-left text-base font-medium text-neutral-900 shadow-sm transition-all duration-200 hover:border-[#1e3a8a]/40 hover:shadow-md active:scale-[0.99] active:bg-neutral-50 disabled:pointer-events-none disabled:opacity-50 sm:py-5 sm:text-lg"
    >
      {label}
    </button>
  );
}
