import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { ExternalLink, Github, Layers3, X } from "lucide-react";

const ProjectDetailModal = ({ project, isDarkMode, isOpen, onClose }) => {
  if (!project) {
    return null;
  }

  const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="flex min-h-full items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className={`relative w-full max-w-5xl overflow-hidden rounded-3xl border ${
                isDarkMode
                  ? "border-gray-800 bg-gray-950 text-white"
                  : "border-gray-200 bg-white text-gray-900"
              }`}
            >
              <button
                type="button"
                onClick={onClose}
                className={`absolute right-4 top-4 z-20 rounded-full p-2 ${
                  isDarkMode
                    ? "bg-gray-900/80 text-gray-300 hover:text-white"
                    : "bg-white/90 text-gray-600 hover:text-gray-900"
                }`}
              >
                <X size={18} />
              </button>

              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div
                  className={`relative min-h-[320px] overflow-hidden ${
                    isDarkMode ? "bg-gray-900" : "bg-gray-100"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="rounded-full bg-blue-500 px-3 py-1 text-xs font-medium text-white">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        Case Study
                      </span>
                    </div>
                    <h3 className="text-3xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-gray-200">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="max-h-[85vh] overflow-y-auto p-6 md:p-8">
                  <div className="flex flex-wrap gap-3">
                    {hasLiveDemo && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 text-sm font-medium text-white"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium ${
                        isDarkMode
                          ? "border-gray-700 text-gray-200 hover:border-gray-500"
                          : "border-gray-300 text-gray-800 hover:border-gray-500"
                      }`}
                    >
                      <Github size={16} />
                      View Code
                    </a>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center gap-2 text-sm uppercase tracking-widest text-blue-500">
                      <Layers3 size={16} />
                      Overview
                    </div>
                    <p
                      className={`mt-4 text-sm leading-8 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      {project.details?.summary || project.description}
                    </p>
                  </div>

                  {project.details?.highlights?.length > 0 && (
                    <div className="mt-8">
                      <h4 className="text-lg font-medium">Key Highlights</h4>
                      <div className="mt-4 grid gap-3">
                        {project.details.highlights.map((item) => (
                          <div
                            key={item}
                            className={`rounded-2xl border p-4 text-sm leading-7 ${
                              isDarkMode
                                ? "border-gray-800 bg-gray-900/60 text-gray-300"
                                : "border-gray-200 bg-gray-50 text-gray-700"
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8">
                    <h4 className="text-lg font-medium">Technology Stack</h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-3 py-1 text-xs ${
                            isDarkMode
                              ? "bg-gray-800 text-gray-300"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.details?.notes && (
                    <div
                      className={`mt-8 rounded-2xl border p-5 text-sm leading-7 ${
                        isDarkMode
                          ? "border-blue-500/20 bg-blue-500/10 text-gray-300"
                          : "border-blue-200 bg-blue-50 text-gray-700"
                      }`}
                    >
                      {project.details.notes}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(modalContent, document.body);
};

export default ProjectDetailModal;
