import { motion } from "framer-motion";
import {
    FiGithub,
    FiLinkedin,
    FiArrowDown,
    FiDownload,
    FiCode,
} from "react-icons/fi";
import ProfileImage from "../assets/images/profile-image.png"
import Resume from "../assets/documents/myresume.pdf"

function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-6 pt-24"
        >

            {/* Background Glow */}
            <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
                        Full Stack Developer
                    </p>

                    <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Building digital
                        <br />

                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
                            experiences
                        </span>

                        <br />

                        that make an impact.
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                        I'm Parjani Sangvikar, a MERN Stack Developer focused on
                        building modern, scalable and user-friendly web applications
                        with clean architecture and thoughtful UI.
                    </p>


                    {/* Buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">

                        <a
                            href="#projects"
                            className="group flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                        >
                            View Projects
                            <FiArrowDown className="transition group-hover:translate-y-1" />
                        </a>

                        <a
                            href={Resume}
                            download
                            className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                        >
                            <FiDownload />
                            Resume
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="mt-8 flex gap-4">

                        <a
                            href="https://github.com/parjani"
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
                        >
                            <FiGithub size={20} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/parjani-sangvikar-7ab77b31b/?isSelfProfile=true"
                            className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
                            target="_blank"
                        >
                            <FiLinkedin size={20} />
                        </a>

                    </div>
                </motion.div>

                {/* Profile */}
                {/* ================= RIGHT ================= */}
<motion.div
  initial={{ opacity: 0, x: 35, scale: 0.9 }}
  animate={{ opacity: 1, x: 0, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.15 }}
  className="relative flex justify-center lg:justify-end"
>
  <div className="relative">

    {/* Outer glow */}
    <div className="absolute inset-[-20px] rounded-full bg-cyan-400/10 blur-3xl" />

    {/* Decorative ring */}
    <div className="absolute inset-[-12px] rounded-full border border-cyan-400/20" />

    {/* Profile image */}
    <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-cyan-400/40 bg-slate-900 shadow-2xl shadow-cyan-400/10 sm:h-96 sm:w-96">
      <img
        src={ProfileImage}
        alt="Parjani Sangvikar"
        className="h-full w-full object-cover object-top"
      />

      {/* Subtle image gradient */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
    </div>

    {/* Floating React badge */}
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute -left-5 top-12 hidden items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-md sm:flex"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
        <FiCode />
      </div>

      <div>
        <p className="text-xs text-slate-500">
          Building with
        </p>

        <p className="text-sm font-semibold text-white">
          React.js
        </p>
      </div>
    </motion.div>

    {/* Experience badge */}
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute -right-4 bottom-10 hidden rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block"
    >
      <p className="text-xs text-slate-500">
        Experience
      </p>

      <p className="mt-1 text-lg font-bold text-cyan-400">
        2.10+ Years
      </p>
    </motion.div>

  </div>
</motion.div>

            </div>
        </section>
    );
}

export default Hero;