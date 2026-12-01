export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden bg-background pointer-events-none"
    >
      {/* Subtle orange & secondary ambient radial glows */}
      <div className="hidden sm:block absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-gradient-to-br from-primary-500/20 via-primary-700/10 to-transparent rounded-full blur-3xl opacity-75" />
      <div className="hidden sm:block absolute bottom-0 right-0 w-[560px] h-[460px] bg-gradient-to-tl from-secondary-500/15 via-secondary-700/10 to-transparent rounded-full blur-3xl opacity-55" />
      <div className="hidden sm:block absolute top-1/3 left-0 w-[400px] h-[400px] bg-gradient-to-r from-primary-700/15 to-transparent rounded-full blur-2xl opacity-45" />

      {/* Lightweight pure-SVG perspective wireframe grid (replaces ~760 KB Three.js/WebGL bundle) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="cinerename-hero-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#F97316"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cinerename-hero-grid)" />
      </svg>
    </div>
  );
}
