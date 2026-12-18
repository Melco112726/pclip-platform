export function Ponder() {
  return (
    <svg viewBox="0 0 144 130" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="peach" x1="0" x2=".25" y1="0" y2="1">
          <stop stopColor="#fff1a3" />
          <stop offset=".65" stopColor="#ffdb76" />
          <stop offset="1" stopColor="#ffba52" />
        </linearGradient>
      </defs>
      <g className="head" stroke="#6c411f" strokeWidth="3.3">
        <circle cx="73" cy="75" r="42" stroke="#fff" strokeWidth="10" fill="white" />
        <circle cx="73" cy="75" r="42" fill="url(#peach)" />
        <path d="M85 44q10 4 15 15" stroke="#fff9d1" strokeWidth="5" />
        <path d="M45 81q6-2 12 0m33-2q7-3 12-1" stroke="#ff9871" strokeWidth="7" />
        <path d="M47 61q5-5 12-5M84 55q8-4 13 3" strokeWidth="3.4" />
        <g className="blink" stroke="none">
          <g fill="#57351e">
            <ellipse cx="57" cy="72" rx="5.4" ry="7.4" />
            <ellipse cx="88" cy="69.5" rx="5.4" ry="7.4" />
          </g>
          <g fill="#fff">
            <circle cx="55.8" cy="69.4" r="2.3" />
            <circle cx="86.8" cy="67" r="2.3" />
          </g>
        </g>
        <path d="M64 93q6-9 15-4" strokeWidth="3.8" />
        <path d="M87 110q-7-2-6-12 1-13 7-12 5 1 4 9 9-1 9 6-1 11-14 9Z" fill="#ffe597" />
      </g>
      <g className="query" stroke="#984916" strokeWidth="6.6" transform="rotate(-14 25 27)">
        <path d="M14 23q0-11 12-11 12 0 11 11-1 6-8 9-5 2-5 7" />
        <circle cx="24" cy="50" r="3.9" stroke="none" fill="#984916" />
      </g>
    </svg>
  );
}
export function Joy() {
  return (
    <svg viewBox="0 0 144 130" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="dew" x1="0" x2=".25" y1=".05" y2="1">
          <stop stopColor="#9CE7F8" />
          <stop offset=".62" stopColor="#6DD5ED" />
          <stop offset="1" stopColor="#42B6DD" />
        </linearGradient>
      </defs>
      <g className="shine" fill="#ffc43e" stroke="#e8a321" strokeWidth="1.1">
        <path d="M24 27q3 12 13 14-10 2-13 14-2-12-13-14 11-2 13-14Z" />
        <path d="M115 12q1 12 12 14-11 2-12 14-3-12-12-14 9-2 12-14Z" />
      </g>
      <g className="shine delay" fill="#ff9960">
        <circle cx="43" cy="23" r="3.4" />
        <circle cx="122" cy="52" r="3.6" />
        <circle cx="19" cy="97" r="3.3" />
      </g>
      <g className="head" stroke="#13536c" strokeWidth="3.4">
        <path
          fill="#fff"
          stroke="white"
          strokeWidth="10"
          d="M70 14q4-5 9 2C91 31 115 51 115 76a42 42 0 0 1-84 0C31 54 57 31 70 14Z"
        />
        <path
          fill="url(#dew)"
          d="M70 14q4-5 9 2C91 31 115 51 115 76a42 42 0 0 1-84 0C31 54 57 31 70 14Z"
        />
        <path d="M48 59q4-9 13-18M45 67v1" stroke="white" opacity=".94" strokeWidth="5" />
        <g className="lift">
          <path
            d="M37 87C27 87 15 72 21 67q5-5 9 3l8 4M108 84c9-2 20-17 15-21q-4-4-10 4l-5 3"
            fill="#65d4ea"
          />
        </g>
        <g stroke="none" fill="#ff9893">
          <ellipse cx="49" cy="84" rx="7.1" ry="4.3" />
          <ellipse cx="97" cy="84" rx="7.1" ry="4.3" />
        </g>
        <path d="M49 75q6-11 13 0M84 75q6-11 13 0" strokeWidth="4.6" stroke="#153b52" />
        <path d="M60 84q13 3 26 0c-1 10-5 16-13 16s-12-6-13-16Z" fill="#20394c" stroke="#20394c" />
        <path d="M65 94q8-6 16 0-3 5-8 5t-8-5Z" fill="#ff9286" stroke="none" />
      </g>
    </svg>
  );
}
