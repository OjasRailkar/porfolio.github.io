import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        sticky top-0 z-50 border-b
        border-slate-200 dark:border-slate-800
        bg-white/80 dark:bg-slate-950/80
        backdrop-blur
      "
    >
      <nav className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <a href="/" className="text-xl font-bold">
            Ojas<span className="text-sky-500">.</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="
                    text-sm font-medium
                    text-slate-600 dark:text-slate-300
                    hover:text-slate-900 dark:hover:text-white
                    transition
                  "
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="
                rounded-lg border p-2
                border-slate-300 dark:border-slate-700
                text-slate-700 dark:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-800
                transition
              "
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              className="
                rounded-lg border px-4 py-2 text-sm font-medium
                border-slate-300 dark:border-slate-700
                text-slate-700 dark:text-slate-300
                hover:border-sky-500 hover:text-sky-500
                transition
              "
            >
              Resume
            </a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-700 dark:text-slate-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="
            md:hidden border-t
            border-slate-200 dark:border-slate-800
          ">
            <ul className="flex flex-col gap-4 py-6">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="
                      block text-sm
                      text-slate-600 dark:text-slate-300
                      hover:text-slate-900 dark:hover:text-white
                      transition
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="
                  mt-2 flex items-center gap-2
                  text-slate-600 dark:text-slate-300
                "
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                Toggle theme
              </button>
            </ul>
          </div>
        )}
      </nav>
    </motion.header>
  );
};

export default Navbar;
