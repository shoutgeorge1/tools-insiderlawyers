import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tool Hub | Insider Lawyers",
  description:
    "Free legal tools from Insider Lawyers — starting with a personal injury case value calculator.",
};

export default function Home() {
  return (
    <div className="min-h-full flex-1 bg-white">
      <header className="border-b border-neutral-100">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
          <p className="text-sm font-medium uppercase tracking-wider text-[#1e3a8a]">
            tools.insiderlawyers.com
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Tool Hub
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-600">
            Practical tools to understand your situation—built for clarity and
            speed on any device.
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-6">
        <ul className="space-y-4">
          <li>
            <Link
              href="/case-value-calculator"
              className="group block rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:border-[#1e3a8a]/35 hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-neutral-900 group-hover:text-[#1e3a8a]">
                Case Value Calculator
              </h2>
              <p className="mt-2 text-neutral-600">
                Personal injury — get a directional estimate in under a minute.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#1e3a8a]">
                Open tool →
              </span>
            </Link>
          </li>
        </ul>
      </main>
    </div>
  );
}
