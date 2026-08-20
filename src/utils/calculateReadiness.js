import { evidenceLevels } from "../data/roles.js";

const bandForScore = (score) => {
  if (score >= 80) {
    return {
      label: "Ready to present",
      message: "Your evidence is strong. Focus on tailoring and interview storytelling.",
    };
  }

  if (score >= 60) {
    return {
      label: "Nearly ready",
      message: "You have a credible base. Strengthen the highest-impact gaps next.",
    };
  }

  if (score >= 35) {
    return {
      label: "Building evidence",
      message: "Your direction is clear. Turn learning into visible project proof.",
    };
  }

  return {
    label: "Foundation stage",
    message: "Start with two high-impact skills and one small evidence project.",
  };
};

export const createInitialEvidence = (role) =>
  Object.keys(role.skills).reduce((state, skill) => {
    state[skill] = "none";
    return state;
  }, {});

export const calculateReadiness = (role, evidence = {}) => {
  const skillResults = Object.entries(role.skills).map(([skill, details]) => {
    const levelKey = evidence[skill] ?? "none";
    const level = evidenceLevels[levelKey] ?? evidenceLevels.none;
    const points = Math.round(details.weight * level.factor * 10) / 10;

    return {
      skill,
      ...details,
      levelKey,
      levelLabel: level.label,
      points,
      gap: Math.round((details.weight - points) * 10) / 10,
    };
  });

  const score = Math.round(
    skillResults.reduce((total, result) => total + result.points, 0),
  );
  const evidenced = skillResults.filter(
    (result) => result.levelKey === "evidence",
  ).length;
  const priorities = [...skillResults]
    .filter((result) => result.gap > 0)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 3);

  return {
    score,
    evidenced,
    skillCount: skillResults.length,
    band: bandForScore(score),
    skillResults,
    priorities,
  };
};
