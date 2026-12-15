import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/noto-sans-kr/900.css";
import "@fontsource/noto-serif-kr/900.css";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// AI 사주 vs 사주천궁 비교 광고 (세로 30초).
// 원본 영상 위에 "누가 답하는지"와 "답의 차이"가 한눈에 보이도록 표시를 얹는다.
export const AI_VS_FRAMES = 721;

const AI_START = 5.04; // AI 구간 시작
const SAJU_START = 13.875; // 사주천궁(고양이 선생님) 구간 시작
const SAJU_END = 19.667; // 여자 놀라는 장면으로 넘어감
const COMPARE_START = 21.7; // "AI는 방향, 사주는 타이밍"
const COMPARE_END = 23.95;

const BLUE = "#4fb4ff";
const GOLD = "#f5c451";
const sans = "'Noto Sans KR', sans-serif";
const serif = "'Noto Serif KR', serif";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 구간 동안만 보이고 앞뒤로 살짝 페이드
const useWindow = (start: number, end: number, fade = 0.18) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return interpolate(t, [start, start + fade, end - fade, end], [0, 1, 1, 0], clamp);
};

// 시작 시점에 튀어나오는 스프링 (0→1)
const usePop = (start: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - Math.round(start * fps), fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });
};

// 화면 테두리 색: 파랑(AI) / 금색(사주천궁)
const Frame: React.FC<{ start: number; end: number; color: string }> = ({ start, end, color }) => {
  const o = useWindow(start, end, 0.25);
  return (
    <AbsoluteFill
      style={{
        opacity: o,
        border: `14px solid ${color}`,
        boxShadow: `inset 0 0 90px ${color}88`,
        boxSizing: "border-box",
      }}
    />
  );
};

// 위쪽 이름표: 지금 누가 답하는지
const Badge: React.FC<{ start: number; end: number; color: string; small: string; big: string; bigFont: string; dark?: boolean }> = ({
  start,
  end,
  color,
  small,
  big,
  bigFont,
  dark,
}) => {
  const o = useWindow(start, end);
  const pop = usePop(start);
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
      <div
        style={{
          marginTop: 70,
          transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
          background: dark ? "rgba(6,18,38,0.88)" : "rgba(40,14,6,0.88)",
          border: `5px solid ${color}`,
          borderRadius: 28,
          padding: "14px 44px 18px",
          textAlign: "center",
          boxShadow: `0 0 40px ${color}99`,
        }}
      >
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#ffffff", letterSpacing: 2 }}>{small}</div>
        <div style={{ fontFamily: bigFont, fontWeight: 900, fontSize: 76, color, lineHeight: 1.15 }}>{big}</div>
      </div>
    </AbsoluteFill>
  );
};

// 답의 평가 딱지 (✕ 또는 ✔)
const Chip: React.FC<{ start: number; end: number; top: number; ok: boolean; text: string }> = ({ start, end, top, ok, text }) => {
  const o = useWindow(start, end, 0.15);
  const pop = usePop(start);
  const color = ok ? GOLD : "#ff5a5a";
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
      <div
        style={{
          position: "absolute",
          top,
          transform: `scale(${interpolate(pop, [0, 1], [1.5, 1])}) rotate(${ok ? 0 : -3}deg)`,
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: ok ? "rgba(40,14,6,0.9)" : "rgba(30,6,10,0.9)",
          border: `5px solid ${color}`,
          borderRadius: 22,
          padding: "12px 34px 16px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
        }}
      >
        <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 64, color, lineHeight: 1 }}>{ok ? "✔" : "✕"}</span>
        <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 60, color: "#ffffff", whiteSpace: "nowrap" }}>{text}</span>
      </div>
    </AbsoluteFill>
  );
};

// 장면이 바뀌는 순간: 금빛 번쩍 + "같은 질문, 사주천궁에 물어보니"
const Switch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const flash = interpolate(t, [SAJU_START - 0.04, SAJU_START + 0.04, SAJU_START + 0.45], [0, 0.85, 0], clamp);
  const o = useWindow(SAJU_START, SAJU_START + 1.7, 0.15);
  const pop = usePop(SAJU_START);
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(circle, #fff6d6 0%, #f5c451 70%)", opacity: flash }} />
      <AbsoluteFill style={{ alignItems: "center", opacity: o }}>
        <div
          style={{
            position: "absolute",
            top: 330,
            transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
            fontFamily: sans,
            fontWeight: 900,
            fontSize: 62,
            color: "#ffffff",
            textShadow: "0 4px 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)",
            whiteSpace: "nowrap",
          }}
        >
          같은 질문, <span style={{ color: GOLD }}>사주천궁</span>에 물어보니
        </div>
      </AbsoluteFill>
    </>
  );
};

// "AI는 방향, 사주는 타이밍" 비교 카드
const Compare: React.FC = () => {
  const o = useWindow(COMPARE_START, COMPARE_END);
  const left = usePop(COMPARE_START + 0.05);
  const right = usePop(COMPARE_START + 0.95);
  const card = (color: string, bg: string, title: string, titleFont: string, mark: string, text: string, p: number): React.ReactNode => (
    <div
      style={{
        width: 470,
        transform: `scale(${interpolate(p, [0, 1], [0.5, 1])})`,
        opacity: p,
        background: bg,
        border: `5px solid ${color}`,
        borderRadius: 26,
        padding: "22px 10px 26px",
        textAlign: "center",
        boxShadow: `0 0 36px ${color}88`,
      }}
    >
      <div style={{ fontFamily: titleFont, fontWeight: 900, fontSize: 56, color }}>{title}</div>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 66, color: "#ffffff", marginTop: 6, whiteSpace: "nowrap" }}>
        <span style={{ color }}>{mark}</span> {text}
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 1240, display: "flex", gap: 28, alignItems: "center" }}>
        {card(BLUE, "rgba(6,18,38,0.92)", "AI 사주", sans, "△", "방향만", left)}
        {card(GOLD, "rgba(40,14,6,0.92)", "사주천궁", serif, "✔", "타이밍까지", right)}
      </div>
    </AbsoluteFill>
  );
};

export const AiVsSaju: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <OffthreadVideo src={staticFile("aivs/main.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />

    {/* 1부: AI에게 물어봄 (차가운 파랑) */}
    <Frame start={AI_START} end={SAJU_START} color={BLUE} />
    <Badge start={AI_START} end={SAJU_START} color={BLUE} small="먼저" big="AI 사주" bigFont={sans} dark />
    <Chip start={6.7} end={9.75} top={1330} ok={false} text="두루뭉술한 답" />
    <Chip start={11.9} end={SAJU_START} top={1330} ok={false} text="언제인지는 몰라요" />

    {/* 2부: 사주천궁 선생님에게 물어봄 (따뜻한 금색) */}
    <Switch />
    <Frame start={SAJU_START} end={SAJU_END} color={GOLD} />
    <Badge start={SAJU_START} end={SAJU_END} color={GOLD} small="같은 질문" big="사주천궁" bigFont={serif} />
    <Chip start={15.6} end={SAJU_END} top={1210} ok text="3월 사람 조심" />
    <Chip start={16.95} end={SAJU_END} top={1345} ok text="5월 돈 들어옴" />
    <Chip start={18.3} end={SAJU_END} top={1480} ok text="9월 이직 문 열림" />

    {/* 3부: 한 줄 비교 */}
    <Compare />
  </AbsoluteFill>
);
