import "@fontsource/noto-serif-kr/600.css";
import "@fontsource/noto-sans-kr/700.css";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// 사주천궁 광고 끝에 붙이는 5초 엔딩 카드 (1920x1080, 24fps)
// 소리: public/endcard/jingle.wav ("나만의 고민해결사 사주천궁", 4.4초)
//   0.25초~ "나만의 고민해결사"  → 문구가 떠오름
//   2.04초~ "사주천궁"          → 로고 글씨가 붓으로 쓰듯 나타나고 인장이 찍힘
//   3.05초~                     → "지금 바로 전화 상담" 상자
export const END_CARD_FPS = 24;
export const END_CARD_FRAMES = 120;

export type EndCardProps = { theme: "moon" | "dawn" };

const THEMES = {
  // 달밤: 화면 가운데 큰 보름달(중심 960,470 · 지름 900) 위에 로고를 올린다
  moon: {
    bg: "endcard/bg-moon.jpg",
    focus: { x: 960, y: 470 },
    logo: { cx: 960, cy: 500, width: 720 },
    taglineY: 232,
    taglineColor: "rgba(58, 38, 18, 0.92)",
    ctaY: 935,
    glow: "rgba(255, 244, 214, 0.55)",
    mist: "rgba(196, 210, 240, 0.30)",
    stars: true,
    vignette: "rgba(4, 8, 24, 0.55)",
  },
  // 새벽 운해: 밝은 하늘에 로고를 올린다
  dawn: {
    bg: "endcard/bg-dawn.jpg",
    focus: { x: 960, y: 620 },
    logo: { cx: 960, cy: 400, width: 820 },
    taglineY: 118,
    taglineColor: "rgba(58, 38, 18, 0.9)",
    ctaY: 925,
    glow: "rgba(255, 250, 235, 0.5)",
    mist: "rgba(255, 255, 255, 0.35)",
    stars: false,
    vignette: "rgba(40, 24, 10, 0.28)",
  },
} as const;

const LOGO_RATIO = 1278 / 2640; // 로고 이미지의 세로/가로
const SEAL_ORIGIN = "91.8% 12.9%"; // 로고 이미지 안에서 인장의 중심
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Stars: React.FC<{ focus: { x: number; y: number } }> = ({ focus }) => {
  const frame = useCurrentFrame();
  const stars = Array.from({ length: 70 }, (_, i) => {
    const x = random(`sx${i}`) * 1920;
    const y = random(`sy${i}`) * 760;
    const size = 1.5 + random(`ss${i}`) * 2.5;
    const phase = random(`sp${i}`) * Math.PI * 2;
    const speed = 0.06 + random(`sv${i}`) * 0.1;
    return { x, y, size, phase, speed };
  }).filter((s) => Math.hypot(s.x - focus.x, s.y - focus.y) > 520);
  return (
    <AbsoluteFill>
      {stars.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            backgroundColor: "white",
            boxShadow: "0 0 6px 2px rgba(255,255,255,0.7)",
            opacity: 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase)),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// 천천히 떠오르는 금빛 가루
const Dust: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: 46 }, (_, i) => {
        const x0 = random(`dx${i}`) * 1920;
        const y0 = random(`dy${i}`) * 1200;
        const size = 2 + random(`ds${i}`) * 4;
        const rise = 0.6 + random(`dr${i}`) * 1.4;
        const sway = 14 + random(`dw${i}`) * 26;
        const phase = random(`dp${i}`) * Math.PI * 2;
        const y = ((y0 - frame * rise) % 1200 + 1200) % 1200 - 60;
        const x = x0 + Math.sin(frame * 0.035 + phase) * sway;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.12 + phase * 3));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: "rgba(255, 226, 150, 0.95)",
              boxShadow: "0 0 10px 3px rgba(255, 200, 90, 0.55)",
              opacity: tw * 0.8,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// 아래쪽에서 옆으로 흐르는 안개
const Mist: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const layers = [
    { y: 800, w: 1500, h: 260, speed: 1.1, x0: -300 },
    { y: 880, w: 1900, h: 300, speed: -0.8, x0: 500 },
    { y: 960, w: 1700, h: 280, speed: 0.6, x0: 900 },
  ];
  return (
    <AbsoluteFill>
      {layers.map((l, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: l.x0 + frame * l.speed,
            top: l.y - l.h / 2,
            width: l.w,
            height: l.h,
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, ${color} 0%, rgba(255,255,255,0) 68%)`,
            filter: "blur(30px)",
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const PhoneIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
    <path
      fill="white"
      d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
    />
  </svg>
);

export const SajuEndCard: React.FC<EndCardProps> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const T = THEMES[theme];

  // 배경: 5초 동안 아주 천천히 다가간다
  const bgScale = interpolate(frame, [0, END_CARD_FRAMES], [1.0, 1.06]);

  // "나만의 고민해결사"
  const tagIn = interpolate(t, [0.25, 0.9], [0, 1], clamp);

  // 로고 글씨: 왼쪽에서 오른쪽으로 붓이 지나가듯 드러난다 (1.85~2.65초)
  const wipe = interpolate(t, [1.85, 2.65], [-14, 114], clamp);
  const inkBlur = interpolate(t, [1.85, 2.5], [5, 0], clamp);
  const inkScale = interpolate(t, [1.85, 2.9], [1.05, 1], clamp);
  const wash = interpolate(t, [1.6, 2.5], [0, 1], clamp);

  // 인장: 2.75초에 쿵 찍힌다
  const sealFrame = frame - Math.round(2.75 * fps);
  const sealSpring = spring({ frame: sealFrame, fps, config: { damping: 11, stiffness: 220, mass: 0.7 } });
  const sealScale = interpolate(sealSpring, [0, 1], [1.9, 1]);
  const sealOpacity = interpolate(sealFrame, [0, 2], [0, 1], clamp);
  const sealRing = interpolate(sealFrame, [0, 10], [0, 1], clamp);

  // "지금 바로 전화 상담" 상자: 3.05초에 올라오고, 빛이 한 번 스치고, 한 번 살짝 커진다
  const ctaFrame = frame - Math.round(3.05 * fps);
  const ctaSpring = spring({ frame: ctaFrame, fps, config: { damping: 13, stiffness: 170, mass: 0.8 } });
  const ctaY = interpolate(ctaSpring, [0, 1], [46, 0]);
  const ctaOpacity = interpolate(ctaFrame, [0, 5], [0, 1], clamp);
  const shine = interpolate(t, [3.7, 4.35], [-30, 130], clamp);
  const ctaPulse = 1 + 0.04 * Math.sin(interpolate(t, [4.35, 4.85], [0, Math.PI], clamp));

  const logoW = T.logo.width;
  const logoH = logoW * LOGO_RATIO;
  const logoLeft = T.logo.cx - logoW / 2;
  const logoTop = T.logo.cy - logoH / 2;
  const mask = `linear-gradient(100deg, black ${wipe}%, transparent ${wipe + 14}%)`;

  return (
    <AbsoluteFill style={{ backgroundColor: "black", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          transformOrigin: `${(T.focus.x / 1920) * 100}% ${(T.focus.y / 1080) * 100}%`,
        }}
      >
        <Img src={staticFile(T.bg)} style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>

      {T.stars ? <Stars focus={T.focus} /> : null}
      <Mist color={T.mist} />

      {/* 가장자리를 살짝 어둡게 해서 가운데로 시선을 모은다 */}
      <AbsoluteFill
        style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 52%, ${T.vignette} 100%)` }}
      />

      {/* 로고 뒤를 살짝 밝혀 글씨가 또렷하게 보이게 한다 */}
      <div
        style={{
          position: "absolute",
          left: T.logo.cx - logoW * 0.72,
          top: T.logo.cy - logoH * 0.95,
          width: logoW * 1.44,
          height: logoH * 1.9,
          borderRadius: "50%",
          background: `radial-gradient(ellipse at center, ${T.glow} 0%, rgba(255,255,255,0) 70%)`,
          opacity: wash,
        }}
      />

      <Dust />

      {/* 나만의 고민해결사 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: T.taglineY,
          textAlign: "center",
          fontFamily: "'Noto Serif KR', serif",
          fontWeight: 600,
          fontSize: 50,
          letterSpacing: "0.3em",
          paddingLeft: "0.3em",
          color: T.taglineColor,
          opacity: tagIn,
          transform: `translateY(${interpolate(tagIn, [0, 1], [14, 0])}px)`,
        }}
      >
        나만의 고민해결사
      </div>

      {/* 로고: 먹글씨 */}
      <div
        style={{
          position: "absolute",
          left: logoLeft,
          top: logoTop,
          width: logoW,
          height: logoH,
          transform: `scale(${inkScale})`,
          filter: `blur(${inkBlur}px)`,
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
      >
        <Img src={staticFile("endcard/logo-ink.png")} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* 로고: 붉은 인장 */}
      <div style={{ position: "absolute", left: logoLeft, top: logoTop, width: logoW, height: logoH }}>
        <div
          style={{
            position: "absolute",
            left: "91.8%",
            top: "12.9%",
            width: 150,
            height: 150,
            marginLeft: -75,
            marginTop: -75,
            borderRadius: "50%",
            border: "3px solid rgba(214, 40, 48, 0.8)",
            opacity: sealFrame >= 1 ? (1 - sealRing) * 0.9 : 0,
            transform: `scale(${0.5 + sealRing * 1.3})`,
          }}
        />
        <Img
          src={staticFile("endcard/logo-seal.png")}
          style={{
            width: "100%",
            height: "100%",
            opacity: sealOpacity,
            transform: `scale(${sealScale}) rotate(${interpolate(sealSpring, [0, 1], [-10, 0])}deg)`,
            transformOrigin: SEAL_ORIGIN,
          }}
        />
      </div>

      {/* 지금 바로 전화 상담 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: T.ctaY - 60,
          display: "flex",
          justifyContent: "center",
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px) scale(${ctaPulse})`,
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            gap: 24,
            height: 120,
            padding: "0 74px 0 62px",
            borderRadius: 999,
            background: "linear-gradient(180deg, #d5222b 0%, #a90f17 100%)",
            border: "3px solid rgba(255, 224, 160, 0.85)",
            boxShadow: "0 14px 34px rgba(0,0,0,0.45), 0 0 26px rgba(255, 190, 110, 0.35)",
          }}
        >
          <PhoneIcon size={56} />
          <div
            style={{
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 700,
              fontSize: 62,
              letterSpacing: "0.04em",
              color: "white",
              textShadow: "0 2px 4px rgba(0,0,0,0.35)",
              whiteSpace: "nowrap",
            }}
          >
            지금 바로 전화 상담
          </div>
          {/* 상자 위를 스치는 빛 */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${shine}%`,
              width: "22%",
              background: "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)",
              transform: "skewX(-18deg)",
            }}
          />
        </div>
      </div>

      <Audio src={staticFile("endcard/jingle.wav")} />
    </AbsoluteFill>
  );
};
