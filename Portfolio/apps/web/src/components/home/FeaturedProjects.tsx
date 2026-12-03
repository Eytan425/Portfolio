import "./FeaturedProjects.css"
import { Link } from "react-router-dom"

const projects = [
    {
        "title": "Portfolio",
        "description": "My personal developer portfolio showcasing projects, skills, and contact info — built and deployed as a single-page app.",
        "tags": ["React", "TypeScript", "Vite"],
        "github": "https://github.com/Eytan425/AI-Engineering-Path/tree/main/Portfolio/apps/web"
    },
    {
        "title": "MyKV",
        "description": "A Redis-like key-value store built in C++ from scratch — TCP server, multithreading, TTL expiry, AOF persistence, and Docker.",
        "tags": ["C++", "TCP/IP", "Multithreading", "Docker", "Python"],
        "github": "https://github.com/Eytan425/mykv"
    },
    {
        "title": "LLM Gateway",
        "description": "AI-assisted FastAPI gateway in front of an LLM — dynamic batching, rate limiting, caching, and backpressure. Batching raised throughput ~29 → ~200 req/s in a simulated-backend benchmark.",
        "tags": ["Python", "FastAPI", "asyncio", "Docker"],
        "github": "https://github.com/Eytan425/llm-gateway"
    }
]

export default function FeaturedProjects() {
    return (
        <section className="home-featured-projects">
            <h2>Featured Projects</h2>
            <div className="home-projects-grid">
                {projects.map((project) => (
                    <div key={project.title} className="home-project-card">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div className="home-project-tags">
                            {project.tags.map((tag) => (
                                <span key={tag} className="home-tag">{tag}</span>
                            ))}
                        </div>
                        <a href={project.github} className="home-github-link" target="_blank" rel="noopener noreferrer">View on GitHub →</a>
                    </div>
                ))}
            </div>
            <Link to="/projects" className="home-projects-link">Read more → Projects</Link>
        </section>
    )
}