import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/noto-sans-kr/900.css";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// "상담받아? 아니, 기부하는데?" 세로 광고
//  - 본편(14~18초 통화 장면 교체본) 650프레임, 3~8초 하단: 기부상담이용료 2만원
//  - 엔드카드: 하트가 차오르는 "마음 충전" 그래픽 + 문구 (원본의 연두색 배경 대신)
//  - 달 엔딩: 로고 부분까지만
const MAIN_FRAMES = 650;
const CARD_FRAMES = 96;
const MOON_FRAMES = 116;
export const CHARITY_FRAMES = MAIN_FRAMES + CARD_FRAMES + MOON_FRAMES;
const sans = "'Noto Sans KR', sans-serif";
const INK = "#5a2a3a";
const PINK = "#ff5c7a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HEART = "M50 88 C20 66 4 48 4 30 C4 16 15 6 28 6 C37 6 45 11 50 19 C55 11 63 6 72 6 C85 6 96 16 96 30 C96 48 80 66 50 88 Z";

const ChargeCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const level = interpolate(t, [0.2, 2.2], [0.04, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const full = t >= 2.2;
  const pop = spring({ frame: frame - Math.round(2.2 * fps), fps, config: { damping: 8, stiffness: 150 } });
  const beat = full ? 1 + 0.06 * pop + 0.02 * Math.sin((t - 2.2) * 9) : 1;
  const glow = full ? interpolate(t, [2.2, 2.6, 3.6], [0, 1, 0.6], clamp) : level * 0.35;
  const y = 88 - level * 84; // 하트 안 물결 높이
  const wave = (off: number) => {
    let d = `M -10 ${y}`;
    for (let x = -10; x <= 110; x += 5) d += ` L ${x} ${y + 1.6 * Math.sin(x / 9 + t * 5 + off)}`;
    return d + " L 110 100 L -10 100 Z";
  };
  const headO = interpolate(t, [0.5, 0.9], [0, 1], clamp);
  const subO = interpolate(t, [1.1, 1.5], [0, 1], clamp);
  const fadeIn = interpolate(t, [0, 0.25], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #fff3e6 0%, #ffe1dc 55%, #ffd0d6 100%)", opacity: fadeIn }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 33%, rgba(255,255,255,${0.55 + 0.35 * glow}) 0%, rgba(255,255,255,0) 46%)` }} />
      {Array.from({ length: 26 }).map((_, i) => {
        const sx = random(`x${i}`) * 1080;
        const sp = 0.25 + random(`s${i}`) * 0.5;
        const ph = random(`p${i}`);
        const prog = (t * sp + ph) % 1;
        const size = 14 + random(`z${i}`) * 26;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: sx + 30 * Math.sin(t * 2 + i),
              top: 1920 - prog * 2100,
              fontSize: size,
              color: i % 3 === 0 ? "#ffb347" : PINK,
              opacity: 0.55 * Math.sin(prog * Math.PI),
            }}
          >
            {i % 3 === 0 ? "✦" : "♥"}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center" }}>
        <svg width={520} height={520} viewBox="0 0 100 100" style={{ transform: `scale(${beat})`, filter: `drop-shadow(0 0 ${50 * glow}px rgba(255,92,122,0.8))` }}>
          <defs>
            <clipPath id="heartClip">
              <path d={HEART} />
            </clipPath>
            <linearGradient id="fillG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff8fa3" />
              <stop offset="1" stopColor="#ff4d6d" />
            </linearGradient>
          </defs>
          <path d={HEART} fill="rgba(255,255,255,0.75)" />
          <g clipPath="url(#heartClip)">
            <path d={wave(2)} fill="#ffb3c1" />
            <path d={wave(0)} fill="url(#fillG)" />
          </g>
          <path d={HEART} fill="none" stroke="#ff4d6d" strokeWidth={3} strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 510, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 64, color: level > 0.55 ? "white" : PINK, textShadow: level > 0.55 ? "0 2px 8px rgba(160,30,60,0.5)" : "none" }}>
        {full ? "100%" : `${Math.round(level * 100)}%`}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", opacity: headO, fontFamily: sans, fontWeight: 900, fontSize: 92, lineHeight: 1.35, color: INK, letterSpacing: -1.5 }}>
        기부하러 왔다가,
        <br />내 마음 <span style={{ color: "#ff4d6d" }}>충전</span>하고 갑니다
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, textAlign: "center", opacity: subO, fontFamily: sans, fontWeight: 700, fontSize: 46, lineHeight: 1.5, color: INK, letterSpacing: -0.5 }}>
        나누고 충전하는 <span style={{ fontWeight: 900 }}>사주천궁 기부상담</span>
        <br />
        <span style={{ fontSize: 40, opacity: 0.85 }}>월 1회 · 최대 15분</span>
      </div>
    </AbsoluteFill>
  );
};

const MoonEnding: React.FC = () => {
  const src = staticFile("endcard/ending-logo-notice.mp4");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1024" }}>
      <OffthreadVideo src={src} muted endAt={MOON_FRAMES} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.6)", transform: "scale(1.15)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <OffthreadVideo
          src={src}
          endAt={MOON_FRAMES}
          volume={(f) => interpolate(f, [MOON_FRAMES - 10, MOON_FRAMES - 1], [1, 0], clamp)}
          style={{ width: 1080, height: 607.5, boxShadow: "0 0 80px rgba(0,0,0,0.55)" }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const feeO = interpolate(t, [3.0, 3.3, 7.7, 8.0], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile("charity/main.mp4")} style={{ width: "100%", height: "100%" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250, opacity: feeO }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 58, color: "white", padding: "16px 40px", borderRadius: 20, backgroundColor: "rgba(0,0,0,0.55)", textShadow: "0 2px 6px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>
          기부상담이용료 <span style={{ color: "#ffe27a" }}>2만원</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CharityAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={MAIN_FRAMES}>
      <Main />
    </Sequence>
    <Sequence from={MAIN_FRAMES} durationInFrames={CARD_FRAMES}>
      <ChargeCard />
      <Audio src={staticFile("charity/main.mp4")} startFrom={MAIN_FRAMES} endAt={MAIN_FRAMES + 71} />
    </Sequence>
    <Sequence from={MAIN_FRAMES + CARD_FRAMES}>
      <MoonEnding />
    </Sequence>
  </AbsoluteFill>
);
