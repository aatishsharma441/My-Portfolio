import { motion } from "framer-motion";
const skills = [
  "Java",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "DSA",
  "DBMS",
  "OOP",
  "OS",
  "CN"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">

      <motion.div
        className="max-w-6xl mx-auto px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl font-bold mb-8">
          Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          {skills.map(skill => (
            <div
              key={skill}
              className="glass p-4 rounded-lg text-center"
            >
              {skill}
            </div>
          ))}

        </div>
      </motion.div>

    </section>
  );
}