import { motion } from "framer-motion";
import {
  FiMapPin,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
} from "react-icons/fi";

const stats = [
  {
    number: "2.10+",
    label: "Years Experience",
  },
  {
    number: "10+",
    label: "Projects",
  },
  {
    number: "5+",
    label: "Technologies",
  },
  {
    number: "100%",
    label: "Learning Mindset",
  },
];

const details = [
  {
    icon: <FiBriefcase />,
    title: "Experience",
    value: "2.10+ Years MERN Stack",
  },
  {
    icon: <FiBookOpen />,
    title: "Education",
    value: "M.Sc. Computer Applications",
  },
  {
    icon: <FiMapPin />,
    title: "Location",
    value: "Maharashtra, India",
  },
  {
    icon: <FiCheckCircle />,
    title: "Availability",
    value: "Open to Opportunities",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-900 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            About Me
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Turning ideas into{" "}
            <span className="text-cyan-400">web experiences</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            I enjoy building reliable and user-friendly web applications
            while continuously improving my skills in modern full-stack
            development.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-2xl">

              <h3 className="text-2xl font-bold text-white">
                Full Stack Developer
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                I am a MERN Stack Developer with hands-on experience building
                full-stack web applications using React.js, Node.js,
                Express.js and MongoDB.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                My experience includes developing responsive interfaces,
                building REST APIs, implementing authentication and
                authorization, integrating databases, handling form
                validation and deploying applications.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                I enjoy solving practical development problems and turning
                requirements into clean, maintainable and scalable
                applications.
              </p>

              {/* Details */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {details.map((detail) => (
                  <div
                    key={detail.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]"
                  >
                    <div className="mt-1 text-cyan-400">
                      {detail.icon}
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        {detail.title}
                      </p>

                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-2 gap-5">

              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -8 }}
                  className="group rounded-3xl border border-white/10 bg-slate-950 p-8 text-center transition hover:border-cyan-400/40"
                >
                  <h3 className="text-4xl font-bold text-cyan-400">
                    {stat.number}
                  </h3>

                  <p className="mt-3 text-sm text-slate-400">
                    {stat.label}
                  </p>

                  <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-20" />
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;