import { useEffect } from 'react';
import "./ProjectPage.css"

const projects = [
    {
        title: "Portfolio",
        description: "My personal developer portfolio showcasing projects, skills, and contact info — built and deployed as a single-page app.",
        tags: ["React", "TypeScript", "Vite"],
        github: "https://github.com/Eytan425/AI-Engineering-Path/tree/main/Portfolio/apps/web"
    },
    {
        title: "MyKV",
        description: "A Redis-like key-value store built in C++ from scratch — TCP server, multithreading, TTL expiry, AOF persistence, and Docker.",
        tags: ["C++", "TCP/IP", "Multithreading", "Docker", "Python"],
        github: "https://github.com/Eytan425/mykv"
    },
    {
        title: "LLM Gateway",
        description: "AI-assisted FastAPI gateway in front of an LLM backend — dynamic batching, token-bucket rate limiting, LRU caching, and bounded-queue backpressure. Batching raised throughput ~29 → ~200 req/s in a simulated-backend benchmark.",
        tags: ["Python", "FastAPI", "asyncio", "Docker"],
        github: "https://github.com/Eytan425/llm-gateway"
    },
    {
        title: "RAG Document Q&A",
        description: "AI-assisted retrieval-augmented Q&A API — chunking, embeddings, vector search, cited answers, and an \"I don't know\" fallback. Works with any OpenAI-compatible model; retrieval evaluated at 0.92 recall@3 on a small test set.",
        tags: ["Python", "FastAPI", "SQLite", "RAG", "Docker"],
        github: "https://github.com/Eytan425/rag-docqa"
    },
    {
        title: "LLM Inference Benchmark",
        description: "AI-assisted benchmarking tool for OpenAI-compatible inference servers (vLLM, NVIDIA NIM) — measures time-to-first-token, inter-token latency, and tokens/s across concurrency sweeps, with optional nvidia-smi GPU sampling. Validated on a simulated server.",
        tags: ["Python", "asyncio", "vLLM", "NVIDIA NIM", "GPU"],
        github: "https://github.com/Eytan425/llm-bench"
    }
];

export default function ProjectPage() {
    useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="featured-projects">
            <div className="projects-page-shell">
                <header className="projects-page-intro">
                    <h1>Projects</h1>
                    <h2>A lot of ideas, but some are still under construction!</h2>
                </header>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.title} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="tag">{tag}</span>
                                ))}
                            </div>
                            <a href={project.github} className="github-link" target="_blank" rel="noopener noreferrer">View on GitHub →</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}