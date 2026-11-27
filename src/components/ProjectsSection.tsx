import { highlightKeywords } from "@/lib/highlightKeywords";
import { projectCategories, projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 px-4 py-10 sm:px-5 sm:py-12 md:scroll-mt-28"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          Projects
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Selected work in machine learning, intelligent systems, and software
          engineering—from NLP and computer vision to planning simulators.
        </p>

        <div className="mt-8 space-y-10">
          {projectCategories.map((category) => {
            const categoryProjects = projects.filter(
              (project) => project.category === category,
            );
            if (categoryProjects.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {category}
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {categoryProjects.map((project) => (
                    <li
                      key={project.name}
                      className="group flex flex-col rounded-3xl border border-white/10 bg-[var(--surface)]/90 p-6 transition hover:border-[var(--accent)]/35 hover:shadow-lg hover:shadow-[var(--accent)]/5 sm:p-7"
                    >
                      <h4 className="text-base font-semibold text-white sm:text-lg">
                        {project.name}
                      </h4>
                      <ul
                        className="mt-3 flex flex-wrap gap-2"
                        aria-label="Core technologies"
                      >
                        {project.tech.map((label) => (
                          <li key={label}>
                            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-zinc-300 sm:text-xs">
                              {label}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {"metrics" in project ? (
                        <dl className="mt-4 grid grid-cols-2 gap-2">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.07] px-3 py-2.5"
                            >
                              <dt className="sr-only">{metric.label}</dt>
                              <dd className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--accent)] sm:text-2xl">
                                {metric.value}
                              </dd>
                              <dd className="mt-0.5 text-xs text-zinc-400">
                                {metric.label}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                        {highlightKeywords(
                          project.description,
                          project.keywords,
                        )}
                      </p>
                      {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--accent)] underline-offset-4 transition hover:underline"
                      >
                        View on GitHub
                        <span aria-hidden className="text-xs opacity-80">
                          ↗
                        </span>
                      </a>
                      ) : null}
                      <span
                        className="mt-4 inline-block h-0.5 w-8 rounded-full bg-[var(--accent)]/60 transition group-hover:w-12"
                        aria-hidden
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
