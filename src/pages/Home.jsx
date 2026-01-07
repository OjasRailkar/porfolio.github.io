import { projects } from "../data/projects";

import { ArrowRight } from "lucide-react";
import ProjectCard from "../components/ProjectCard1";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "../animations/motion";

const Home = () => {
  return (
    <main className="min-h-screenbg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-28 pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
          {/* Left Content */}
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-medium text-slate-600 dark:text-sky-400"
            >
              👋 Hello, I’m Ojas
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            >
              Frontend Developer <br />
              <span className="text-sky-400">
                Building Modern Web Experiences
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-8 max-w-xl text-slate-600 dark:text-slate-300"
            >
              I specialize in building scalable, high-performance web
              applications using React, Tailwind CSS, and modern frontend tools.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 ">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 font-medium bg-sky-500 text-white hover:bg-sky-400 transition"
              >
                View Projects
                <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg  px-6 py-3 font-medium  border     border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400 hover:text-sky-400 transition"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-sky-500 to-blue-600 blur opacity-20"></div>
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
              <h3 className="mb-4 text-lg font-semibold text-sky-400">
                Tech Stack
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "React",
                  "JavaScript",
                  "Tailwind CSS",
                  "HTML",
                  "CSS",
                  "Git",
                  
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 px-4 py-1 text-sm text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-20 bg-white dark:bg-slate-950">
        <div className="mb-12 max-w-xl">
          <h2 className="mb-4 text-3xl font-bold">Featured Projects</h2>
          <p className="text-slate-400">
            A selection of projects that showcase my skills and experience.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/projects"
            className="inline-block rounded-lg border border-slate-700 px-6 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-sky-400 hover:text-sky-400 transition"
          >
            View All Projects
          </a>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
};

export default Home;
