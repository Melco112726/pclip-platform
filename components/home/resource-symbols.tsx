export function ResourceSymbol({ index }: { index: number }) {
  return (
    <span className={"ink-icon tone-" + index}>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="2.1"
      >
        {
          [
            <g key="0">
              <path
                d="M20 3C17 10 11 16 11 22a9 9 0 0 0 18 0C29 16 23 9 20 3Z"
                fill="currentColor"
                stroke="none"
              />
              <path d="M15 21q0 5 5 6" stroke="white" />
              <path d="M10 30c-9 2-9 7 10 7s19-5 10-7" />
            </g>,
            <g key="1">
              <path d="M20 33Q13 28 3 29V7Q13 6 20 11Q27 6 37 7V29Q27 28 20 33ZM20 11V33" />
              <path d="M7 13q5-.3 9 2M7 18q5-.3 9 2M24 15q4-2.3 9-2M24 20q4-2.3 9-2" />
            </g>,
            <g key="2">
              <rect x="4" y="8" width="20" height="26" rx="1.8" transform="rotate(-14 14 21)" />
              <rect
                x="16"
                y="4"
                width="19"
                height="26"
                rx="1.8"
                fill="white"
                transform="rotate(10 25 17)"
              />
              <g transform="rotate(10 25 17)">
                <path d="M25 9q-3 4 0 8t0 8M20 11v4M30 19v4M30 12v3M20 19v3" />
              </g>
            </g>,
          ][index]
        }
      </svg>
    </span>
  );
}
