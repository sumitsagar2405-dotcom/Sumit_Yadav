import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#F4F1EC]/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="about-heading"
              className="font-display text-4xl tracking-wide text-[#F4F1EC] uppercase sm:text-5xl"
            >
              {about.heading}
            </h2>
            <div className="mt-4 h-0.5 w-12 bg-[#D7141A]" aria-hidden="true" />
          </div>

          <div className="space-y-8 lg:col-span-8">
            <p className="max-w-2xl text-lg leading-relaxed text-[#F4F1EC]/90 sm:text-xl">
              {about.bio}
            </p>

            <div className="grid gap-6 border-t border-[#F4F1EC]/10 pt-8 sm:grid-cols-2">
              <div className="border-l-2 border-[#D7141A] pl-4">
                <p className="font-mono text-xs tracking-wider text-[#A8A5A0] uppercase">
                  Leadership
                </p>
                <p className="mt-1.5 text-base font-medium text-[#F4F1EC]">
                  {about.role}
                </p>
              </div>

              <div className="border-l-2 border-[#7A0C10] pl-4">
                <p className="font-mono text-xs tracking-wider text-[#A8A5A0] uppercase">
                  Languages spoken
                </p>
                <p className="mt-1.5 text-base font-medium text-[#F4F1EC]">
                  {about.languages.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
