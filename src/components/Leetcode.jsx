export default function Leetcode() {
  return (
    <section className="py-24">

      <div className="max-w-5xl mx-auto px-6">

        <div className="glass rounded-3xl p-10 text-center">

          <h2 className="text-4xl font-bold mb-6">
            LeetCode Journey
          </h2>

          <div className="text-7xl font-bold text-sky-400 mb-4">
            180+
          </div>

          <p className="text-gray-300 text-lg">
            Problems Solved
          </p>

          <div className="grid md:grid-cols-4 gap-4 mt-10">

            <div className="glass p-4 rounded-xl">
              Arrays
            </div>

            <div className="glass p-4 rounded-xl">
              Trees
            </div>

            <div className="glass p-4 rounded-xl">
              Graphs
            </div>

            <div className="glass p-4 rounded-xl">
              Dynamic Programming
            </div>

          </div>

          <a
            href="https://leetcode.com/aatish_sharma/"
            target="_blank"
            className="inline-block mt-8 bg-sky-500 px-6 py-3 rounded-xl"
          >
            View LeetCode Profile
          </a>

        </div>

      </div>

    </section>
  );
}