export default function Stats() {
  const stats = [
    ["180+", "LeetCode"],
    ["3+", "Projects"],
    ["Java", "Primary Language"],
    ["2027", "Graduate"],
  ];

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-6">

        {stats.map(([num, label]) => (
          <div
            key={label}
            className="glass rounded-xl p-6 text-center"
          >
            <h3 className="text-4xl font-bold text-sky-400">
              {num}
            </h3>

            <p className="text-gray-300">
              {label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}