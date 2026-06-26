export default function Logo({
  className = "",
  white = true,
}: {
  className?: string;
  white?: boolean;
}) {
  const c = white ? "#FFFFFF" : "#0D1B38";
  return (
    <svg
      viewBox="0 0 200 65"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Padel Jogja"
      fill="none"
    >
      {/* Bird / wings icon */}
      <path
        d="M32 6 C22 6 14 13 12 23 L20 17 L31 29 L32 28 L33 29 L44 17 L52 23 C50 13 42 6 32 6 Z"
        fill={c}
      />
      <rect x="29" y="28" width="6" height="20" rx="3" fill={c} />
      {/* Wordmark */}
      <text
        x="72"
        y="46"
        fontFamily="var(--font-bebas-neue), serif"
        fontSize="38"
        letterSpacing="3"
        fill={c}
      >
        THE PADEL
      </text>
    </svg>
  );
}
