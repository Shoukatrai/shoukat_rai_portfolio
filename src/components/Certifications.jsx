"use client";

import { useState } from "react";
import {
  Award,
  ExternalLink,
  Eye,
  Calendar,
  ShieldCheck,
  X,
} from "lucide-react";

const certifications = [
  {
    id: "ibm-react-2025",
    title: "Developing Front-End Apps with React",
    issuer: "IBM",
    platform: "Coursera",
    issueDate: "May 27, 2025",
    credentialId: "173QSKMHKJLN",
    verifyUrl: "https://coursera.org/verify/173QSKMHKJLN",
    fileUrl: "/certificates/Developing Front-End Apps with React_2.pdf",
    skills: ["React.js", "JSX", "Hooks", "State Management", "Frontend"],
  },
  {
    id: "ibm-git-github-2025",
    title: "Getting Started with Git and GitHub",
    issuer: "IBM",
    platform: "Coursera",
    issueDate: "May 23, 2025",
    credentialId: "EMBRGXZEQIMU",
    verifyUrl: "https://coursera.org/verify/EMBRGXZEQIMU",
    fileUrl: "/certificates/Getting Started with Git and GitHub.pdf",
    skills: ["Git", "GitHub", "Version Control", "Branching", "Collaboration"],
  },
  {
    id: "cisco-js-essentials-1-2025",
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    shortBadge: "Cisco",
    platform: "Saylani Welfare International Trust",
    issueDate: "14 Mar 2025",
    fileUrl:
      "/certificates/_certificate_raishoukat033-gmail-com_df38b6d0-138c-4c8d-bd7a-409c8a36b393_page-0001.jpg",
    skills: ["JavaScript", "Functions", "Control Flow", "Arrays & Objects"],
  },
  {
    id: "ibm-cloud-computing-2025",
    title: "Introduction to Cloud Computing",
    issuer: "IBM",
    platform: "Coursera",
    issueDate: "Feb 14, 2025",
    credentialId: "EDBJSBXU4FM1",
    verifyUrl: "https://coursera.org/verify/EDBJSBXU4FM1",
    fileUrl: "/certificates/Introduction to Cloud Computing.pdf",
    skills: [
      "Cloud Computing",
      "IaaS / PaaS / SaaS",
      "Deployment",
      "Cloud Native",
    ],
  },
  {
    id: "ibm-software-engineering-2024",
    title: "Introduction to Software Engineering (With Honors)",
    issuer: "IBM",
    platform: "Coursera",
    issueDate: "Dec 26, 2024",
    credentialId: "RMKIQE1CJDJA",
    verifyUrl: "https://coursera.org/verify/RMKIQE1CJDJA",
    fileUrl: "/certificates/Introduction to Software Engineering.pdf",
    badge: "With Honors",
    skills: ["SDLC", "Architecture", "Agile", "Software Design"],
  },
  {
    id: "ibm-web-dev-2024",
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    platform: "Coursera",
    issueDate: "Dec 24, 2024",
    credentialId: "V933BN51NO4",
    verifyUrl: "https://coursera.org/verify/V933BN51NO4",
    fileUrl: "/certificates/Introduction to HTML, CSS, & JavaScript.pdf",
    skills: ["HTML5", "CSS3", "JavaScript", "Web Development"],
  },
];

function isImageFile(url = "") {
  return /\.(png|jpe?g|webp|gif)$/i.test(url);
}

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Award className="h-3.5 w-3.5" />
            Verified Credentials
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Licenses & Certifications
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Industry-recognized certifications from IBM (via Coursera) and Cisco
            Networking Academy covering JavaScript, React, Git/GitHub, cloud
            computing, and software engineering.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div>
                {/* Top Issuer & Verified Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 font-extrabold text-xs tracking-tight text-blue-400 ring-1 ring-blue-500/30">
                      {cert.shortBadge || cert.issuer}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-200">
                        {cert.issuer}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {cert.platform}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {cert.badge || "Verified"}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg font-bold leading-snug text-white group-hover:text-blue-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Meta */}
                <div className="mt-3 space-y-1.5 text-xs text-slate-400">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    Completed {cert.issueDate}
                  </p>
                  {cert.credentialId && (
                    <p className="font-mono text-[11px] text-slate-400">
                      Credential ID:{" "}
                      <span className="text-slate-300">
                        {cert.credentialId}
                      </span>
                    </p>
                  )}
                </div>

                {/* Skills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center gap-2.5 border-t border-slate-800/80 pt-4">
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : cert.fileUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>
                ) : null}

                {cert.verifyUrl && cert.fileUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <h3 className="text-base font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedCert.issuer} • {selectedCert.issueDate}
                  {selectedCert.credentialId
                    ? ` • ID: ${selectedCert.credentialId}`
                    : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    Verify on Coursera
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex h-[75vh] w-full items-center justify-center bg-slate-950 p-4">
              {isImageFile(selectedCert.fileUrl) ? (
                <img
                  src={encodeURI(selectedCert.fileUrl)}
                  alt={selectedCert.title}
                  className="max-h-full max-w-full rounded-lg object-contain"
                />
              ) : (
                <iframe
                  src={encodeURI(selectedCert.fileUrl)}
                  title={selectedCert.title}
                  className="h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}