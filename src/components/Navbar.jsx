"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { FaBars, FaTimes, FaSun, FaMoon, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [hoveredLink, setHoveredLink] = useState(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed w-full top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/70 dark:border-gray-800/70 shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* LEFT: Brand Logo */}
        <div className="flex-1 flex justify-start">
          <a
            href="#home"
            onClick={() => setActiveLink("Home")}
            className="group text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-0.5"
          >
            <span className="text-indigo-600 dark:text-indigo-400 transition-transform duration-300 group-hover:-translate-x-1">
              &lt;
            </span>
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              Shoukat
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 transition-transform duration-300 group-hover:translate-x-1">
              /&gt;
            </span>
          </a>
        </div>

        {/* CENTER: Floating Pill Navigation */}
        <div
          onMouseLeave={() => setHoveredLink(null)}
          className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-gray-100/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 backdrop-blur-md shadow-inner"
        >
          {navLinks.map((link) => {
            const isActive = activeLink === link.name;
            const isHovered = hoveredLink === link.name;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                onMouseEnter={() => setHoveredLink(link.name)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-indigo-600 dark:text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {(isHovered || (isActive && !hoveredLink)) && (
                  <motion.span
                    layoutId="navPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isActive
                        ? "bg-white dark:bg-indigo-600/20 shadow-sm border border-gray-200/60 dark:border-indigo-500/30"
                        : "bg-gray-200/60 dark:bg-gray-800/70"
                    }`}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </div>

        {/* RIGHT: Theme Toggle & CTA Button */}
        <div className="flex-1 hidden md:flex items-center justify-end gap-3">
          {mounted && (
            <motion.button
              whileTap={{ scale: 0.9, rotate: 15 }}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 text-amber-500 dark:text-indigo-400 hover:border-indigo-500/50 hover:shadow-md transition-all cursor-pointer"
            >
              {theme === "dark" ? <FaSun size={16} /> : <FaMoon size={16} />}
            </motion.button>
          )}

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={() => setActiveLink("Contact")}
            className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-indigo-600/25 transition-all"
          >
            <span>Let&apos;s Talk</span>
            <FaArrowRight
              size={12}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </motion.a>
        </div>

        {/* MOBILE: Theme Toggle & Hamburger */}
        <div className="md:hidden flex items-center gap-3">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-amber-500 dark:text-indigo-400"
            >
              {theme === "dark" ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-white focus:outline-none"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden md:hidden bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-2xl"
          >
            <div className="flex flex-col px-6 py-6 gap-2">
              {navLinks.map((link, idx) => {
                const isActive = activeLink === link.name;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => {
                      setActiveLink(link.name);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}

              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                href="#contact"
                onClick={() => {
                  setActiveLink("Contact");
                  setIsOpen(false);
                }}
                className="mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/25"
              >
                <span>Let&apos;s Talk</span>
                <FaArrowRight size={13} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
