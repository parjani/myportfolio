import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiCode } from "react-icons/fi";
import { skills } from "../data/skills";

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") {
      return skills;
    }

    return skills.filter(
      (skill) => skill.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-900 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Technologies
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            My Tech Stack
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            Technologies and tools I use to design, develop, test and
            deploy modern web applications.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-white/10 bg-slate-950 p-6 transition hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(34,211,238,0.08)]"
              >
                {/* Header */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan-400 transition group-hover:border-cyan-400/30">
                      <Icon size={25} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {skill.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {skill.category}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm font-semibold text-cyan-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress */}
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.15,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  />
                </div>

                {/* Bottom */}
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <FiCode />
                  <span>Hands-on experience</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;