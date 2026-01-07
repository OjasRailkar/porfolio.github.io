import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({ project }) => {
  return (
    <div className="group rounded-xl border border-slate-800 bg-slate-900 overflow-hidden hover:border-sky-400 transition">
      
      {/* Image */}
      <div className="h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="mb-2 text-lg font-semibold text-white">
          {project.title}
        </h3>

        <p className="mb-4 text-sm text-slate-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition"
          >
            <Github size={16} />
            Code
          </a>

          <a
            href={project.live}
            target="_blank"
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition"
          >
            <ExternalLink size={16} />
            Live
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
