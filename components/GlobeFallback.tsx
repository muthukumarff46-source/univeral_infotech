export default function GlobeFallback() {
  return (
    <div
      className="relative flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[360px] lg:max-w-[480px]"
      role="img"
      aria-label="Global IT and BPO connectivity network linking India, US, UK, Australia, and UAE"
    >
      {/* Soft radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-radial from-sky/35 via-royal/25 to-transparent blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,168,255,0.34) 0%, rgba(11,79,216,0.22) 48%, rgba(5,14,46,0) 75%)",
        }}
      />

      <svg
        viewBox="0 0 420 420"
        className="relative h-full w-full drop-shadow-[0_0_35px_rgba(0,168,255,0.28)]"
        fill="none"
      >
        <defs>
          <radialGradient id="globeSphere" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#1D7AFC" />
            <stop offset="55%" stopColor="#0B4FD8" />
            <stop offset="100%" stopColor="#05133B" />
          </radialGradient>
          <linearGradient id="orbitRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A8FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0B4FD8" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Core Sphere */}
        <circle
          cx="210"
          cy="210"
          r="132"
          fill="url(#globeSphere)"
          stroke="#00A8FF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Latitude & Longitude Grid */}
        <ellipse
          cx="210"
          cy="210"
          rx="132"
          ry="46"
          stroke="#66CCFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="132"
          ry="92"
          stroke="#66CCFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="54"
          ry="132"
          stroke="#66CCFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="102"
          ry="132"
          stroke="#66CCFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* Two Glowing Orbit Rings inspired by logo */}
        <ellipse
          cx="210"
          cy="210"
          rx="184"
          ry="56"
          transform="rotate(-18 210 210)"
          stroke="url(#orbitRing)"
          strokeWidth="2"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="172"
          ry="48"
          transform="rotate(24 210 210)"
          stroke="url(#orbitRing)"
          strokeOpacity="0.7"
          strokeWidth="1.6"
        />

        {/* Connection Arcs: India -> US, UK, UAE, Australia */}
        <path
          d="M242 204 Q175 130 124 176"
          stroke="#7FE3FF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M242 204 Q205 142 178 154"
          stroke="#7FE3FF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M242 204 Q226 190 214 198"
          stroke="#7FE3FF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M242 204 Q282 225 292 262"
          stroke="#7FE3FF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Glowing Hub Markers */}
        <circle cx="242" cy="204" r="6" fill="#FFFFFF" />
        <circle cx="242" cy="204" r="12" fill="#00A8FF" fillOpacity="0.32" />
        <circle cx="124" cy="176" r="4.5" fill="#7FE3FF" />
        <circle cx="178" cy="154" r="4.5" fill="#7FE3FF" />
        <circle cx="214" cy="198" r="4.5" fill="#7FE3FF" />
        <circle cx="292" cy="262" r="4.5" fill="#7FE3FF" />
      </svg>
    </div>
  );
}
