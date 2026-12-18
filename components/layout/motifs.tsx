export function SiteMark() {
  return (
    <svg aria-hidden="true" className="site-mark" viewBox="0 0 80 80" fill="none">
      <g fill="currentColor">
        <path d="M4 23C16 23 28 28 34 35L32 41C25 35 18 32 11 31v25c10 .5 21 4 29 12 8-8 19-11.5 29-12V31c-7 1-14 4-21 10l-2-6C52 28 64 23 76 23v39c-13 0-26 4.5-36 14C30 66.5 17 62 4 62Z" />
        <path d="M16 40c4 1 9 3 15 7l1 7q-9-7-16-8zM64 40c-4 1-9 3-15 7l-1 7q9-7 16-8z" />
        <path d="M38 14q8 8 4 19c-4 10-6 16 3 25l-4 4c-13-11-11-20-6-31q3-8-1-14z" />
        <path d="M23 14q3 3 6 11l-6-2q-4-7-4-12zM55 14q-1 5-5 13l6-3q4-8 3-13z" />
      </g>
      <circle cx="39" cy="7" r="5.1" fill="#b84c3e" />
    </svg>
  );
}

export function River() {
  return (
    <svg
      aria-hidden="true"
      className="river"
      viewBox="0 0 1600 90"
      width="100%"
      preserveAspectRatio="none"
    >
      <path
        fill="var(--color-surface)"
        d="M-10 11C163 9 272 57 498 35S761 34 922 36 1071 13 1249 24 1431 58 1610 8V95H-10Z"
      />
      <path
        fill="#ebd9d6"
        d="M-10 20C162 22 373 76 568 41Q694 23 813 43Q991 64 1138 39T1365 31Q1510 56 1610 17V95H-10Z"
      />
      <path
        fill="var(--color-surface)"
        d="M-10 34C212 34 333 73 529 50S779 41 936 49 1126 20 1304 44 1464 52 1610 24V95H-10Z"
      />
      <g fill="none" stroke="#ac5860" strokeWidth="1.5">
        <path d="M-5 19Q97 20 227 41T525 45C625 32 672 29 743 43M856 43C950 56 1009 56 1126 32S1423 86 1605 16" />
        <path
          d="M-5 26C134 27 176 48 260 54M464 58C567 54 642 25 728 50M880 54C968 68 1042 54 1097 43M1313 43C1419 60 1487 67 1605 26"
          opacity=".63"
        />
      </g>
      <path
        fill="#b06467"
        d="M568 57q52-14 73-6-39 0-73 6M721 55q-28-10-47-3 27-1 47 3M964 66q63-6 75-4-44 6-75 4M139 54q26-1 66 8-46-5-66-8M1140 45q29-11 64-8-39 2-64 8"
      />
    </svg>
  );
}

export function Field() {
  return (
    <svg aria-hidden="true" width="100%" viewBox="0 0 1600 200" fill="none" preserveAspectRatio="none">
      <defs>
        <g
          id="rice"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.9"
        >
          <path d="M5-1Q2-42-7-78C-12-99-31-110-48-92M-8-80Q-28-118-60-73M-8-77Q-36-99-53-53M-6-76Q-27-120-55-92M0-31Q-10-57-34-61Q-6-46 1-19M1-29Q5-53 30-65Q12-54 3-16" />
          <path
            d="M-59-92l4-5m-5 15 4-5m-9 13 3-4m-3 12 2-3m-10 8 2-3m14 6 1-4m7 12 1-6m0-9 4-7m0 14 2-6m-2-21 4-4m-10 11 4-4m-1-14 2-5m-11 2 5-6m33 10-3-4m-8 5-2-5m-7 2-2-5"
            strokeWidth="4"
          />
        </g>
        <g id="oak" stroke="currentColor" strokeLinecap="round" strokeWidth="3.6" strokeLinejoin="round">
          <path d="M2 0Q-3-53 0-105M1-62Q32-80 41-106M-1-51Q-32-72-42-91M-1-23L-36-5M1-25L34-8M-41-89C-75-93-57-129-39-118Q-22-105-41-89ZM41-105Q13-126 37-136C54-144 66-120 41-105ZM0-102Q-28-121-6-145C14-145 23-118 0-102Z" />
        </g>
      </defs>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="2.5">
          <path d="M-5 145Q93 90 188 132T351 140T511 146Q595 182 714 170T909 173T1116 146T1283 156Q1345 175 1430 144T1603 146" />
          <path d="M-1 160Q62 125 177 155T375 169Q428 157 497 161M932 184Q1026 180 1120 162T1305 181M1382 176Q1516 130 1605 169" />
          <path d="M251 143Q319 82 355 38Q360 33 379 69L414 123M311 140Q335 112 357 86M380 135Q412 89 432 78Q440 71 459 96L507 144M458 132Q494 59 509 65T538 89Q544 105 566 124" />
          <path d="M298 146L388 194M362 141L457 199M428 135L522 198M475 147L574 200M276 180Q370 174 466 157M331 195L523 173" />
          <path d="M592 166Q692 152 737 164M960 157Q1047 166 1094 141M1434 118q75-57 104-51t72 38M1131 148Q1188 65 1215 104Q1245 144 1283 153M1090 154Q1105 131 1144 119" />
          <path d="M6 188Q73 147 137 171T230 185M30 190Q113 164 128 181M1303 165q57-9 123-12t130 12M1324 176Q1412 182 1459 167M1399 194Q1519 146 1602 194" />
        </g>
        <path
          strokeWidth="3.5"
          d="M235 25C277 21 276 81 234 76 198 86 193 26 235 25ZM217 53Q234 55 250 50"
        />
        <g strokeWidth="2.8">
          <path d="M51 42q14-6 21 3 4-10 17-10M510 31q13-2 23 7 1-9 17-14M1100 71q18-5 27 7 7-14 23-15M1171 43q10-4 22 6 3-11 18-13" />
        </g>
      </g>
      <use href="#oak" transform="translate(142 130) scale(.75)" />
      <use href="#oak" transform="translate(51 131) scale(-.42 .42)" />
      <use href="#rice" transform="translate(1313 161) scale(.83)" />
      <use href="#rice" transform="translate(1391 160) scale(1.17)" />
      <use href="#rice" transform="translate(1466 148) scale(.9)" />
      <use href="#rice" transform="translate(1534 145) scale(-.69 .69)" />
      <path
        fill="currentColor"
        d="M610 175Q774 143 895 169Q952 181 1007 172Q912 179 884 169Q774 151 610 175Z"
      />
    </svg>
  );
}

export function Stream() {
  return (
    <svg aria-hidden="true" className="wave" viewBox="0 0 720 25" preserveAspectRatio="none" fill="none">
      <path d="M0 5 Q90 25 186 14 T370 13 T524 10 T720 4" stroke="#e8d4d2" strokeWidth="5" />
      <path
        d="M0 5 Q90 25 186 14 T370 13 T524 10 T720 4 M35 16 Q79 25 140 20 M260 3 Q294 1 320 6 M490 21 Q510 17 558 15"
        stroke="#a65961"
        strokeWidth=".9"
      />
    </svg>
  );
}
