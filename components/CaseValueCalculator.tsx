"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnswerButton } from "@/components/AnswerButton";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { ResultScreen } from "@/components/ResultScreen";
import {
  calculateScore,
  getResultCopy,
  type CaseValueAnswers,
} from "@/lib/scoring";
import { trackEvent } from "@/lib/tracking";

const STORAGE_KEY = "il-case-value-calculator-v1";

type StoredState = {
  step: number;
  answers: CaseValueAnswers;
  finished: boolean;
  calculating: boolean;
  score?: number;
};

function isCompleteAnswers(a: CaseValueAnswers): boolean {
  return (
    !!a.accident_type &&
    !!a.injury_severity &&
    !!a.treatment &&
    !!a.missed_work &&
    !!a.fault &&
    !!a.lawyer
  );
}

const TOTAL_STEPS = 6;

const CALL_HREF =
  typeof process.env.NEXT_PUBLIC_PHONE === "string" &&
  process.env.NEXT_PUBLIC_PHONE.length > 0
    ? `tel:${process.env.NEXT_PUBLIC_PHONE.replace(/[^\d+]/g, "")}`
    : "tel:+18005550199";

type StepDef<K extends keyof CaseValueAnswers> = {
  id: K;
  title: string;
  options: { value: NonNullable<CaseValueAnswers[K]>; label: string }[];
};

const STEP_DEFS: StepDef<keyof CaseValueAnswers>[] = [
  {
    id: "accident_type",
    title: "What type of accident was it?",
    options: [
      { value: "car", label: "Car accident" },
      { value: "truck", label: "Truck accident" },
      { value: "motorcycle", label: "Motorcycle" },
      { value: "slip", label: "Slip and fall" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "injury_severity",
    title: "How severe are your injuries?",
    options: [
      { value: "minor", label: "Minor" },
      { value: "moderate", label: "Moderate" },
      { value: "severe", label: "Severe" },
    ],
  },
  {
    id: "treatment",
    title: "What’s your medical treatment status?",
    options: [
      { value: "none", label: "None yet" },
      { value: "ongoing", label: "Ongoing treatment" },
      { value: "completed", label: "Completed" },
    ],
  },
  {
    id: "missed_work",
    title: "Have you missed work?",
    options: [
      { value: "no", label: "No" },
      { value: "lt1week", label: "Less than 1 week" },
      { value: "1plus", label: "1 week or more" },
    ],
  },
  {
    id: "fault",
    title: "Who was at fault?",
    options: [
      { value: "other", label: "The other party" },
      { value: "not_sure", label: "Not sure" },
      { value: "me", label: "I was at fault" },
    ],
  },
  {
    id: "lawyer",
    title: "Do you currently have a lawyer?",
    options: [
      { value: "no", label: "No" },
      { value: "not_satisfied", label: "Not satisfied with mine" },
      { value: "yes", label: "Yes" },
    ],
  },
];

function loadStored(): StoredState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredState;
    if (
      typeof parsed.step !== "number" ||
      typeof parsed.finished !== "boolean" ||
      typeof parsed.answers !== "object" ||
      parsed.answers === null
    ) {
      return null;
    }
    return {
      ...parsed,
      calculating: parsed.calculating === true,
    };
  } catch {
    return null;
  }
}

export function CaseValueCalculator() {
  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CaseValueAnswers>({});
  const [finished, setFinished] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const pendingResultScoreRef = useRef<number | null>(null);
  const answersRef = useRef(answers);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    void Promise.resolve().then(() => {
      const stored = loadStored();
      if (stored) {
        setStep(stored.step);
        setAnswers(stored.answers);
        setFinished(stored.finished);
        const resumeCalculating =
          stored.calculating === true && !stored.finished;
        setCalculating(resumeCalculating);
        if (resumeCalculating) {
          pendingResultScoreRef.current =
            typeof stored.score === "number"
              ? stored.score
              : calculateScore(stored.answers);
        }
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const derivedScore = isCompleteAnswers(answers)
      ? calculateScore(answers)
      : undefined;
    const payload: StoredState = {
      step,
      answers,
      finished,
      calculating,
      ...(derivedScore !== undefined ? { score: derivedScore } : {}),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [hydrated, step, answers, finished, calculating]);

  const score = useMemo(() => calculateScore(answers), [answers]);
  const resultCopy = useMemo(() => getResultCopy(score), [score]);

  useEffect(() => {
    if (!hydrated || !calculating) return;
    let finalScore = pendingResultScoreRef.current;
    if (finalScore == null) {
      finalScore = calculateScore(answersRef.current);
      pendingResultScoreRef.current = finalScore;
    }
    const delayMs = 800 + Math.floor(Math.random() * 401);
    const id = window.setTimeout(() => {
      trackEvent("calculator_complete", { score: finalScore });
      setFinished(true);
      setCalculating(false);
      pendingResultScoreRef.current = null;
    }, delayMs);
    return () => clearTimeout(id);
  }, [calculating, hydrated]);

  const progressPercent =
    finished || calculating
      ? 100
      : Math.round(((step + 1) / TOTAL_STEPS) * 100);

  const currentDef = STEP_DEFS[step];

  const advance = useCallback(
    <K extends keyof CaseValueAnswers>(
      field: K,
      value: NonNullable<CaseValueAnswers[K]>
    ) => {
      const nextAnswers: CaseValueAnswers = { ...answers, [field]: value };

      setAnswers(nextAnswers);

      if (step >= TOTAL_STEPS - 1) {
        pendingResultScoreRef.current = calculateScore(nextAnswers);
        setCalculating(true);
        return;
      }

      setStep((s) => s + 1);
    },
    [step, answers]
  );

  const restart = () => {
    setStep(0);
    setAnswers({});
    setFinished(false);
    setCalculating(false);
    pendingResultScoreRef.current = null;
    localStorage.removeItem(STORAGE_KEY);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-16">
        <div className="h-2 animate-pulse rounded-full bg-neutral-200" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg px-4 pb-16 pt-8 sm:pt-12">
      <header className="mb-10 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-neutral-600">
            Case value estimate
          </p>
          {finished || calculating ? (
            <button
              type="button"
              onClick={restart}
              className="text-sm font-medium text-[#1e3a8a] underline-offset-4 hover:underline"
            >
              Start over
            </button>
          ) : null}
        </div>
        <ProgressBar percent={progressPercent} />
      </header>

      <div
        key={finished ? "result" : calculating ? "calculating" : step}
        className="animate-step"
      >
        {calculating && !finished ? (
          <div className="flex flex-col items-center gap-6 py-14 text-center sm:py-20">
            <div
              className="h-10 w-10 rounded-full border-2 border-[#1e3a8a] border-t-transparent animate-spin"
              aria-hidden
            />
            <p className="text-base text-neutral-600 sm:text-lg">
              Calculating your estimated case value...
            </p>
          </div>
        ) : finished ? (
          <ResultScreen
            headline={resultCopy.headline}
            message={resultCopy.message}
            score={score}
            tier={resultCopy.tier}
            callHref={CALL_HREF}
          />
        ) : currentDef ? (
          <QuestionCard
            title={currentDef.title}
            stepLabel={`Step ${step + 1} of ${TOTAL_STEPS}`}
          >
            {currentDef.options.map((opt) => (
              <AnswerButton
                key={String(opt.value)}
                label={opt.label}
                onClick={() => advance(currentDef.id, opt.value)}
              />
            ))}
          </QuestionCard>
        ) : null}
      </div>
    </div>
  );
}
