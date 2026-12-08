import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  interpolate,
  Audio,
  OffthreadVideo,
  Sequence,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPARKLE_LYRICS, type Lyric } from "./sparkleLyrics";

export const SPARKLE_FPS = 24;
const SOURCE_FRAMES = 1363;

// ── 편집 1: "병아리가 춤을 춰"가 병아리 춤 위에 오게 맞추기 ──────────────────
// 원본은 병아리가 춤추는 동안(4.5~8.8초) 노래가 없고, 가사 첫 줄이 펭귄 장면에서 나온다.
// 화면: 펭귄 장면의 앞 45프레임(212~256, 8.83~10.71초)을 잘라낸다.
// 소리: 노래 시작 전 조용한 도입부에서 같은 길이(101~145프레임, 4.21~6.08초)를 줄여 노래를 앞당긴다.
const SHIFT = 45;
const PENGUIN_CUT_FROM = 212;
const INTRO_AUDIO_CUT_FROM = 101;
const XFADE = 6; // 도입부 소리를 이어 붙일 때 겹쳐서 넘기는 길이(프레임)

// ── 편집 2: 햄스터가 "와"를 세 번 하는 구간에서 앞의 두 번 잘라내기 ─────────────
// 원본의 571~690프레임(23.79~28.79초). 화면과 소리를 같이 자른다.
const WOW_CUT_FROM = 571;
const WOW_CUT_TO = 691;

const AFTER_SHIFT_FRAMES = WOW_CUT_FROM - SHIFT; // 편집본에서 "와" 구간이 시작되는 프레임
export const SPARKLE_FRAMES = SOURCE_FRAMES - SHIFT - (WOW_CUT_TO - WOW_CUT_FROM);

// 편집본의 프레임 번호 → 원본 소리의 프레임 번호 (가사 시간은 원본 소리 기준으로 적혀 있다)
const toSourceAudioFrame = (frame: number) => {
  if (frame < INTRO_AUDIO_CUT_FROM) return frame;
  if (frame < AFTER_SHIFT_FRAMES) return frame + SHIFT;
  return frame + SHIFT + (WOW_CUT_TO - WOW_CUT_FROM);
};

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

const Line: React.FC<{ lyric: Lyric; frame: number }> = ({ lyric, frame }) => {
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

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SparkleLyrics: React.FC = () => {
  const frame = toSourceAudioFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const lyric = SPARKLE_LYRICS.find((l) => t >= l.start && t < l.end);
  const fill = { width: "100%", height: "100%" } as const;
  const src = staticFile("sparkle/source.mp4");
  const introLen = INTRO_AUDIO_CUT_FROM + XFADE / 2;
  const songLen = WOW_CUT_FROM - (INTRO_AUDIO_CUT_FROM + SHIFT) + XFADE / 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* 화면: 소리는 끄고 아래에서 따로 이어 붙인다 */}
      <Series>
        <Series.Sequence durationInFrames={PENGUIN_CUT_FROM}>
          <OffthreadVideo src={src} muted style={fill} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={WOW_CUT_FROM - (PENGUIN_CUT_FROM + SHIFT)}>
          <OffthreadVideo src={src} muted trimBefore={PENGUIN_CUT_FROM + SHIFT} style={fill} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SOURCE_FRAMES - WOW_CUT_TO}>
          <OffthreadVideo src={src} muted trimBefore={WOW_CUT_TO} style={fill} />
        </Series.Sequence>
      </Series>

      {/* 소리 1: 도입부 앞쪽 (끝에서 서서히 줄어든다) */}
      <Sequence durationInFrames={introLen} layout="none">
        <Audio src={src} volume={(f) => interpolate(f, [introLen - XFADE, introLen], [1, 0], clamp)} />
      </Sequence>
      {/* 소리 2: 도입부 뒤쪽부터 "반짝반짝" 끝까지 (처음에 서서히 커진다) */}
      <Sequence from={INTRO_AUDIO_CUT_FROM - XFADE / 2} durationInFrames={songLen} layout="none">
        <Audio
          src={src}
          trimBefore={INTRO_AUDIO_CUT_FROM + SHIFT - XFADE / 2}
          volume={(f) => interpolate(f, [0, XFADE], [0, 1], clamp) * interpolate(f, [songLen - 2, songLen - 1], [1, 0.2], clamp)}
        />
      </Sequence>
      {/* 소리 3: "와~"부터 끝까지 */}
      <Sequence from={AFTER_SHIFT_FRAMES} layout="none">
        <Audio src={src} trimBefore={WOW_CUT_TO} />
      </Sequence>

      {/* 쇼츠·릴스 화면 아래쪽 버튼 영역을 피해서 화면 70% 높이에 놓는다 */}
      <AbsoluteFill style={{ top: 1280, height: 260, justifyContent: "center", alignItems: "center" }}>
        {lyric ? <Line key={lyric.start} lyric={lyric} frame={frame} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
