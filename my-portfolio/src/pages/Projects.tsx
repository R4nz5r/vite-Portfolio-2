import { projects } from "../assets";

const Projects = () => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="projects" className="py-8">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <p className="mt-2 text-slate-600">
          A few projects I've built recently. Click to view the live site or the
          repository.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                </div>
                <div className="text-sm text-slate-400">Web</div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <a
                  href={p.url}
                  className="text-sm underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                </a>
                <a
                  href={p.repo}
                  className="text-sm underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Repo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;
