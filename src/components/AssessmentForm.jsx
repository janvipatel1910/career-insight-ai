import { evidenceLevels } from "../data/roles";

function AssessmentForm({
  roleName,
  roles,
  evidence,
  onRoleChange,
  onEvidenceChange,
  onSubmit,
}) {
  const role = roles[roleName];

  return (
    <form className="assessment-form" onSubmit={onSubmit}>
      <div className="role-picker">
        <label htmlFor="target-role">Target role</label>
        <select
          id="target-role"
          value={roleName}
          onChange={(event) => onRoleChange(event.target.value)}
        >
          {Object.keys(roles).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <p>{role.description}</p>
      </div>

      <div className="evidence-legend" aria-label="Evidence level guide">
        {Object.entries(evidenceLevels).map(([key, level]) => (
          <div key={key}>
            <span>{level.shortLabel}</span>
            <strong>{Math.round(level.factor * 100)}%</strong>
          </div>
        ))}
      </div>

      <div className="skill-list">
        {Object.entries(role.skills).map(([skill, details], index) => (
          <fieldset className="skill-card" key={skill}>
            <legend className="sr-only">Evidence level for {skill}</legend>
            <div className="skill-heading">
              <div>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{skill}</h3>
                  <p>{details.category}</p>
                </div>
              </div>
              <span className="weight">{details.weight}% weight</span>
            </div>

            <p className="skill-why">{details.why}</p>

            <div className="level-options">
              {Object.entries(evidenceLevels).map(([key, level]) => (
                <label
                  className={evidence[skill] === key ? "selected" : ""}
                  key={key}
                >
                  <input
                    type="radio"
                    name={`evidence-${skill}`}
                    value={key}
                    checked={evidence[skill] === key}
                    onChange={() => onEvidenceChange(skill, key)}
                  />
                  <span>{level.shortLabel}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="submit-row">
        <div>
          <strong>Your assessment stays in this browser.</strong>
          <span>No CV upload or account is required for this prototype.</span>
        </div>
        <button className="primary-button" type="submit">
          Calculate readiness
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

export default AssessmentForm;
