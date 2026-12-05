// Home page featuring a Steam-Nordic hero section and quick navigation cards
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-card card">
        <p className="hero-eyebrow">Boston, MA · Graduate Student</p>
        <h1 className="hero-title">Hello, I&apos;m Tiansheng.</h1>
        <p className="hero-description">
          Graduate student at Boston University Metropolitan College,
          learning about Software Development with a background in
          Supply Chain Management and Business Analytics.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="btn">
            View Projects
          </Link>
          <Link to="/resume" className="btn btn-outline">
            View Resume
          </Link>
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-heading">Explore</h2>
        <div className="grid-2">
          <Link to="/about" className="card card-interactive home-nav-card">
            <h3>About Me</h3>
            <p>
              My journey from scm &amp; bua to software development in Boston,
              plus my personal interests and hobbies.
            </p>
          </Link>

          <Link to="/resume" className="card card-interactive home-nav-card">
            <h3>Resume &amp; Skills</h3>
            <p>
              Education background at BU MET and Syracuse Whitman, technical skills, and graduate coursework.
            </p>
          </Link>

          <Link to="/projects" className="card card-interactive home-nav-card">
            <h3>Coursework Projects</h3>
            <p>
              Frontend web development coursework projects, Java design and patterns coursework projects.
            </p>
          </Link>

          <Link to="/gallery" className="card card-interactive home-nav-card">
            <h3>Photo Gallery</h3>
            <p>
              A visual look at my academic journey from Syracuse University to Boston University.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;