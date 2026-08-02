export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="font-bold text-xl">
          Aatish Kumar Sharma
        </h1>

        <div className="space-x-6 hidden md:block">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}