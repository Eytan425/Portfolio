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
                    <h1>Featured Projects</h1>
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