import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    role: "MERN Stack Developer",
    company: "Professional Experience",
    period: "2.10+ Years",
    description:
      "Worked on full-stack web applications using React.js, Node.js, Express.js, MongoDB and MySQL. Developed responsive interfaces, REST APIs, authentication flows and database operations.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
    ],
  },

];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Journey
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent md:block" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative md:pl-14"
              >

                {/* Timeline Dot */}
                <div className="absolute left-0 top-1 hidden h-9 w-9 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-950 text-cyan-400 md:flex">
                  <FiBriefcase size={16} />
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-900 p-7 transition hover:border-cyan-400/30">

                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {experience.role}
                      </h3>

                      <p className="mt-1 text-cyan-400">
                        {experience.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <FiCalendar />
                      {experience.period}
                    </div>
                  </div>

                  <p className="mt-5 leading-7 text-slate-400">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;