"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaDownload,
  FaArrowRight,
  FaCode,
  FaCheckCircle,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

export default function Hero() {
  const techStack = [
    {
      name: "Next.js",
      icon: <SiNextdotjs className="text-gray-900 dark:text-white" />,
    },
    { name: "React", icon: <SiReact className="text-sky-500" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-emerald-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-500" /> },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden relative"
    >
      {/* Ambient Background Glows & Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/15 dark:bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[28rem] h-[28rem] bg-violet-500/15 dark:bg-violet-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-cyan-500/15 dark:bg-cyan-600/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)] opacity-25 dark:opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-14 relative z-10">
        {/* LEFT COLUMN: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left space-y-6"
        >
          {/* Status + SMIT Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to Opportunities
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="inline-flex items-center gap-2 bg-indigo-50/90 dark:bg-indigo-950/60 px-4 py-1.5 rounded-full border border-indigo-200/70 dark:border-indigo-800/70 backdrop-blur-sm"
            >
              <FaCode className="text-indigo-600 dark:text-indigo-400 text-xs" />
              <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                SMIT Certified Developer
              </span>
            </motion.div>
          </div>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-gray-950 dark:text-white leading-[1.1] tracking-tight">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Shoukat Rai
              </span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-700 dark:text-gray-300 tracking-tight">
              Full-Stack &amp; MERN Developer
            </h2>
          </div>

          {/* Bio Description */}
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Trained at Saylani Mass IT Training (SMIT), I build fast, scalable,
            and user-centric web applications. Leveraging{" "}
            <span className="font-semibold text-gray-900 dark:text-gray-200">
              Next.js
            </span>{" "}
            and the{" "}
            <span className="font-semibold text-gray-900 dark:text-gray-200">
              MERN Stack
            </span>
            , I turn complex ideas into clean, SEO-friendly digital products.
          </p>

          {/* CTA Buttons (Matching Navbar Pill Style) */}
          <div className="pt-2 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-7 py-3.5 rounded-full shadow-lg shadow-indigo-600/25 font-semibold text-sm sm:text-base transition-all"
            >
              <span>Explore My Projects</span>
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/Shoukat_Web_Developer.pdf"
              download
              className="group inline-flex items-center gap-2.5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-300 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-500 text-gray-800 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-sm transition-all"
            >
              <span>Download CV</span>
              <FaDownload className="text-xs group-hover:translate-y-0.5 transition-transform duration-200" />
            </motion.a>
          </div>

          {/* Core Stack Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500 mr-1">
              Core Stack:
            </span>
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100/90 dark:bg-gray-900/90 border border-gray-200/80 dark:border-gray-800 text-xs font-medium text-gray-700 dark:text-gray-300 shadow-2xs"
              >
                {tech.icon}
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Portrait + Floating Glass Badges */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative flex items-center justify-center group"
        >
          {/* Outer Rotating Gradient Glow */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-600 via-violet-500 to-cyan-400 opacity-35 dark:opacity-45 blur-2xl group-hover:opacity-65 transition-opacity duration-500" />

          {/* Gradient Ring Frame */}
          <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-indigo-600 via-violet-500 to-cyan-400 shadow-2xl">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] rounded-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-4 border-white dark:border-gray-950">
              <Image
                src="/Confident Professional in Navy Suit.png"
                alt="Shoukat Rai - MERN Stack Developer"
                fill
                className="object-cover object-top rounded-full group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 390px"
              />
            </div>
          </div>

          {/* Floating Badge 1 (Top Right) */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex items-center gap-2.5 absolute top-6 -right-4 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 shadow-xl"
          >
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <SiNextdotjs size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white leading-none">
                Next.js &amp; MERN
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Modern Web Apps
              </p>
            </div>
          </motion.div>

          {/* Floating Badge 2 (Bottom Left) */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="hidden sm:flex items-center gap-2.5 absolute bottom-6 -left-4 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800 shadow-xl"
          >
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FaCheckCircle size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white leading-none">
                Clean &amp; Responsive
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                SEO &amp; Performance First
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
