import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';

const TOOL_POSITIONS = [
  { name: 'Claude', x: 430, y: 155, cx: 445, cy: 270 },
  { name: 'ChatGPT', x: 525, y: 112, cx: 495, cy: 235 },
  { name: 'DeepSeek', x: 595, y: 165, cx: 530, cy: 280 },
  { name: 'Antigravity', x: 840, y: 145, cx: 660, cy: 285 },
  { name: 'Codex', x: 880, y: 245, cx: 685, cy: 330 },
  { name: 'VS Code', x: 410, y: 265, cx: 435, cy: 335 },
];

const NEURON_NODES = [
  { id: 'n1', cx: 675, cy: 82, stamp: 'VERIFY', sx: 642, sy: 54 },
  { id: 'n2', cx: 706, cy: 66, stamp: 'REFINE', sx: 706, sy: 36 },
  { id: 'n3', cx: 737, cy: 84, stamp: 'APPROVE', sx: 768, sy: 54 },
  { id: 'n4', cx: 690, cy: 105 },
  { id: 'n5', cx: 722, cy: 105 },
];

export default function Hero({ onSelectInquiry }) {
  const containerRef = useRef(null);
  const { meta, ctas, heroAnimation } = portfolioData;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Entrance for left hero copy
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Thread draw-in from fingers to floating tool labels
      gsap.fromTo(
        '.hero-thread',
        { strokeDashoffset: 360 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );

      // Subtle float on tool labels
      gsap.to('.hero-tool-label', {
        y: -5,
        duration: 2.4,
        stagger: { each: 0.25, from: 'random' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Holographic scan ring pulse
      gsap.to('.holo-ring', {
        opacity: 0.9,
        scale: 1.03,
        transformOrigin: 'center center',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Work packets cycle: enter -> stamp VERIFY / REFINE / APPROVE -> exit as PUSH
      const packetTl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

      packetTl
        .set('.work-packet', { x: 0, y: 0, opacity: 0, scale: 0.7 })
        .set('.stamp-badge', { opacity: 0, scale: 0.85 })
        .set('.push-badge', { opacity: 0.35, x: 0 })
        .to('.work-packet', {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.12,
        })
        .to(
          '.work-packet',
          {
            x: 230,
            y: -305,
            duration: 1.15,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to('.stamp-badge', {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.18,
          ease: 'back.out(1.7)',
        })
        .to('.work-packet', {
          x: 390,
          y: -325,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power2.in',
        })
        .to(
          '.push-badge',
          {
            opacity: 1,
            x: 10,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.55'
        )
        .to('.stamp-badge', {
          opacity: 0,
          duration: 0.4,
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCtaClick = (inquiryType) => {
    onSelectInquiry(inquiryType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-[#0B0B0D] py-20 lg:min-h-[92vh]"
    >
      {/* Background photograph */}
      <img
        src={meta.heroImage}
        alt={meta.heroImageAlt}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-85 sm:object-right"
      />

      {/* Contrast scrims so text is always readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/85 to-[#0B0B0D]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/40"
      />

      {/* Cinematic SVG Animation Layer over the subject */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 560"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
      >
        <defs>
          <radialGradient id="holoGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D7141A" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#7A0C10" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0B0B0D" stopOpacity="0" />
          </radialGradient>
          <filter id="redGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle holographic aura above the head */}
        <circle cx="706" cy="88" r="88" fill="url(#holoGlow)" />

        {/* Clean holographic scan arc opening above the head */}
        <g className="holo-ring" opacity="0.78">
          <path
            d="M 644 114 A 64 64 0 0 1 768 114"
            fill="none"
            stroke="#D7141A"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <path
            d="M 658 106 A 48 48 0 0 1 754 106"
            fill="none"
            stroke="#F4F1EC"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line
            x1="648"
            y1="114"
            x2="764"
            y2="114"
            stroke="#D7141A"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
        </g>

        {/* Neural connections inside holographic scan */}
        <g stroke="#F4F1EC" strokeOpacity="0.38" strokeWidth="1">
          <line x1="675" y1="82" x2="706" y2="66" />
          <line x1="706" y1="66" x2="737" y2="84" />
          <line x1="675" y1="82" x2="690" y2="105" />
          <line x1="706" y1="66" x2="690" y2="105" />
          <line x1="706" y1="66" x2="722" y2="105" />
          <line x1="737" y1="84" x2="722" y2="105" />
          <line x1="690" y1="105" x2="722" y2="105" />
        </g>

        {/* Glowing neuron nodes */}
        {NEURON_NODES.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="4.5"
              fill="#D7141A"
              filter="url(#redGlow)"
            />
            <circle cx={node.cx} cy={node.cy} r="2" fill="#F4F1EC" />
          </g>
        ))}

        {/* Thin red light threads from keyboard/fingers to floating tool labels */}
        {TOOL_POSITIONS.map((tool) => (
          <g key={tool.name}>
            <path
              d={`M 465 398 Q ${tool.cx} ${tool.cy} ${tool.x} ${tool.y}`}
              fill="none"
              stroke="#D7141A"
              strokeWidth="1.2"
              strokeOpacity="0.72"
              strokeDasharray="360"
              className="hero-thread"
              filter="url(#redGlow)"
            />
            <g className="hero-tool-label">
              <circle cx={tool.x} cy={tool.y} r="3" fill="#D7141A" />
              <text
                x={tool.x + (tool.x > 650 ? 10 : -10)}
                y={tool.y + 4}
                textAnchor={tool.x > 650 ? 'start' : 'end'}
                fill="#F4F1EC"
                fontFamily="JetBrains Mono, monospace"
                fontSize="12"
                fontWeight="500"
                letterSpacing="0.06em"
              >
                {tool.name}
              </text>
            </g>
          </g>
        ))}

        {/* Work packets traveling from keyboard into neurons */}
        <g>
          <rect
            x="458"
            y="386"
            width="8"
            height="8"
            fill="#F4F1EC"
            stroke="#D7141A"
            strokeWidth="1.5"
            className="work-packet"
          />
          <rect
            x="472"
            y="392"
            width="8"
            height="8"
            fill="#D7141A"
            stroke="#F4F1EC"
            strokeWidth="1"
            className="work-packet"
          />
          <rect
            x="486"
            y="388"
            width="8"
            height="8"
            fill="#F4F1EC"
            stroke="#D7141A"
            strokeWidth="1.5"
            className="work-packet"
          />
        </g>

        {/* VERIFY / REFINE / APPROVE stamps */}
        {NEURON_NODES.filter((n) => n.stamp).map((n) => (
          <g key={n.stamp} className="stamp-badge">
            <rect
              x={n.sx - 28}
              y={n.sy - 11}
              width="56"
              height="18"
              rx="2"
              fill="#17171B"
              stroke="#D7141A"
              strokeWidth="1"
            />
            <text
              x={n.sx}
              y={n.sy + 2}
              textAnchor="middle"
              fill="#F4F1EC"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.08em"
            >
              {n.stamp}
            </text>
          </g>
        ))}

        {/* Output path labeled PUSH */}
        <path
          d="M 748 76 L 855 66"
          fill="none"
          stroke="#F4F1EC"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <g className="push-badge">
          <rect
            x="860"
            y="55"
            width="52"
            height="22"
            rx="2"
            fill="#D7141A"
          />
          <text
            x="886"
            y="70"
            textAnchor="middle"
            fill="#F4F1EC"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.1em"
          >
            {heroAnimation.outputLabel}
          </text>
        </g>
      </svg>

      {/* Left Column Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-10">
        <div className="max-w-xl">
          <p className="hero-stagger font-mono text-xs tracking-[0.2em] text-[#D7141A] uppercase sm:text-sm">
            {meta.title}
          </p>

          <h1 className="hero-stagger mt-3 font-display text-6xl leading-[0.94] tracking-wide text-[#F4F1EC] uppercase sm:text-7xl lg:text-8xl">
            {meta.name}
          </h1>

          <p className="hero-stagger mt-6 max-w-md text-lg leading-relaxed text-[#F4F1EC]/90 sm:text-xl">
            {meta.tagline}
          </p>

          {/* Dual-audience CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleCtaClick('hire')}
              className="cursor-pointer border border-[#D7141A] bg-[#D7141A] px-6 py-3.5 font-mono text-xs font-semibold tracking-widest text-[#F4F1EC] uppercase transition-colors duration-200 hover:bg-[#7A0C10] hover:border-[#7A0C10]"
            >
              {ctas.hireMe.label}
            </button>

            <button
              type="button"
              onClick={() => handleCtaClick('project')}
              className="cursor-pointer border border-[#F4F1EC]/30 bg-[#17171B]/85 px-6 py-3.5 font-mono text-xs font-semibold tracking-widest text-[#F4F1EC] uppercase transition-colors duration-200 hover:border-[#D7141A] hover:text-[#F4F1EC]"
            >
              {ctas.startProject.label}
            </button>
          </div>

          {/* Mobile-friendly static summary of orchestrated tools */}
          <div className="hero-stagger mt-10 flex flex-wrap gap-2 md:hidden">
            {heroAnimation.tools.map((tool) => (
              <span
                key={tool}
                className="border border-[#D7141A]/40 bg-[#17171B]/90 px-2.5 py-1 font-mono text-[11px] text-[#F4F1EC]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
