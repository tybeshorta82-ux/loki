const Projects = () => {
  const projects = [
    { id: 1, title: "Paste & Share App", github: "https://github.com/...", vercel: "https://..." },
    { id: 2, title: "Portfolio Project", github: "https://github.com/...", vercel: "https://..." }
  ];

  return (
    <div className="page projects-page">
      {projects.map(p => (
        <div key={p.id} className="project-card">
          <div className="project-icon">⚛️</div>
          <div className="project-details">
            <h3>{p.title} overview</h3>
            <div className="project-links">
              <a href={p.github} target="_blank" className="btn">github</a>
              <a href={p.vercel} target="_blank" className="btn">vercel</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;