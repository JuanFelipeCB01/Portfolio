import { projects } from "../utils/projectsData";
import ProjectCard from "../components/ProjectCard";

function Proyects() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6" id="projects">
        Proyectos
      </h2>

      <div className="grid gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export default Proyects;