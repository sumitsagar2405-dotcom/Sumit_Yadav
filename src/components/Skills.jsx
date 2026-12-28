import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[#F4F1EC]/10 bg-[#17171B]/45 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-12">
          <h2
            id="skills-heading"
            className="font-display text-4xl tracking-wide text-[#F4F1EC] uppercase sm:text-5xl"
          >
            {skills.heading}
          </h2>
          <div className="mt-4 h-0.5 w-12 bg-[#D7141A]" aria-hidden="true" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group) => (
            <div
              key={group.category}
              className="border border-[#F4F1EC]/12 bg-[#0B0B0D] p-6"
            >
              <h3 className="font-mono text-xs font-semibold tracking-widest text-[#D7141A] uppercase">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, index) => (
                  <li
                    key={skill}
                    className="project-tech-tag skills-tech-tag px-4 py-2 font-mono text-sm font-semibold" style={{ '--tag-index': index }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
