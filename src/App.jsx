import { useState } from "react";
import "./App.css";
import AssessmentForm from "./components/AssessmentForm";
import Header from "./components/Header";
import ResultsDashboard from "./components/ResultsDashboard";
import { defaultRole, roles } from "./data/roles";
import {
  calculateReadiness,
  createInitialEvidence,
} from "./utils/calculateReadiness";

const STORAGE_KEY = "career-insight-ai-assessment";

const loadSavedAssessment = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.roleName && roles[saved.roleName]) {
      return {
        roleName: saved.roleName,
        evidence: {
          ...createInitialEvidence(roles[saved.roleName]),
          ...saved.evidence,
        },
      };
    }
  } catch {
    // A damaged local value should never block the assessment.
  }

  return {
    roleName: defaultRole,
    evidence: createInitialEvidence(roles[defaultRole]),
  };
};

function App() {
  const [initialAssessment] = useState(loadSavedAssessment);
  const [roleName, setRoleName] = useState(initialAssessment.roleName);
  const [evidence, setEvidence] = useState(initialAssessment.evidence);
  const [result, setResult] = useState(null);

  const selectedRole = roles[roleName];

  const handleRoleChange = (nextRoleName) => {
    setRoleName(nextRoleName);
    setEvidence(createInitialEvidence(roles[nextRoleName]));
    setResult(null);
  };

  const handleEvidenceChange = (skill, level) => {
    setEvidence((current) => ({ ...current, [skill]: level }));
  };

  const handleCalculate = (event) => {
    event.preventDefault();
    const nextResult = calculateReadiness(selectedRole, evidence);
    setResult(nextResult);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ roleName, evidence, savedAt: new Date().toISOString() }),
    );

    window.setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  return (
    <div className="app-shell" id="top">
      <Header />

      <main>
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">CAREER READINESS, MADE EXPLAINABLE</p>
            <h1 id="page-title">
              Turn your learning into <span>credible evidence.</span>
            </h1>
            <p className="hero-lead">
              Choose a role, rate the evidence behind each skill and get a
              transparent readiness score with three focused next steps.
            </p>
            <div className="hero-proof" aria-label="Product principles">
              <span>Weighted scoring</span>
              <span>Evidence levels</span>
              <span>Actionable priorities</span>
            </div>
          </div>

          <aside className="hero-card" aria-label="How the score works">
            <p className="hero-card-label">THE DIFFERENCE</p>
            <p className="hero-card-quote">
              “I know Python” is a claim. A notebook that answers a business
              question is evidence.
            </p>
            <div className="hero-card-rule" />
            <p>
              Career Insight AI rewards proof, shows its calculation and never
              hides decisions behind a black box.
            </p>
          </aside>
        </section>

        <section className="workspace" aria-labelledby="assessment-title">
          <div className="section-intro">
            <p className="section-kicker">01 / ASSESS</p>
            <h2 id="assessment-title">Build your evidence profile</h2>
            <p>
              Be honest about your current level. “Portfolio evidence” means
              another person can review what you built or delivered.
            </p>
          </div>

          <AssessmentForm
            roleName={roleName}
            roles={roles}
            evidence={evidence}
            onRoleChange={handleRoleChange}
            onEvidenceChange={handleEvidenceChange}
            onSubmit={handleCalculate}
          />
        </section>

        {result && (
          <ResultsDashboard
            role={selectedRole}
            result={result}
            onPrint={() => window.print()}
          />
        )}

        <section className="method" aria-labelledby="method-title">
          <div>
            <p className="section-kicker">METHOD</p>
            <h2 id="method-title">A score you can challenge</h2>
          </div>
          <p>
            Each role skill has a published weight. Your evidence level earns
            0%, 35%, 70% or 100% of that weight. Priorities are the three skills
            with the largest remaining weighted gap. This is guidance, not a
            hiring prediction.
          </p>
        </section>
      </main>

      <footer>
        <p>Career Insight AI</p>
        <p>Designed for graduates who want clear, evidence-based next steps.</p>
      </footer>
    </div>
  );
}

export default App;
