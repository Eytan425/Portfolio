import "./TechStack.css"

export default function TechStack() {
  return (
    <section className="tech-stack">
      <h2>Tech Stack</h2>
      <p className="tech-stack-intro">
        Here are the tools I use to build backend systems and infrastructure.
      </p>

      <ul className="tech-stack-groups">
        <li>
            <strong>Languages:</strong> Python, C, C++
        </li>
        <li>
          <strong>Backend:</strong> POSIX sockets, multithreading, TCP/IP
        </li>
        <li>
          <strong>Database:</strong> PostgreSQL
        </li>
        <li>
          <strong>DevOps:</strong> Docker, Linux/CLI
        </li>
        <li>
          <strong>Tooling:</strong> Git, GitHub
        </li>

      </ul>

      {/* <p className="tech-stack-learning">
        <strong>Learning next:</strong> FastAPI, distributed systems
      </p> */}
    </section>
  )
}