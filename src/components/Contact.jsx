import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <motion.div
        className="max-w-5xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl font-bold mb-8">
          Let's Connect
        </h2>

        <p className="text-gray-300 mb-10">
          Open to Software Engineering,
          Full Stack Development and Internship
          Opportunities.
        </p>

        <div className="flex justify-center gap-8 text-4xl">

          <a
            href="https://github.com/aatishsharma441"
            target="_blank"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/aatishkumarsharma/"
            target="_blank"
          >
            <FaLinkedin />
          </a>
          
          <a
            href="mailto:aatishnke456@gmail.com"
          >
            <FaEnvelope />
          </a>

        </div>
      </motion.div>

    </section>
  );
}