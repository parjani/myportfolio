import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";
import { projects } from "../data/projects";

const categories = [
  "All",
  "Full Stack",
  "Frontend",
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            A selection of applications and projects I've worked on
            using modern web technologies.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                }}
                transition={{ duration: 0.35 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition hover:-translate-y-2 hover:border-cyan-400/40"
              >

                {/* Image */}
                <div className="relative aspect-video overflow-hidden bg-slate-800">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 transition duration-300 group-hover:opacity-100" />

                  {/* View Details */}
                  <button
                    onClick={() =>
                      setSelectedProject(project)
                    }
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 opacity-0 transition group-hover:opacity-100"
                  >
                    View Details
                  </button>

                </div>

                {/* Content */}
                <div className="p-6">

                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-cyan-400">
                      {project.category}
                    </span>

                    <button
                      onClick={() =>
                        setSelectedProject(project)
                      }
                      className="text-slate-500 transition hover:text-cyan-400"
                    >
                      <FiArrowUpRight size={20} />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies
                      .slice(0, 4)
                      .map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400"
                        >
                          {technology}
                        </span>
                      ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex gap-3">

                    {project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                      >
                        <FiGithub />
                        Code
                      </a>
                    )}

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                      >
                        <FiExternalLink />
                        Live
                      </a>
                    )}

                  </div>

                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 py-10 backdrop-blur-md"
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 40,
                scale: 0.95,
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-900"
            >

              {/* Close */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-slate-950/80 p-3 text-white transition hover:text-cyan-400"
              >
                <FiX size={20} />
              </button>

              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Modal Content */}
              <div className="p-7 sm:p-10">

                <p className="text-sm uppercase tracking-widest text-cyan-400">
                  {selectedProject.category}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  {selectedProject.longDescription}
                </p>

                {/* Technologies */}
                <div className="mt-7">
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map(
                      (technology) => (
                        <span
                          key={technology}
                          className="rounded-full bg-cyan-400/10 px-3 py-1.5 text-sm text-cyan-400"
                        >
                          {technology}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-8 flex flex-wrap gap-3">

                  {selectedProject.github !== "#" && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-white hover:border-cyan-400 hover:text-cyan-400"
                    >
                      <FiGithub />
                      View Source
                    </a>
                  )}

                  {selectedProject.live !== "#" && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
                    >
                      <FiExternalLink />
                      Open Live Project
                    </a>
                  )}

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;