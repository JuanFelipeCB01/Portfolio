function ProjectCard({ project }) {
  return (
    <article className="border border-zinc-800 rounded-xl p-4 bg-zinc-950/60">
      <h3 className="text-lg font-semibold">{project.title}</h3>
      <p className="text-sm text-zinc-400 mb-2">{project.role}</p>
      <p className="text-sm mb-3">{project.shortDescription}</p>

      <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1 mb-3">
        {project.details.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-1 rounded-full border border-zinc-700 text-zinc-300"
          >
            {t}
          </span> 
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
