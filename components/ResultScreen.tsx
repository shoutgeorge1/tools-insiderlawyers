"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/tracking";
import type { ResultTier } from "@/lib/scoring";

type ResultScreenProps = {
  headline: string;
  message: string;
  score: number;
  tier: ResultTier;
  callHref: string;
};

function TierLine({ tier }: { tier: ResultTier }) {
  const copy =
    tier === "high"
      ? "You may be entitled to significantly more than what insurance companies typically offer."
      : tier === "mid"
        ? "You may qualify for compensation depending on your situation."
        : "You may still have options worth reviewing.";

  return (
    <p className="mx-auto max-w-md text-center text-base font-medium leading-snug text-neutral-800">
      {copy}
    </p>
  );
}

export function ResultScreen({
  headline,
  message,
  score,
  tier,
  callHref,
}: ResultScreenProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleCallClick = () => {
    trackEvent("call_click", { score });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackEvent("form_submit", { score });
    setName("");
    setPhone("");
    setFormOpen(false);
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Estimated case value
        </p>
        <h2 className="text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
          {headline}
        </h2>
        <p className="text-lg font-semibold text-neutral-700 sm:text-xl">
          {message}
        </p>
      </div>

      <TierLine tier={tier} />

      <div className="flex flex-col gap-3">
        <a
          href={callHref}
          onClick={handleCallClick}
          className="inline-flex min-h-[3.75rem] w-full items-center justify-center rounded-2xl bg-[#1e3a8a] px-6 py-5 text-center text-lg font-bold text-white shadow-lg transition-colors hover:bg-[#172554] active:scale-[0.99]"
        >
          📞 Get Your Case Reviewed Now (Free)
        </a>
        <button
          type="button"
          onClick={() => setFormOpen((o) => !o)}
          className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-2xl border-2 border-[#1e3a8a] bg-white px-6 py-4 text-base font-bold text-[#1e3a8a] shadow-sm transition-colors hover:bg-neutral-50 active:scale-[0.99]"
        >
          📋 Get Free Case Review
        </button>
        <p className="pt-1 text-center text-xs text-neutral-500 sm:text-sm">
          Free • Takes less than 2 minutes • No obligation
        </p>
      </div>

      {formOpen ? (
        <form
          onSubmit={handleFormSubmit}
          className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm"
        >
          <p className="text-sm font-medium text-neutral-700">
            We&apos;ll reach out shortly. No obligation.
          </p>
          <div className="space-y-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-neutral-500">
                Name
              </span>
              <input
                required
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 shadow-sm outline-none transition focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/20"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-neutral-500">
                Phone
              </span>
              <input
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 shadow-sm outline-none transition focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/20"
              />
            </label>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#1e3a8a] py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[#172554] active:scale-[0.99]"
          >
            Submit
          </button>
        </form>
      ) : null}
    </div>
  );
}
