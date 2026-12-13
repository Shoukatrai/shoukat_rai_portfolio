"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaFolderOpen,
  FaStar,
} from "react-icons/fa6";

const projectsData = [
  {
    title: "QuikService - On-Demand Home Service Marketplace",
    category: "Full-Stack & AI",
    featured: true,
    description:
      "A complete on-demand platform connecting users with verified home service professionals. Features live milestone tracking (Pending → Accepted → On the Way → In Progress → Completed), CNIC-verified provider onboarding, integrated real-time chat, and service discovery.",
    image: "/quikservice.jpeg", 
    link: "https://quik-service.vercel.app/",
    github: "https://github.com/shoukatrai",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Socket.io",
      "Firebase",
    ],
  },
  {
    title: "EduLearn AI - Smart Learning & Course Platform",
    category: "Full-Stack & AI",
    featured: true,
    description:
      "An AI-powered smart learning platform featuring role-based dashboards, real-time course management, and intelligent AI assistance to enhance the student learning experience.",
    image: "/Gemini_Generated_Image_ce2gtpce2gtpce2g.jpeg",
    link: "https://edulearn-ruddy.vercel.app/",
    github: "https://github.com/shoukatrai",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Google GenAI",
      "PostgreSQL",
    ],
  },
  {
    title: "Ecommerce Plant Store",
    category: "Frontend",
    featured: false,
    description:
      "A modern, mobile-friendly interface for plant shopping with dynamic product filtering, smooth animations, and interactive cart functionality.",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=800&auto=format&fit=crop",
    link: "https://shoukatrai.github.io/e-plantShopping/",
    github: "https://github.com/shoukatrai/e-plantShopping",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Interactive Quiz App",
    category: "Full-Stack & AI",
    featured: false,
    description:
      "Real-time quiz application featuring Firebase authentication, timed challenges, and instant interactive scoring systems.",
    image:
      "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=800&auto=format&fit=crop",
    link: "#",
    github: "https://github.com/shoukatrai",
    tech: ["JavaScript", "Firebase", "CSS3"],
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", "Full-Stack & AI", "Frontend"];

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative py-24 px-6 bg-gray-50/70 dark:bg-gray-900/40 border-y border-gray-200/60 dark:border-gray-800/60 overflow-hidden transition-colors"
    >
      {/* Subtle Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -right-24 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 -left-24 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-600/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/70">
            <FaFolderOpen className="text-indigo-600 dark:text-indigo-400 text-xs" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
              Portfolio Showcase
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            A curated selection of full-stack, AI-powered, and frontend
            applications built with modern web technologies.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 backdrop-blur-md shadow-sm">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`relative px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 -z-10 shadow-md shadow-indigo-600/20"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const hasLiveLink = project.link && project.link !== "#";

              return (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-200/80 dark:border-gray-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-lg hover:shadow-2xl hover:shadow-indigo-600/10 transition-all flex flex-col"
                >
                  {/* Project Image Container */}
                  <div className="relative h-56 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={project.image}
                      alt={`${project.title} - Shoukat Rai Portfolio`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/10 to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-gray-950/85 text-gray-800 dark:text-gray-200 backdrop-blur-md border border-white/40 dark:border-gray-800 shadow-sm">
                        {project.category}
                      </span>

                      {project.featured && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md">
                          <FaStar className="text-amber-300 text-[10px]" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-grow">
                    <h3 className="text-xl font-extrabold mb-2.5 text-gray-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mt-auto mb-6">
                      {project.tech.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800/80">
                      {hasLiveLink ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm py-3 px-4 rounded-xl font-semibold transition-all shadow-md shadow-indigo-600/20"
                        >
                          <span>Live Demo</span>
                          <FaArrowUpRightFromSquare className="text-xs group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </a>
                      ) : (
                        <span className="flex-1 text-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm py-3 px-4 rounded-xl font-semibold cursor-not-allowed">
                          Demo Coming Soon
                        </span>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          title="View Source Code"
                          className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800/90 border border-gray-200/80 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
                        >
                          <FaGithub size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
