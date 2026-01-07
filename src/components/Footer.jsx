import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className=" border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-10">
        
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          
          {/* Left */}
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Ojas. All rights reserved.
          </p>

          {/* Center */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition"
            >
              <Github size={18} />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="text-slate-400 hover:text-white transition"
            >
              <Linkedin size={18} />
            </a>

            <a
              href="mailto:your@email.com"
              className="text-slate-400 hover:text-white transition"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Right */}
          <p className="text-sm text-slate-500">
            Built with React & Tailwind CSS
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
