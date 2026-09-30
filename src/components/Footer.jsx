import {
  FiGithub,
  FiLinkedin,
  FiArrowUp,
} from "react-icons/fi";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">

        {/* Copyright */}
        <div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Parjani Sangvikar.
            All rights reserved.
          </p>
        </div>

        {/* Social */}
        <div className="flex items-center gap-3">

          <a
            href="https://github.com/parjani"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <FiGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/parjani-sangvikar-7ab77b31b/"
            className="rounded-full border border-white/10 p-3 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <FiLinkedin />
          </a>

          <button
            onClick={scrollToTop}
            className="rounded-full bg-cyan-400 p-3 text-slate-950 transition hover:bg-cyan-300"
            aria-label="Scroll to top"
          >
            <FiArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;