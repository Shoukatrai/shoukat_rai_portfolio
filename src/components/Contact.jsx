"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaWhatsapp,
  FaPaperPlane,
  FaArrowUpRightFromSquare,
  FaCopy,
  FaCheck,
  FaComments,
} from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "raishoukat033@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xojydeel", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("SUCCESS");
        form.reset();
      } else {
        setStatus("ERROR");
      }
    } catch {
      setStatus("ERROR");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      subtitle: "Professional network & career updates",
      icon: <FaLinkedin size={20} />,
      url: "https://www.linkedin.com/in/shoukat-rai-750507245/",
      badgeBg: "bg-[#0077B5]/10 text-[#0077B5]",
    },
    {
      name: "GitHub",
      subtitle: "Open-source repos & full-stack code",
      icon: <FaGithub size={20} />,
      url: "https://github.com/shoukatrai",
      badgeBg: "bg-gray-900/10 text-gray-900 dark:bg-white/10 dark:text-white",
    },
    {
      name: "Fiverr",
      subtitle: "Hire me for custom web projects",
      icon: <SiFiverr size={24} />,
      url: "https://www.fiverr.com/shoukatrai",
      badgeBg: "bg-[#1dbf73]/10 text-[#1dbf73]",
    },
    {
      name: "WhatsApp",
      subtitle: "Quick chat & direct discussion",
      icon: <FaWhatsapp size={20} />,
      url: "https://wa.me/923473127706",
      badgeBg: "bg-[#25D366]/10 text-[#25D366]",
    },
    {
      name: "Facebook",
      subtitle: "Community & social updates",
      icon: <FaFacebook size={20} />,
      url: "https://www.facebook.com/shoukat.umedani",
      badgeBg: "bg-[#1877F2]/10 text-[#1877F2]",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 px-6 bg-white dark:bg-gray-950 overflow-hidden transition-colors"
    >
      {/* Subtle Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl" />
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
            <FaComments className="text-indigo-600 dark:text-indigo-400 text-xs" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
              Get In Touch
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Have a project in mind, a job opportunity, or just want to say hi?
            Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: Direct Email + Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Interactive Copy-Email Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/90 to-violet-50/70 dark:from-indigo-950/40 dark:to-violet-950/30 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 shrink-0">
                  <FaEnvelope size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm sm:text-base font-bold text-gray-900 dark:text-white truncate block hover:underline"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <FaCheck className="text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <FaCopy />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links List */}
            <div className="space-y-3">
              {socialLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/90 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200/80 dark:border-gray-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${link.badgeBg}`}
                    >
                      {link.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {link.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {link.subtitle}
                      </p>
                    </div>
                  </div>

                  <FaArrowUpRightFromSquare className="text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs shrink-0" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative group"
          >
            {/* Subtle Gradient Glow Behind Form */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-500 rounded-3xl opacity-15 dark:opacity-20 blur-xl pointer-events-none" />

            <div className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl p-7 sm:p-10 rounded-3xl border border-gray-200/80 dark:border-gray-800 shadow-xl">
              <div className="mb-6">
                <h3 className="text-2xl font-extrabold text-gray-950 dark:text-white">
                  Send a Message
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  I typically respond within a few hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-gray-900 dark:text-white placeholder:text-gray-400 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@email.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-gray-900 dark:text-white placeholder:text-gray-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project, timeline, or role..."
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none text-gray-900 dark:text-white placeholder:text-gray-400 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-indigo-600/25 cursor-pointer"
                >
                  <span>
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                  </span>
                  <FaPaperPlane className="text-xs group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </motion.button>

                {status === "SUCCESS" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm text-center font-medium"
                  >
                    Message sent successfully! I&apos;ll get back to you soon.
                  </motion.div>
                )}

                {status === "ERROR" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-sm text-center font-medium"
                  >
                    Something went wrong. Please try again or email me directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
