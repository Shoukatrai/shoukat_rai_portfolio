"use client";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
  FaDatabase,
  FaPython,
  FaGitAlt,
  FaLaptopCode,
  FaServer,
  FaTools,
  FaCogs,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiPostman,
  SiTypescript,
  SiFastapi,
  SiPostgresql,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    subtitle: "Responsive & interactive interfaces",
    icon: <FaLaptopCode className="text-indigo-600 dark:text-indigo-400" />,
    accent: "from-indigo-500 to-blue-500",
    skills: [
      {
        name: "Next.js",
        icon: <SiNextdotjs className="text-gray-900 dark:text-white" />,
      },
      { name: "React.js", icon: <FaReact className="text-cyan-500" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-sky-400" />,
      },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
    ],
  },
  {
    title: "Backend & Database",
    subtitle: "Scalable APIs & data persistence",
    icon: <FaServer className="text-violet-600 dark:text-violet-400" />,
    accent: "from-violet-500 to-purple-500",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      {
        name: "Express.js",
        icon: <SiExpress className="text-gray-700 dark:text-gray-300" />,
      },
      { name: "Python", icon: <FaPython className="text-blue-500" /> },
      { name: "FastAPI", icon: <SiFastapi className="text-teal-500" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-600" /> },
      { name: "Firebase", icon: <SiFirebase className="text-amber-500" /> },
      { name: "Supabase", icon: <SiSupabase className="text-[#3ECF8E]" /> },
    ],
  },
  {
    title: "Tools & Workflow",
    subtitle: "Version control, testing & architecture",
    icon: <FaTools className="text-cyan-600 dark:text-cyan-400" />,
    accent: "from-cyan-500 to-teal-500",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      {
        name: "GitHub",
        icon: <FaGithub className="text-gray-900 dark:text-white" />,
      },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "REST APIs", icon: <FaDatabase className="text-indigo-500" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 bg-white dark:bg-gray-950 overflow-hidden transition-colors"
    >
      {/* Subtle Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 left-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-violet-500/10 dark:bg-violet-600/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/70">
            <FaCogs className="text-indigo-600 dark:text-indigo-400 text-xs" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
              Tech Stack &amp; Tools
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
            Technical{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Technologies and tools I use to design, build, and deploy modern
            full-stack web applications.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-xl p-7 rounded-3xl border border-gray-200/80 dark:border-gray-800 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 shadow-lg hover:shadow-2xl hover:shadow-indigo-600/10 transition-all flex flex-col"
            >
              {/* Top Gradient Accent Bar */}
              <div
                className={`absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r ${category.accent} opacity-75 group-hover:opacity-100 transition-opacity`}
              />

              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 mb-6 pt-1">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 shadow-2xs text-lg">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-950 dark:text-white leading-tight">
                      {category.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60 shrink-0">
                  {category.skills.length}
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-gray-950/90 border border-gray-200/70 dark:border-gray-800 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 shadow-2xs transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-xl shrink-0">
                      {skill.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
