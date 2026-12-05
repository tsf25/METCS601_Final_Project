// About page covering academic background, personal interests, and interactive game tier list
import GameTierList from '../components/GameTierList';

function AboutPage() {
  return (
    <div className="about-page">
      <header className="page-header">
        <h1 className="page-title">About Me</h1>
        <p className="page-subtitle">
          My background &amp; personal interests, hobbies.
        </p>
      </header>

      <div className="grid-2">
        <section className="card">
          <h2 className="section-heading">Background</h2>
          <p className="body-text">
            I&apos;m an international student currently pursuing my Master of Science
            in Software Development degree at Boston University Metropolitan College.
          </p>
          <p className="body-text">
            Before moving to Boston, I earned my B.S. at Syracuse University&apos;s Whitman School
            of Management, double-majoring in Supply Chain Management and Business Analytics with
            a focus on financial analysis. I always had interests about software development and programming, 
            this motivated me to choose a different academic journey. So far in 2026, it hass been really fun 
            learning Agile, web development, Java, Python, and OOP, and I am excited to keep going.
          </p>
        </section>

        <section className="card">
          <h2 className="section-heading">Interests &amp; Hobbies</h2>
          <p className="body-text">
            Beyond my coursework, I enjoy video games, movies, and diving into 
            the engines and hardware that power interactive media.
          </p>
          <ul className="styled-list">
            <li>
              <strong>Hardware:</strong> Learning how modern gaming hardware works, such as
              their architectures from pc to different consoles, handheld, and system-level performance tuning.
            </li>
            <li>
              <strong>Gaming:</strong> Exploring the software and rendering technologies behind modern games, from how 
                game engines handle physics and lighting to graphics pipelines, upscaling techniques, and frame-pacing tools. 
            </li>
            <li>
              <strong>Movies:</strong> I enjoy movies from a wide range of genres, collecting blu ray discs and 
              exploring how filmmaking actually works behind the scenes.
            </li>
          </ul>
        </section>
      </div>

      <GameTierList />
    </div>
  );
}

export default AboutPage;