const Logo = ({ size = 32, showText = true, className = "", textClass = "" }) => {
  const markSize = size;

  return (
    <div className={`flex items-center gap-2.5 select-none text-white ${className}`}>
      {/* ── Mark ── */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Briefcase body */}
        <rect
          x="4"
          y="14"
          width="32"
          height="20"
          rx="4"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          className="logo-path"
          style={{
            strokeDasharray: 108,
            "--path-length": 108,
            strokeDashoffset: 108,
            animation: "stroke-draw 600ms ease forwards",
          }}
        />
        {/* Briefcase handle */}
        <path
          d="M14 14V10a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          className="logo-path"
          style={{
            strokeDasharray: 32,
            "--path-length": 32,
            strokeDashoffset: 32,
            animation: "stroke-draw 600ms ease 100ms forwards",
          }}
        />
        {/* Forward arrow — teal accent */}
        <path
          d="M15 24h8m0 0l-3-3m3 3l-3 3"
          stroke="#14B8A6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="logo-path"
          style={{
            strokeDasharray: 24,
            "--path-length": 24,
            strokeDashoffset: 24,
            animation: "stroke-draw 600ms ease 200ms forwards",
          }}
        />
      </svg>

      {/* ── Wordmark ── */}
      {showText && (
        <span
          className={`font-bold tracking-tight leading-none text-white ${textClass}`}
          style={{ fontSize: markSize * 0.6, letterSpacing: "-0.02em" }}
        >
          HireFlow
        </span>
      )}
    </div>
  );
};

export default Logo;
