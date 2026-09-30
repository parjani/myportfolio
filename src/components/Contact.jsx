import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-900 px-6 py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Let's build something{" "}
            <span className="text-cyan-400">together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Have a project, opportunity or idea you'd like to discuss?
            Feel free to reach out. I'm always open to connecting and
            exploring new opportunities.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-8 shadow-2xl sm:p-10"
        >
          {/* Card Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/5 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">

            {/* Left Content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-sm text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Open to opportunities
              </div>

              <h3 className="text-3xl font-bold text-white">
                Let's connect.
              </h3>

              <p className="mt-4 max-w-md leading-7 text-slate-400">
                Whether you're looking for a full-stack developer,
                discussing a project, or simply want to connect,
                you can reach me directly through the options here.
              </p>

              {/* Social Links */}
              <div className="mt-8 flex gap-3">
                <a
                  href="https://github.com/parjani"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <FiGithub size={18} />
                  GitHub
                  <FiArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/parjani-sangvikar-7ab77b31b/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <FiLinkedin size={18} />
                  LinkedIn
                  <FiArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Right Contact Details */}
            <div className="space-y-4">

              {/* Email */}
              <a
                href="mailto:sangvikarparjani111@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-400 transition group-hover:border-cyan-400/30">
                  <FiMail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-slate-200">
                    sangvikarparjani111@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+919325541900"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-400 transition group-hover:border-cyan-400/30">
                  <FiPhone size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Phone
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-200">
                    +91 9325541900
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-400">
                  <FiMapPin size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-200">
                    Maharashtra, India
                  </p>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;