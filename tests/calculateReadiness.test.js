import assert from "node:assert/strict";
import test from "node:test";

import { roles } from "../src/data/roles.js";
import {
  calculateReadiness,
  createInitialEvidence,
} from "../src/utils/calculateReadiness.js";

const role = roles["Data Analyst"];

test("an empty evidence profile starts at zero", () => {
  const evidence = createInitialEvidence(role);
  const result = calculateReadiness(role, evidence);

  assert.equal(result.score, 0);
  assert.equal(result.evidenced, 0);
  assert.equal(result.band.label, "Foundation stage");
});

test("portfolio evidence earns the full published skill weight", () => {
  const evidence = createInitialEvidence(role);
  evidence.SQL = "evidence";

  const result = calculateReadiness(role, evidence);
  const sql = result.skillResults.find((skill) => skill.skill === "SQL");

  assert.equal(sql.points, 25);
  assert.equal(result.score, 25);
  assert.equal(result.evidenced, 1);
});

test("practised evidence earns seventy percent of a skill weight", () => {
  const evidence = createInitialEvidence(role);
  evidence["Power BI"] = "practised";

  const result = calculateReadiness(role, evidence);
  const powerBi = result.skillResults.find(
    (skill) => skill.skill === "Power BI",
  );

  assert.equal(powerBi.points, 14);
  assert.equal(result.score, 14);
});

test("priorities are ordered by the largest remaining weighted gap", () => {
  const evidence = createInitialEvidence(role);
  evidence.SQL = "evidence";
  evidence.Excel = "learning";

  const result = calculateReadiness(role, evidence);

  assert.deepEqual(
    result.priorities.map((priority) => priority.skill),
    ["Power BI", "Python", "Portfolio Storytelling"],
  );
});

test("complete evidence produces a maximum score", () => {
  const evidence = Object.keys(role.skills).reduce((state, skill) => {
    state[skill] = "evidence";
    return state;
  }, {});

  const result = calculateReadiness(role, evidence);

  assert.equal(result.score, 100);
  assert.equal(result.priorities.length, 0);
  assert.equal(result.band.label, "Ready to present");
});
