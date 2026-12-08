import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPARKLE_LYRICS, type Lyric } from "./sparkleLyrics";

export const SPARKLE_FPS = 24;
export const SPARKLE_FRAMES = 1363;

const FONT = "Gaeulsopung";
loadFont({ family: FONT, url: staticFile("sparkle/GaeulsopungB.otf"), weight: "700" });

// 글자 테두리: 여러 방향의 그림자로 두껍고 둥근 외곽선을 만든다
const outline = (color: string, width: number) => {
  const shadows: string[] = [];
  for (let a = 0; a < 360; a += 15) {
    const r = (a * Math.PI) / 180;
    shadows.push(`${(Math.cos(r) * width).toFixed(1)}px ${(Math.sin(r) * width).toFixed(1)}px 0 ${color}`);
  }
  return shadows;
};

const STYLES = {
  verse: { color: "#ffffff", stroke: "#ff3d9a", size: 124 },
  shout: { color: "#ffffff", stroke: "#ff3d9a", size: 132 },
  sparkle: { color: "#ffe45c", stroke: "#7a2bbf", size: 140 },
} as const;

const Star: React.FC<{ x: number; y: number; size: number; phase: number }> = ({ x, y, size, phase }) => {
  const frame = useCurrentFrame();
  const tw = 0.55 + 0.45 * Math.sin((frame / SPARKLE_FPS) * Math.PI * 4.28 + phase);
  return (
    <svg
      width={size}
      height={size}
      viewBox="-50 -50 100 100"
      style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: tw, transform: `scale(${0.7 + 0.5 * tw}) rotate(${phase * 20}deg)` }}
    >
      <path d="M0,-50 C6,-14 14,-6 50,0 C14,6 6,14 0,50 C-6,14 -14,6 -50,0 C-14,-6 -6,-14 0,-50Z" fill="#fff7b8" stroke="#ffffff" strokeWidth={3} />
    </svg>
  );
};

const Line: React.FC<{ lyric: Lyric }> = ({ lyric }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const style = STYLES[lyric.kind];
  const since = Math.max(0, frame - Math.round(lyric.start * fps));
  const pop = spring({ frame: since, fps, config: { damping: 11, stiffness: 240, mass: 0.6 } });
  // "반짝반짝"은 두 번째 "반짝"(2박 뒤)에서 한 번 더 통통 튄다
  const beat2 = lyric.kind === "sparkle" ? spring({ frame: since - Math.round(0.934 * fps), fps, config: { damping: 9, stiffness: 260, mass: 0.5 } }) : 1;
  const bump = lyric.kind === "sparkle" ? 1 + 0.1 * Math.sin(Math.min(1, beat2) * Math.PI) : 1;
  const fadeOut = interpolate(t, [lyric.end - 0.1, lyric.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(pop, [0, 1], [0.55, 1]) * bump;
  const stars = lyric.kind === "sparkle";
  return (
    <div style={{ position: "relative", opacity: Math.min(1, pop * 1.5) * fadeOut, transform: `scale(${scale}) rotate(${lyric.kind === "verse" ? 0 : -2}deg)` }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: style.size,
          lineHeight: 1.15,
          color: style.color,
          whiteSpace: "nowrap",
          textShadow: [...outline(style.stroke, 8), ...outline("#ffffff", 13), "0 16px 18px rgba(0,0,0,0.55)"].join(","),
          padding: "0 30px",
        }}
      >
        {lyric.text}
      </div>
      {stars ? (
        <>
          <Star x={-6} y={18} size={84} phase={0} />
          <Star x={62} y={150} size={50} phase={2.1} />
          <div style={{ position: "absolute", right: 0, top: 0 }}>
            <Star x={8} y={24} size={66} phase={1.2} />
            <Star x={-50} y={156} size={90} phase={3.4} />
          </div>
        </>
      ) : null}
    </div>
  );
};

export const SparkleLyrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const lyric = SPARKLE_LYRICS.find((l) => t >= l.start && t < l.end);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile("sparkle/source.mp4")} style={{ width: "100%", height: "100%" }} />
      {/* 쇼츠·릴스 화면 아래쪽 버튼 영역을 피해서 화면 70% 높이에 놓는다 */}
      <AbsoluteFill style={{ top: 1280, height: 260, justifyContent: "center", alignItems: "center" }}>
        {lyric ? <Line key={lyric.start} lyric={lyric} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
