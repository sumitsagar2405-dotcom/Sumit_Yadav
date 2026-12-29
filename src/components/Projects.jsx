import { ArrowUpRight, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const featuredProjects = projects.items.filter((p) => p.featured);
  const secondaryProjects = projects.items.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#F4F1EC]/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-12">
          <h2
            id="projects-heading"
            className="font-display text-4xl tracking-wide text-[#F4F1EC] uppercase sm:text-5xl"
          >
            {projects.heading}
          </h2>
          <div className="mt-4 h-0.5 w-12 bg-[#D7141A]" aria-hidden="true" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Featured / Full-Width Cards: Contract Analyzer & AI Receptionist */}
          {featuredProjects.map((featuredProject) => (
            <article
              key={featuredProject.id}
              className="border border-[#D7141A]/50 bg-[#17171B] p-7 sm:p-10 lg:col-span-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-3xl tracking-wide text-[#F4F1EC] uppercase sm:text-4xl">
                    {featuredProject.title}
                  </h3>
                  <span className="border border-[#D7141A] bg-[#D7141A] px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-[#F4F1EC] uppercase">
                    {featuredProject.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {featuredProject.websiteUrl && (
                    <a
                      href={featuredProject.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-tag project-action-website"
                    >
                      View website
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {featuredProject.codeLabel &&
                    (featuredProject.codeUrl ? (
                      <a
                        href={featuredProject.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action-tag project-action-github"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        {featuredProject.codeLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-[#F4F1EC]/15 bg-[#0B0B0D] px-4 py-2 font-mono text-xs text-[#A8A5A0]">
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        {featuredProject.codeLabel}
                      </span>
                    ))}
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F1EC]/90 sm:text-lg">
                {featuredProject.description}
              </p>

              {featuredProject.tech.length > 0 && (
                <ul
                  aria-label="Technologies used"
                  className="mt-7 flex flex-wrap gap-2"
                >
                  {featuredProject.tech.map((item, index) => (
                    <li
                      key={item}
                      className="project-tech-tag px-4 py-2 font-mono text-sm font-semibold"
                      style={{ '--tag-index': index }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {featuredProject.note && (
                <p className="mt-6 border-t border-[#F4F1EC]/10 pt-4 font-mono text-xs text-[#A8A5A0]">
                  {featuredProject.note}
                </p>
              )}
            </article>
          ))}

          {/* Secondary Cards: AI Receptionist, Ceremony Look & Gym Buddy */}
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between border bg-[#17171B]/65 p-6 sm:p-8 ${
                project.badge === 'Built'
                  ? 'border-[#D7141A]/40'
                  : 'border-[#F4F1EC]/12'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl tracking-wide text-[#F4F1EC] uppercase sm:text-3xl">
                      {project.title}
                    </h3>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-xs tracking-wider uppercase ${
                        project.badge === 'Built'
                          ? 'border-[#D7141A] bg-[#D7141A] font-semibold text-[#F4F1EC]'
                          : 'border-[#F4F1EC]/20 bg-[#0B0B0D] text-[#A8A5A0]'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#A8A5A0]">
                  {project.description}
                </p>

                {project.tech && project.tech.length > 0 && (
                  <ul
                    aria-label="Technologies and capabilities"
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.tech.map((item, index) => (
                      <li
                        key={item}
                        className="project-tech-tag px-3 py-1.5 font-mono text-xs font-semibold"
                        style={{ '--tag-index': index }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {(project.websiteUrl || project.codeUrl || project.codeLabel) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F4F1EC]/10 pt-5">
                  {project.websiteUrl && (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-tag project-action-website"
                    >
                      View website
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.codeLabel &&
                    (project.codeUrl ? (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action-tag project-action-github"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        {project.codeLabel}
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-[#F4F1EC]/15 bg-[#0B0B0D] px-4 py-2 font-mono text-xs text-[#A8A5A0]">
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        {project.codeLabel}
                      </span>
                    ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
