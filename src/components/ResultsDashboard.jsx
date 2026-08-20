function ResultsDashboard({ role, result, onPrint }) {
  return (
    <section className="results" id="results" aria-labelledby="results-title">
      <div className="section-intro results-intro">
        <p className="section-kicker">02 / INTERPRET</p>
        <h2 id="results-title">Your evidence-based readiness report</h2>
        <p>
          The score is a starting point. Your strongest application will show
          what you built, how you thought and why the outcome mattered.
        </p>
      </div>

      <div className="score-panel">
        <div
          className="score-ring"
          style={{ "--score": `${result.score * 3.6}deg` }}
          aria-label={`${result.score} percent readiness score`}
        >
          <div>
            <strong>{result.score}</strong>
            <span>/ 100</span>
          </div>
        </div>
        <div className="score-copy">
          <p className="score-role">{role.title}</p>
          <h3>{result.band.label}</h3>
          <p>{result.band.message}</p>
          <div className="score-stats">
            <div>
              <strong>{result.evidenced}</strong>
              <span>skills with evidence</span>
            </div>
            <div>
              <strong>{result.priorities.length}</strong>
              <span>focus priorities</span>
            </div>
          </div>
        </div>
        <button className="secondary-button print-button" onClick={onPrint}>
          Print / save report
        </button>
      </div>

      <div className="result-grid">
        <div className="priority-panel">
          <div className="panel-heading">
            <p className="section-kicker">NEXT 30 DAYS</p>
            <h3>Highest-impact priorities</h3>
          </div>
          <div className="priority-list">
            {result.priorities.map((priority, index) => (
              <article key={priority.skill}>
                <span className="priority-index">{index + 1}</span>
                <div>
                  <div className="priority-title">
                    <h4>{priority.skill}</h4>
                    <span>{priority.gap}% opportunity</span>
                  </div>
                  <p>{priority.why}</p>
                  <ol>
                    {priority.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="breakdown-panel">
          <div className="panel-heading">
            <p className="section-kicker">TRANSPARENCY</p>
            <h3>Skill breakdown</h3>
          </div>
          <div className="breakdown-list">
            {result.skillResults.map((skill) => {
              const percentage = Math.round(
                (skill.points / skill.weight) * 100,
              );

              return (
                <div className="breakdown-item" key={skill.skill}>
                  <div>
                    <strong>{skill.skill}</strong>
                    <span>{skill.levelLabel}</span>
                  </div>
                  <div className="progress-track" aria-hidden="true">
                    <span style={{ width: `${percentage}%` }} />
                  </div>
                  <p>
                    {skill.points} / {skill.weight} points
                  </p>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ResultsDashboard;
