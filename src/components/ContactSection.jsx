import { Mail, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-20 bg-white dark:bg-slate-950"
    >
      <div className="grid gap-12 md:grid-cols-2">
        {/* Left Content */}
        <div>
          <h2 className="mb-4 text-3xl font-bold">Get In Touch</h2>

          <p className="mb-8 max-w-md text-slate-600 dark:text-slate-400">
            I’m currently open to new opportunities and collaborations. Feel
            free to reach out if you want to work together or just say hello.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:your@email.com"
              className="flex items-center gap-3 text-slate-600 dark:text-slate-400 transition"
            >
              <Mail size={18} />
              your@email.com
            </a>

            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="flex items-center gap-3 text-slate-600 dark:text-slate-400 transition"
            >
              <Github size={18} />
              github.com/yourusername
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="flex items-center gap-3 text-slate-600 dark:text-slate-400 transition"
            >
              <Linkedin size={18} />
              linkedin.com/in/yourusername
            </a>
          </div>
        </div>

        {/* Right Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-xl p-8  border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <div className="mb-4">
            <label className="mb-2 block text-sm text-slate-900 dark:text-white">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-4 py-2  text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm text-slate-900 dark:text-white">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-4 py-2  text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm text-slate-900 dark:text-white">Message</label>
            <textarea
              rows="4"
              placeholder="Your message"
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-4 py-2  text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg  bg-sky-500 text-white hover:bg-sky-400 px-6 py-3 font-medium transition"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
