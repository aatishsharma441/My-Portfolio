export default function Timeline() {
  const data = [
    {
      year: "2023",
      title: "Started B.Tech CSE",
    },
    {
      year: "2024",
      title: "Started MERN Development",
    },
    {
      year: "2025",
      title: "Built Full Stack Projects",
    },
    {
      year: "2026",
      title: "Preparing for SDE Internships",
    },
  ];

  return (
    <section className="py-24">

      <div className="max-w-4xl mx-auto">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Journey
        </h2>

        {data.map((item) => (
          <div
            key={item.year}
            className="border-l-2 border-sky-500 pl-6 mb-8"
          >
            <h3 className="text-sky-400">
              {item.year}
            </h3>

            <p>{item.title}</p>
          </div>
        ))}

      </div>

    </section>
  );
}