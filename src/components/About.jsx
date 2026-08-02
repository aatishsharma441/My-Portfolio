import { motion } from "framer-motion";
export default function About() {
  return (
    <section id="about" className="py-24">

      <motion.div
        className="max-w-6xl mx-auto px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-300 leading-8">
          I am a Computer Science Engineering student
          at Jagannath University with strong interest
          in Software Engineering, Backend Development
          and Full Stack Web Applications.

          I have solved 180+ LeetCode problems and
          built multiple MERN Stack projects including
          JobFlow AI, URMS and Online Exam System.
        </p>

      </motion.div>
    </section>
  );
}