import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function MultiAgentSystem() {
  const sectionRef = useRef(null);
  const { multiAgentSystem } = portfolioData;
  const [selectedId, setSelectedId] = useState('controller');

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      tl.from('.mas-node-me', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
      })
        .from('.mas-node-controller', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        })
        .from('.mas-agent-card', {
          y: 22,
          opacity: 0,
          duration: 0.45,
          stagger: 0.14,
          ease: 'power2.out',
        })
        .from('.mas-feedback-loop', {
          opacity: 0,
          y: 12,
          duration: 0.45,
          ease: 'power2.out',
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const allNodes = [
    {
      id: multiAgentSystem.rootNode.id,
      label: multiAgentSystem.rootNode.label,
      detail: multiAgentSystem.rootNode.detail,
    },
    {
      id: multiAgentSystem.controllerNode.id,
      label: multiAgentSystem.controllerNode.label,
      detail: multiAgentSystem.controllerNode.detail,
    },
    ...multiAgentSystem.agents.map((a) => ({
      id: a.id,
      label: `${a.step} ${a.name}`,
      detail: a.description,
    })),
  ];

  const activeNode =
    allNodes.find((n) => n.id === selectedId) || allNodes[1];

  return (
    <section
      id="system"
      ref={sectionRef}
      aria-labelledby="system-heading"
      className="border-t border-[#F4F1EC]/10 bg-[#17171B]/45 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="system-heading"
                className="font-display text-4xl tracking-wide text-[#F4F1EC] uppercase sm:text-5xl"
              >
                {multiAgentSystem.heading}
              </h2>
              <span className="border border-[#D7141A] bg-[#7A0C10]/40 px-3 py-1 font-mono text-xs tracking-wider text-[#F4F1EC] uppercase">
                {multiAgentSystem.badge}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-base text-[#A8A5A0]">
              {multiAgentSystem.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Diagram */}
        <div className="mt-12 space-y-6">
          {/* Tier 1: Me -> Controller Agent */}
          <div className="flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setSelectedId(multiAgentSystem.rootNode.id)}
              aria-pressed={selectedId === multiAgentSystem.rootNode.id}
              className={`mas-node-me w-full max-w-xs cursor-pointer border px-5 py-4 text-left transition-colors duration-200 ${
                selectedId === multiAgentSystem.rootNode.id
                  ? 'border-[#D7141A] bg-[#17171B]'
                  : 'border-[#F4F1EC]/15 bg-[#0B0B0D] hover:border-[#D7141A]/60'
              }`}
            >
              <span className="block font-mono text-[11px] tracking-widest text-[#D7141A] uppercase">
                Orchestrator
              </span>
              <span className="mt-1 block font-display text-2xl tracking-wide text-[#F4F1EC] uppercase">
                {multiAgentSystem.rootNode.label}
              </span>
            </button>

            <div className="flex flex-col items-center text-[#D7141A]" aria-hidden="true">
              <div className="h-5 w-px bg-[#D7141A]" />
              <ArrowDown className="h-4 w-4 -mt-1" />
            </div>

            <button
              type="button"
              onClick={() => setSelectedId(multiAgentSystem.controllerNode.id)}
              aria-pressed={selectedId === multiAgentSystem.controllerNode.id}
              className={`mas-node-controller w-full max-w-md cursor-pointer border px-6 py-4 text-left transition-colors duration-200 ${
                selectedId === multiAgentSystem.controllerNode.id
                  ? 'border-[#D7141A] bg-[#17171B]'
                  : 'border-[#F4F1EC]/15 bg-[#0B0B0D] hover:border-[#D7141A]/60'
              }`}
            >
              <span className="block font-mono text-[11px] tracking-widest text-[#D7141A] uppercase">
                Central Router
              </span>
              <span className="mt-1 block font-display text-2xl tracking-wide text-[#F4F1EC] uppercase">
                {multiAgentSystem.controllerNode.label}
              </span>
              <span className="mt-1.5 block text-sm text-[#A8A5A0]">
                {multiAgentSystem.controllerNode.detail}
              </span>
            </button>
          </div>

          {/* Connecting lines from Controller to 4 agents (desktop visual) */}
          <div className="hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 1000 44" className="h-11 w-full">
              <line x1="500" y1="0" x2="500" y2="20" stroke="#D7141A" strokeWidth="1.5" />
              <line x1="125" y1="20" x2="875" y2="20" stroke="#D7141A" strokeWidth="1.5" />
              <line x1="125" y1="20" x2="125" y2="44" stroke="#D7141A" strokeWidth="1.5" />
              <line x1="375" y1="20" x2="375" y2="44" stroke="#D7141A" strokeWidth="1.5" />
              <line x1="625" y1="20" x2="625" y2="44" stroke="#D7141A" strokeWidth="1.5" />
              <line x1="875" y1="20" x2="875" y2="44" stroke="#D7141A" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Tier 2: Four Specialized Agents */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {multiAgentSystem.agents.map((agent) => {
              const isSelected = selectedId === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedId(agent.id)}
                  aria-pressed={isSelected}
                  className={`mas-agent-card flex cursor-pointer flex-col justify-between border p-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#D7141A] bg-[#17171B]'
                      : 'border-[#F4F1EC]/15 bg-[#0B0B0D] hover:border-[#D7141A]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#D7141A]">
                        {agent.step}
                      </span>
                      {agent.id === 'verifier' && (
                        <RotateCcw
                          className="h-3.5 w-3.5 text-[#D7141A]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-2xl tracking-wide text-[#F4F1EC] uppercase">
                      {agent.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8A5A0]">
                      {agent.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback Arrow: Verifier -> Controller -> Agents */}
          <div className="mas-feedback-loop border border-[#D7141A]/40 bg-[#0B0B0D] p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D7141A] bg-[#7A0C10]/30 text-[#D7141A]">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-mono text-xs leading-relaxed text-[#F4F1EC] sm:text-sm">
                  {multiAgentSystem.feedbackLabel}
                </p>
              </div>
              <span className="font-mono text-[11px] tracking-wider text-[#A8A5A0] uppercase">
                Selected: <strong className="text-[#F4F1EC]">{activeNode.label}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
