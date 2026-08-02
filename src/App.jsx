import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Leetcode from "./components/Leetcode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Stats from "./components/Stats";
import Timeline from "./components/Timeline";
import Github from "./components/Github";
import ParticlesBackground from "./components/ParticlesBackground";
function App() {
  return (
    <>
      <ParticlesBackground />

      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Leetcode />
      <Github />
      <Timeline />
      <Contact />
      <Footer />
    </>
  );
}

export default App;