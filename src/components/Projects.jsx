import { motion } from "framer-motion";
const projects = [
  {
    title: "JobFlow AI",
    description:
      "Production-ready MERN SaaS application for managing job applications with analytics dashboard, JWT authentication, resume management, and Cloudinary integration.",
    tech: "React • Node.js • Express • MongoDB • JWT",
    github: "https://github.com/aatishsharma441/Job-application-Tracker/",
    demo: "#",
  },

  {
    title: "University Research Management System",
    description:
      "Role-based research management platform for publications, grants, patents, researcher profiles, and institutional workflows.",
    tech: "React • Redux Toolkit • Node.js • MongoDB",
    github: "https://github.com/aatishsharma441/University-Research-Management-System/npm run dev",
    demo: "#",
  },

  {
    title: "Online Exam System",
    description:
      "Secure MERN application featuring JWT authentication, OTP verification, role-based access, and automated result processing.",
    tech: "React • Express • MongoDB • JWT",
    github: "https://github.com/aatishsharma441/Online-Exam-system/",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">

      <motion.div
        className="max-w-6xl mx-auto px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl font-bold mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="glass p-6 rounded-2xl hover:scale-105 transition"
            >
              <h3 className="text-2xl font-bold mb-4 text-sky-400">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">
                {project.description}
              </p>

              <p className="text-sm text-violet-400 mb-6">
                {project.tech}
              </p>

              <div className="flex gap-3">

                <a
                  href={project.github}
                  target="_blank"
                  className="bg-sky-500 px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  className="border px-4 py-2 rounded-lg"
                >
                  Demo
                </a>

              </div>
            </div>
          ))}

        </div>

      </motion.div>

    </section>
  );
}