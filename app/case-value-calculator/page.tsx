import type { Metadata } from "next";
import Link from "next/link";
import { CaseValueCalculator } from "@/components/CaseValueCalculator";

export const metadata: Metadata = {
  title: "Case Value Calculator | Insider Lawyers",
  description:
    "Estimate your personal injury case value in minutes. Free, private, and mobile-friendly.",
};

export default function Page() {
  return (
    <div>
      <div className="min-h-full flex-1 bg-white">
        <nav className="border-b border-neutral-100 bg-white/90 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            <Link
              href="/"
              className="text-sm font-semibold text-[#1e3a8a] transition hover:text-[#172554]"
            >
              Insider Lawyers Tools
            </Link>
          </div>
        </nav>
        <main>
          <CaseValueCalculator />
        </main>
      </div>
    </div>
  );
}
