"use client";

// 빈티지 고무도장 — 아치형 글자 + 기울어진 띠 + 갈라진 잉크
// CSS로는 아치와 거친 질감이 안 나와서 SVG로 그린다.
export default function Stamp({ size = 83 }) {
  return (
    <svg
      className="stamp-svg"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="관람 완료"
    >
      <defs>
        {/* 잉크가 고르게 안 묻은 가장자리 */}
        <filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.08"
            numOctaves="4"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* 도장이 눌리며 생기는 얼룩 — 일부를 지운다 */}
        <filter id="patchy" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" />
          <feColorMatrix type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.15 1.02" />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>

        <path id="arcTop" d="M 100,100 m -74,0 a 74,74 0 0 1 148,0" fill="none" />
        <path id="arcBottom" d="M 100,100 m -62,0 a 62,62 0 0 0 124,0" fill="none" />
      </defs>

      <g filter="url(#ink)" fill="none" stroke="currentColor">
        {/* 이중 링 */}
        <circle cx="100" cy="100" r="94" strokeWidth="7" />
        <circle cx="100" cy="100" r="81" strokeWidth="2.5" />

        {/* 아치 글자 */}
        <text
          fill="currentColor"
          stroke="none"
          fontSize="19"
          fontWeight="700"
          letterSpacing="4"
          textAnchor="middle"
          fontFamily="'DM Mono', monospace"
        >
          <textPath href="#arcTop" startOffset="50%">
            OFFICIALLY VIEWED
          </textPath>
        </text>
        <text
          fill="currentColor"
          stroke="none"
          fontSize="17"
          fontWeight="700"
          letterSpacing="7"
          textAnchor="middle"
          fontFamily="'DM Mono', monospace"
        >
          <textPath href="#arcBottom" startOffset="50%">
            수호배역
          </textPath>
        </text>

        {/* 가운데 기울어진 띠 — 흰 글자를 파낸다 */}
        <g transform="rotate(-12 100 100)">
          <rect
            x="12"
            y="80"
            width="176"
            height="42"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="3"
          />
          <text
            x="100"
            y="101"
            fill="var(--ivory, #F2EDE3)"
            stroke="none"
            fontSize="30"
            fontWeight="700"
            letterSpacing="4"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'Gowun Batang', serif"
          >
            관람 완료
          </text>
        </g>
      </g>

      {/* 도장이 덜 눌린 자리 — 위 그림을 부분적으로 지운다 */}
      <g filter="url(#patchy)" opacity="0.5">
        <circle cx="100" cy="100" r="99" fill="var(--ivory, #F2EDE3)" />
      </g>
    </svg>
  );
}
