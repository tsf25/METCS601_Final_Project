// Resume page detailing education, technical skills, and relevant graduate coursework
function ResumePage() {
  return (
    <div className="resume-page">
      <header className="page-header">
        <h1 className="page-title">Resume</h1>
        <p className="page-subtitle">
          Education, technical skills, and graduate software development coursework.
        </p>
      </header>

      <section className="resume-section">
        <h2 className="section-heading">Education</h2>
        <div className="stack-list">
          <article className="card">
            <div className="resume-row">
              <h3>Boston University — Metropolitan College</h3>
              <span className="resume-date">2025 – Present</span>
            </div>
            <p className="resume-degree">Master of Science in Software Development</p>
            <p className="body-text">
              Focusing on frontend web application development, object-oriented software design
              patterns, unit testing, and Agile development practices.
            </p>
          </article>

          <article className="card">
            <div className="resume-row">
              <h3>Syracuse University — Whitman School of Management</h3>
              <span className="resume-date">2019 – 2023</span>
            </div>
            <p className="resume-degree">
              Bachelor of Science — Supply Chain Management &amp; Business Analytics
            </p>
            <p className="body-text">
              Double major with a focus on financial analysis, quantitative modeling, and
              data-driven operations.
            </p>
          </article>
        </div>
      </section>

      <section className="resume-section">
        <h2 className="section-heading">Technical Skills</h2>
        <div className="grid-3">
          <div className="card">
            <h3 className="skill-group-title">Frontend &amp; Web</h3>
            <div className="tag-list">
              <span className="tag">HTML5</span>
              <span className="tag">CSS3 (Flexbox/Grid)</span>
              <span className="tag">JavaScript (ES6+)</span>
              <span className="tag">React</span>
              <span className="tag">React Router</span>
              <span className="tag">Vite</span>
            </div>
          </div>

          <div className="card">
            <h3 className="skill-group-title">Software Engineering</h3>
            <div className="tag-list">
              <span className="tag">Java</span>
              <span className="tag">OOP Design Patterns</span>
              <span className="tag">JUnit</span>
              <span className="tag">Maven</span>
              <span className="tag">Mermaid UML</span>
              <span className="tag">Agile / Scrum</span>
            </div>
          </div>

          <div className="card">
            <h3 className="skill-group-title">Tools &amp; Analytics</h3>
            <div className="tag-list">
              <span className="tag">Git &amp; GitHub</span>
              <span className="tag">VS Code</span>
              <span className="tag">Eclipse IDE</span>
              <span className="tag">Oxlint</span>
              <span className="tag">Financial Analysis</span>
              <span className="tag">Business Analytics</span>
            </div>
          </div>
        </div>
      </section>

      <section className="resume-section">
        <h2 className="section-heading">Relevant Coursework</h2>
        <div className="grid-3">
          <div className="card">
            <h3 className="course-code">MET CS 601</h3>
            <p className="course-name">Frontend Web Application Development</p>
            <p className="body-text">
              DOM manipulation, HTML5 APIs, responsive CSS Flexbox/Grid, TypeScript, and React SPAs.
            </p>
          </div>

          <div className="card">
            <h3 className="course-code">MET CS 665</h3>
            <p className="course-name">Software Design &amp; Patterns</p>
            <p className="body-text">
              Refactoring, Strategy, Observer, Adapter, and Facade patterns in Java with JUnit and UML.
            </p>
          </div>

          <div className="card">
            <h3 className="course-code">MET CS 634</h3>
            <p className="course-name">Agile Software Development</p>
            <p className="body-text">
              Iterative sprint planning, wireframing, Domain-Driven Design, and collaborative web delivery.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ResumePage;