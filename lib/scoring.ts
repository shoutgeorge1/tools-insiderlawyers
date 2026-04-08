export type AccidentType = "car" | "truck" | "motorcycle" | "slip" | "other";

export type InjurySeverity = "minor" | "moderate" | "severe";

export type Treatment = "none" | "ongoing" | "completed";

export type MissedWork = "no" | "lt1week" | "1plus";

export type Fault = "other" | "not_sure" | "me";

export type Lawyer = "no" | "not_satisfied" | "yes";

export type CaseValueAnswers = {
  accident_type?: AccidentType;
  injury_severity?: InjurySeverity;
  treatment?: Treatment;
  missed_work?: MissedWork;
  fault?: Fault;
  lawyer?: Lawyer;
};

export function calculateScore(answers: CaseValueAnswers): number {
  let score = 0;

  switch (answers.injury_severity) {
    case "minor":
      score += 5;
      break;
    case "moderate":
      score += 20;
      break;
    case "severe":
      score += 40;
      break;
    default:
      break;
  }

  switch (answers.treatment) {
    case "ongoing":
      score += 20;
      break;
    case "completed":
      score += 10;
      break;
    default:
      break;
  }

  switch (answers.missed_work) {
    case "lt1week":
      score += 10;
      break;
    case "1plus":
      score += 20;
      break;
    default:
      break;
  }

  switch (answers.fault) {
    case "other":
      score += 25;
      break;
    case "not_sure":
      score += 10;
      break;
    default:
      break;
  }

  switch (answers.lawyer) {
    case "no":
      score += 20;
      break;
    case "not_satisfied":
      score += 25;
      break;
    default:
      break;
  }

  return Math.min(score, 100);
}

export type ResultTier = "high" | "mid" | "low";

export function getScoreTier(score: number): ResultTier {
  if (score >= 70) return "high";
  if (score >= 40) return "mid";
  return "low";
}

export function getResultCopy(score: number): {
  tier: ResultTier;
  headline: string;
  message: string;
} {
  const tier = getScoreTier(score);

  if (score >= 70) {
    return {
      tier,
      headline: "$25,000 – $100,000+ potential value",
      message: "You may have a strong case",
    };
  }
  if (score >= 40) {
    return {
      tier,
      headline: "$10,000 – $50,000 estimated range",
      message: "You may qualify for compensation",
    };
  }
  return {
    tier,
    headline: "Your case may be more limited",
    message: "Still worth reviewing your options",
  };
}
