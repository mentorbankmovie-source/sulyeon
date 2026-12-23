import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/noto-sans-kr/900.css";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOON_ENDING_FRAMES } from "./AdWithEnding";

// AI 사주 vs 사주천궁 비교 광고 (세로). 본편 30초 + 달 엔딩 8초.
// 화면 표시는 최소로: AI 구간의 "AI 사용중" 표시, 전환 문구 한 줄, 아래 자막.
// 대비는 자막 색(AI 답 = 하늘색, 사주 선생님 답 = 금색)으로 준다.
export const AI_VS_MAIN_FRAMES = 825; // 한숨 장면을 빼고 전화 거는 장면(139프레임)을 넣음
export const AI_VS_FRAMES = AI_VS_MAIN_FRAMES + MOON_ENDING_FRAMES;

const AI_START = 5.04;
const SAJU_START = 18.208;
const AI_END = 13.5; // 노트북을 덮어 구슬이 꺼지는 시점

const BLUE = "#9fd8ff";
const GOLD = "#ffd97a";
const sans = "'Noto Sans KR', sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Who = "woman" | "ai" | "saju";
type Line = { start: number; end: number; who: Who; text: string };

const LINES: Line[] = [
  { start: 0.25, end: 4.35, who: "woman", text: "요즘 AI 어떻게 사용하세요?" },
  { start: 5.8, end: 8.35, who: "ai", text: "2027년은 변화와 기회의 해입니다." },
  { start: 8.5, end: 9.7, who: "woman", text: "그래서 언제?" },
  { start: 9.85, end: 12.1, who: "ai", text: "구체적인 시기는 개인차가 있습니다." },
  { start: 15.05, end: 16.1, who: "woman", text: "큰 흐름을 봤으니," },
  { start: 16.12, end: 17.95, who: "woman", text: "구체적인 타이밍을 볼 차례!" },
  { start: 18.28, end: 19.83, who: "saju", text: "정미년, 불 기운 들어와." },
  { start: 19.85, end: 21.23, who: "saju", text: "3월엔 사람 조심," },
  { start: 21.25, end: 22.61, who: "saju", text: "5월엔 돈 들어오고," },
  { start: 22.63, end: 23.98, who: "saju", text: "9월엔 이직 문 열려." },
  { start: 24.53, end: 25.88, who: "woman", text: "월까지 나와요?" },
  { start: 26.03, end: 28.23, who: "saju", text: "AI는 방향, 사주는 타이밍." },
  { start: 28.43, end: 29.41, who: "saju", text: "운은 누구한테나 와." },
  { start: 29.43, end: 31.78, who: "saju", text: "언제 오는지 아는 사람만 잡지." },
  { start: 31.83, end: 34.13, who: "saju", text: "2027년, 사주천궁." },
];

const COLOR: Record<Who, string> = { woman: "#ffffff", ai: BLUE, saju: GOLD };

// 아래 자막 (세로 화면용)
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = LINES.find((l) => t >= l.start && t < l.end);
  if (!line) return null;
  const o = interpolate(t, [line.start, line.start + 0.12, line.end - 0.12, line.end], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 330 }}>
      <div
        style={{
          opacity: o,
          maxWidth: 960,
          background: "rgba(0,0,0,0.55)",
          borderRadius: 16,
          padding: "14px 30px 18px",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.3,
          color: COLOR[line.who],
          textAlign: "center",
          wordBreak: "keep-all",
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};

// AI 구간: 홀로그램 화면에 떠 있는 상태 표시처럼 보이는 작은 "● AI 사용중"
const AiStatus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [AI_START, AI_START + 0.3, AI_END - 0.4, AI_END], [0, 1, 1, 0], clamp);
  const blink = 0.55 + 0.45 * Math.sin(t * Math.PI * 2);
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
      <div
        style={{
          marginTop: 52,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "8px 30px 12px",
          borderRadius: 40,
          background: "rgba(4,14,32,0.55)",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 50,
          letterSpacing: 6,
          color: "#d6efff",
          textShadow: "0 0 18px rgba(79,180,255,0.9), 0 2px 10px rgba(0,0,0,0.8)",
        }}
      >
        <span style={{ width: 20, height: 20, borderRadius: 10, background: BLUE, opacity: blink, boxShadow: "0 0 16px #4fb4ff" }} />
        AI 사용중
      </div>
    </AbsoluteFill>
  );
};

// 전환 문구 한 줄: "같은 질문, 사주천궁에 물어보니" (카드 없이 글자만)
const SwitchLine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const end = SAJU_START + 2.6;
  const o = interpolate(t, [SAJU_START, SAJU_START + 0.25, end - 0.4, end], [0, 1, 1, 0], clamp);
  const pop = spring({ frame: frame - Math.round(SAJU_START * fps), fps, config: { damping: 18, stiffness: 120 } });
  const glow = interpolate(t, [SAJU_START - 0.05, SAJU_START + 0.05, SAJU_START + 0.6], [0, 0.35, 0], clamp);
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #ffe9b0 0%, rgba(245,196,81,0) 75%)", opacity: glow }} />
      <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
        <div
          style={{
            marginTop: 150,
            transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
            fontFamily: sans,
            fontWeight: 900,
            fontSize: 60,
            color: "#fff8e6",
            textShadow: "0 3px 16px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.9)",
            whiteSpace: "nowrap",
          }}
        >
          같은 질문, <span style={{ color: GOLD }}>사주천궁</span>에 물어보니
        </div>
      </AbsoluteFill>
    </>
  );
};


// 가로 엔딩을 세로 화면에: 뒤에는 흐리게 확대한 같은 영상, 가운데에 원래 영상
export const VerticalEnding: React.FC = () => {
  const src = staticFile("endcard/ending-logo-notice.mp4");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1024" }}>
      <OffthreadVideo
        src={src}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.6)", transform: "scale(1.15)" }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <OffthreadVideo src={src} style={{ width: 1080, height: 607.5, boxShadow: "0 0 80px rgba(0,0,0,0.55)" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const AiVsSaju: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={AI_VS_MAIN_FRAMES}>
      <OffthreadVideo src={staticFile("aivs/main.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AiStatus />
      <SwitchLine />
      <Captions />
    </Sequence>
    <Sequence from={AI_VS_MAIN_FRAMES}>
      <VerticalEnding />
    </Sequence>
  </AbsoluteFill>
);
