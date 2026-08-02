import {GitHubCalendar} from "react-github-calendar";

export default function Github() {
  return (
    <section className="py-24">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          GitHub Activity
        </h2>

        <div className="glass p-6 rounded-2xl">
          <GitHubCalendar
            username="aatishsharma441"
          />
        </div>

      </div>

    </section>
  );
}