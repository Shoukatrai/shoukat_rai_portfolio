"use client";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCheckCircle,
  FaUserTie,
  FaLayerGroup,
  FaRocket,
  FaCode,
} from "react-icons/fa";

export default function About() {
  const highlights = [
    {
      title: "Pixel-Perfect UI/UX",
      desc: "Responsive, accessible interfaces built with Tailwind CSS & Framer Motion.",
      icon: <FaLayerGroup className="text-indigo-500" />,
    },
    {
      title: "Clean & Scalable Code",
      desc: "Modular component architecture and well-structured REST/Full-Stack APIs.",
      icon: <FaCode className="text-violet-500" />,
    },
    {
      title: "Performance & SEO First",
      desc: "Server-side rendering and optimized assets powered by Next.js.",
      icon: <FaRocket className="text-cyan-500" />,
    },
    {
      title: "End-to-End Execution",
      desc: "From database schema design in MongoDB/PostgreSQL to live deployment.",
      icon: <FaCheckCircle className="text-emerald-500" />,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-gray-50/70 dark:bg-gray-900/40 border-y border-gray-200/60 dark:border-gray-800/60 overflow-hidden transition-colors"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-500/10 dark:bg-violet-600/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-14">
        {/* LEFT COLUMN: Bio & Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 space-y-6"
        >
          {/* Section Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/70">
            <FaUserTie className="text-indigo-600 dark:text-indigo-400 text-xs" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
              Who I Am
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            <p>
              Hello! I&apos;m{" "}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                Shoukat Rai
              </span>
              , a dedicated Full-Stack &amp; MERN Developer. I am a graduate of{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                Saylani Mass IT Training (SMIT)
              </span>
              , where I mastered building real-world web applications from the
              ground up.
            </p>

            <p>
              My journey in tech is driven by a passion for crafting scalable,
              high-performance digital products. I specialize in{" "}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                MongoDB, Express.js, React, and Node.js
              </span>
              , alongside{" "}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                Next.js
              </span>{" "}
              for superior SEO, speed, and developer experience.
            </p>

            <p>
              As a final-year{" "}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                BS Information Technology
              </span>{" "}
              undergraduate, I pair strong computer science fundamentals with
              hands-on engineering to deliver clean code and seamless user
              experiences.
            </p>
          </div>

          {/* Education & Training Cards */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              whileHover={{ y: -3 }}
              className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 shadow-sm hover:border-indigo-500/40 transition-all"
            >
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                <FaGraduationCap size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                  Education
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                  BS Information Technology
                </p>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                  Final-Year Undergraduate
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 shadow-sm hover:border-violet-500/40 transition-all"
            >
              <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 shrink-0">
                <FaLaptopCode size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                  Certification
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                  MERN Stack Development
                </p>
                <p className="text-xs text-violet-600 dark:text-violet-400 font-medium mt-1">
                  Saylani Mass IT Training (SMIT)
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Why Work With Me Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 w-full"
        >
          <div className="relative group">
            {/* Soft Tilted Gradient Backdrop */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-500 rounded-3xl opacity-20 dark:opacity-25 blur-xl group-hover:opacity-35 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/10 to-violet-600/10 rounded-3xl rotate-2 transition-transform duration-300 group-hover:rotate-1" />

            {/* Main Glass Card */}
            <div className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl p-7 sm:p-9 rounded-3xl shadow-xl border border-gray-200/80 dark:border-gray-800">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-extrabold text-gray-950 dark:text-white">
                    Why Work With Me?
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    What I bring to every project &amp; team
                  </p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
              </div>

              <div className="space-y-4">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-gray-50/80 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="p-2.5 rounded-xl bg-white dark:bg-gray-900 shadow-2xs border border-gray-200/70 dark:border-gray-700/70 shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
