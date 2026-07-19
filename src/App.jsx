import { useState } from "react";
import { roles } from "../roles";
import Header from "./components/Header";
function App() {
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("");
  const [score, setScore] = useState(0);
  const [missingSkills, setMissingSkills] = useState([]);
const [learningPlan, setLearningPlan] = useState([]);

  const selectedRole = roles[role];
  const calculateScore = () => {
  if (!selectedRole) return;

  const userSkills = skills
    .split(",")
    .map((skill) => skill.trim().toLowerCase());
  let totalScore = 0;
  const missing = [];

  Object.entries(selectedRole.skills).forEach(
    ([skill, weight]) => {
     if (
  userSkills.includes(
    skill.toLowerCase()
  )
) {
  totalScore += weight;
} else {
  missing.push(skill);
}
    }
  );

  setScore(totalScore);
  setMissingSkills(missing);

let plan = [];

missing.forEach((skill) => {
  const steps =
    selectedRole.learningResources[skill];

  if (steps) {
    plan.push(...steps);
  }
});

setLearningPlan(plan);
};

  return (
    <div
  style={{
    padding: "30px",
    textAlign: "center",
  }}
><Header />
      <h2>Select Target Role</h2>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="">Choose Role</option>
        <option value="Data Analyst">Data Analyst</option>
      </select>

      <h2>Current Skills</h2>

      <input
        type="text"
        placeholder="Example: SQL, Excel, Python"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />
      <p>Your Skills: {skills}</p>
      <button
  onClick={calculateScore}
  style={{
    padding: "10px 20px",
    marginBottom: "20px",
  }}
>
  Calculate Score
</button>
<h2>CV Score: {score}%</h2>

<h3>Missing Skills</h3>

<ul style={{ listStylePosition: "inside" }}>
  {missingSkills.map((skill) => (
    <li key={skill}>{skill}</li>
  ))}
</ul>

<h3>Learning Plan</h3>

<ul style={{ listStylePosition: "inside" }}>
  {learningPlan.map((step, index) => (
    <li key={index}>{step}</li>
  ))}
</ul>

      {selectedRole && (
        <div style={{ marginTop: "20px" }}>
          <h2>{role}</h2>

          <p>{selectedRole.description}</p>

          <h3>Required Skills</h3>

          <ul>
            {Object.entries(selectedRole.skills).map(
              ([skill, weight]) => (
                <li key={skill}>
                  {skill} - {weight}%
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;