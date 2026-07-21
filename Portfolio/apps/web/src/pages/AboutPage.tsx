import "./AboutPage.css"

export default function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-page-shell">
        <header className="about-page-intro">
          <h1>About Me</h1>

          <h2>
            Focused on building scalable software systems and advancing towards AI infrastructure.
          </h2>
        </header>

        <div className="about-page-content">
          <p>
            I’m a software engineering student focused on building systems that are not just functional, but scalable and well-designed. I build backend systems, and I care about how they behave under load, not just whether they run.
          </p>

          <p>
            My main toolkit is C++ and Python, with a focus on systems programming and backend infrastructure. I’m expanding into AI and infrastructure, with a focus on understanding how systems operate at a deeper level.
          </p>

          <p>
            I build projects with intent—most recently a production-grade key-value store in C++ from scratch, covering TCP networking, concurrency, and persistence. I care about writing code that is efficient, maintainable, and structured for growth.
          </p>

          <p>
            I’m continuously pushing toward higher-level engineering, with the goal of working in demanding, high-performance environments and specializing in AI systems and infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}