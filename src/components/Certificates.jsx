import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiX, FiAward } from "react-icons/fi";

import cCertificate from "../assets/images/C_certificate.jpg";
import cppCertificate from "../assets/images/C++certificate.jpeg";
import pythonCertificate from "../assets/images/Python_certificate.jpeg";

const certificates = [
  {
    id: 1,
    title: "C Programming",
    issuer: "Ashwath Infotech",
    year: "2022",
    image: cCertificate,
    description:
      "Certificate of completion for C programming fundamentals and practical development.",
  },
  {
    id: 2,
    title: "C++ Programming",
    issuer: "Ashwath Infotech",
    year: "2022",
    image: cppCertificate,
    description:
      "Certificate of completion for C++ programming concepts and object-oriented programming fundamentals.",
  },
  {
    id: 3,
    title: "Python Programming",
    issuer: "Ashwath Infotech",
    year: "2022",
    image: pythonCertificate,
    description:
      "Certificate of completion for Python programming fundamentals and practical concepts.",
  },
];

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-slate-900 px-6 py-24"
    >
      {/* Background glow */}
      <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            <FiAward />
            Achievements
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            My <span className="text-cyan-400">Certificates</span>
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            Certifications and learning achievements that represent my
            foundation in programming and software development.
          </p>
        </motion.div>

        {/* Certificate Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950 transition hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(34,211,238,0.08)]"
            >
              {/* Certificate Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70 opacity-0 transition duration-300 group-hover:opacity-100">
                  <button
                    onClick={() => setSelectedCertificate(certificate)}
                    className="flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    <FiExternalLink />
                    View Certificate
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {certificate.title}
                    </h3>

                    <p className="mt-2 text-sm text-cyan-400">
                      {certificate.issuer}
                    </p>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400">
                    {certificate.year}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {certificate.description}
                </p>

                <button
                  onClick={() => setSelectedCertificate(certificate)}
                  className="mt-6 flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View Certificate
                  <FiExternalLink />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-5 py-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
            >
              {/* Close */}
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/80 p-3 text-white transition hover:text-cyan-400"
                aria-label="Close certificate"
              >
                <FiX size={20} />
              </button>

              {/* Image */}
              <div className="max-h-[75vh] overflow-auto bg-slate-950 p-4">
                <img
                  src={selectedCertificate.image}
                  alt={`${selectedCertificate.title} certificate`}
                  className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedCertificate.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {selectedCertificate.issuer} •{" "}
                    {selectedCertificate.year}
                  </p>
                </div>

                <a
                  href={selectedCertificate.image}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <FiExternalLink />
                  Open Full Size
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certificates;