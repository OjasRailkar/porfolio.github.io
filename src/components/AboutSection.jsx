import { skills } from "../data/skills";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/motion";


const AboutSection = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-20 bg-white dark:bg-slate-950"
    >
      <motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp} className="grid gap-12 md:grid-cols-2 items-start">
        
        {/* Left Content */}
        <div>
          <h2 className="mb-4 text-3xl font-bold">
            About Me
          </h2>

          <p className="mb-6  leading-relaxed text-slate-600 dark:text-slate-400">
            I’m a frontend developer with a strong focus on building clean,
            responsive, and user-friendly web applications. I enjoy turning
            complex problems into simple, intuitive interfaces using modern
            technologies.
          </p>

          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            My goal is to create high-quality digital experiences that are
            performant, accessible, and visually appealing.
          </p>
        </div>

        {/* Right Content */}
        <div className="space-y-6">
          
          {/* Skills */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-sky-400">
              Frontend
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-1 text-sm text-slate-600 dark:text-slate-300 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-sky-400">
              Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-1 text-sm text-slate-600 dark:text-slate-300 transition"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-sky-400">
              Fundamentals
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.basics.map((basic) => (
                <span
                  key={basic}
                  className="rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-1 text-sm text-slate-600 dark:text-slate-300 transition"
                >
                  {basic}
                </span>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
