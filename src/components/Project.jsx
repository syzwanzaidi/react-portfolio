import { forwardRef, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, PROJECT_CATEGORIES } from "../data";
import { SectionHeading } from "./ui/SectionHeading";
import { Badge } from "./ui/Badge";
import { ProjectGallery } from "./ui/ProjectGallery";
import { FaChevronDown, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectCard = forwardRef(({ project, index }, ref) => {
  const [expanded, setExpanded] = useState(false);
  const hasLinks = project.links?.github || project.links?.demo;

  return (
    <motion.div
      ref={ref}
      layout
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 shadow-lg transition-colors duration-300 hover:border-neutral-700"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
    >
      <ProjectGallery title={project.title} images={project.images} />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">{project.subtitle}</p>
            {project.featured && (
              <span className="rounded-full border border-neutral-700 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
                Featured
              </span>
            )}
          </div>
          <h3 className="mt-1 text-2xl font-semibold text-white">{project.title}</h3>
        </div>

        <p className="text-neutral-400">{project.description}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 list-disc space-y-1.5 overflow-hidden pl-5 text-sm text-neutral-400 marker:text-neutral-600"
            >
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {project.highlights?.length > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-3 flex w-fit items-center gap-1 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
          >
            {expanded ? "Show less" : "Show highlights"}
            <FaChevronDown className={`text-xs transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} label={tech} />
          ))}
        </div>

        {hasLinks && (
          <div className="mt-5 flex gap-4 border-t border-neutral-800 pt-4">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-neutral-300 hover:text-white">
                <FaGithub /> Code
              </a>
            )}
            {project.links.demo && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-neutral-300 hover:text-white">
                <FaExternalLinkAlt /> Live
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
});

ProjectCard.displayName = "ProjectCard";

export const Project = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(
    () =>
      PROJECTS.filter(
        (project) => activeCategory === "All" || project.categories.includes(activeCategory),
      ),
    [activeCategory],
  );

  return (
    <div id="projects" className="scroll-mt-24 border-b border-neutral-900 pb-4">
      <SectionHeading eyebrow="What I've built" title="Projects" />

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              activeCategory === category
                ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                : "border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-neutral-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <ProjectCard key={project.key} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
