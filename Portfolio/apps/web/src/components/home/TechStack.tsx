import "./TechStack.css"

export default function TechStack() {
  return (
    <section className="tech-stack">
      <h2>Skills</h2>
      <p className="tech-stack-intro">
        Here are the tools I use to build backend systems, AI infrastructure, and web apps.
      </p>

      <ul className="tech-stack-groups">
        <li>
          <strong>Programming Languages:</strong> C++, C, Python, TypeScript, HTML/CSS, SQL
        </li>
        <li>
          <strong>Frameworks &amp; Libraries:</strong> FastAPI, asyncio, React, Vite, pytest
        </li>
        <li>
          <strong>Databases:</strong> SQLite
        </li>
        <li>
          <strong>Tools &amp; DevOps:</strong> Docker, Git, GitHub, Linux/CLI
        </li>
        <li>
          <strong>Systems &amp; Networking:</strong> TCP/IP, POSIX sockets, multithreading, mutex concurrency, append-only-file persistence
        </li>
        <li>
          <strong>AI &amp; LLM:</strong> RAG, embeddings, vector search, request batching, inference benchmarking
        </li>
        <li>
          <strong>Languages:</strong> English (Native), Hebrew (Native), French (Fluent)
        </li>
      </ul>
    </section>
  )
}
