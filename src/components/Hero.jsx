import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center px-6">

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-6xl font-bold mb-4">
                    Hi, I'm Aatish 👋
                </h1>

                <TypeAnimation
                    sequence={[
                        "Software Engineer",
                        2000,
                        "Java Developer",
                        2000,
                        "MERN Stack Developer",
                        2000,
                        "DSA Enthusiast",
                        2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="text-sky-400 text-2xl font-semibold"
                />

                <p className="max-w-xl text-gray-300">
                    Building scalable web applications with Java,
                    React, Node.js and MongoDB.
                </p>

                <div className="mt-8 flex gap-4">
                    <a
                        href="#projects"
                        className="bg-sky-500 px-6 py-3 rounded-lg"
                    >
                        View Projects
                    </a>

                    <a
                        href="https://aatish-portfolio.vercel.app/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border px-6 py-3 rounded-lg"
                    >
                        Resume
                    </a>

                    <a
                        href="https://aatish-portfolio.vercel.app/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-violet-600 px-6 py-3 rounded-lg"
                    >
                        Download Resume
                    </a>
                </div>
            </motion.div>

        </section>
    );
}