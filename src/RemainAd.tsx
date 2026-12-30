import "@fontsource/noto-sans-kr/700.css";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Subtitle } from "./subtitles";

// "이번 2만 원은 세상에, 그리고 제 마음에 남았습니다" 세로 광고
// 본편(첫 진동 핸드폰 컷·연두색 페이드아웃 삭제, 620프레임) + 전체 재더빙 + 자막
// + 달 엔딩은 로고 부분까지만(AI 안내 부분 제외)
export const REMAIN_MAIN_FRAMES = 620;
export const REMAIN_ENDING_FRAMES = 116;
export const REMAIN_FRAMES = REMAIN_MAIN_FRAMES + REMAIN_ENDING_FRAMES;

const SUBS: Subtitle[] = [
  { start: 0.15, end: 1.9, text: "내 2만 원, 또 어디 갔지?" },
  { start: 2.4, end: 3.9, text: "먹어서 사라지고," },
  { start: 4.5, end: 5.95, text: "안 입어서 사라지고," },
  { start: 6.15, end: 8.5, text: "하… 이건 왜 샀지?" },
  { start: 10.9, end: 12.95, text: "이번엔 좀 다르게 써봤습니다." },
  { start: 14.1, end: 15.75, text: "기부할 단체를 고르고," },
  { start: 18.1, end: 19.8, text: "내 고민도 이야기하고." },
  { start: 21.5, end: 24.3, text: "이번 2만 원은 세상에, 그리고" },
  { start: 24.35, end: 25.75, text: "제 마음에 남았습니다." },
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Subs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sub = SUBS.find((s) => t >= s.start && t < s.end);
  if (!sub) return null;
  const opacity = interpolate(t, [sub.start, sub.start + 0.12, sub.end - 0.12, sub.end], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div
        style={{
          opacity,
          maxWidth: 980,
          textAlign: "center",
          whiteSpace: "pre-line",
          fontFamily: "'Noto Sans KR', sans-serif",
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.3,
          color: "white",
          padding: "14px 34px",
          borderRadius: 18,
          backgroundColor: "rgba(0, 0, 0, 0.55)",
          textShadow: "0 2px 6px rgba(0,0,0,0.6)",
          letterSpacing: -0.5,
        }}
      >
        {sub.text}
      </div>
    </AbsoluteFill>
  );
};

// 가로 달 엔딩(로고 부분만)을 세로 화면에: 뒤에는 흐리게 확대, 가운데에 원본
const Ending: React.FC = () => {
  const src = staticFile("endcard/ending-logo-notice.mp4");
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1024" }}>
      <OffthreadVideo
        src={src}
        muted
        endAt={REMAIN_ENDING_FRAMES}
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.6)", transform: "scale(1.15)" }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <OffthreadVideo
          src={src}
          endAt={REMAIN_ENDING_FRAMES}
          volume={(f) => interpolate(f, [REMAIN_ENDING_FRAMES - 10, REMAIN_ENDING_FRAMES - 1], [1, 0], clamp)}
          style={{ width: 1080, height: 607.5, boxShadow: "0 0 80px rgba(0,0,0,0.55)" }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RemainAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={REMAIN_MAIN_FRAMES}>
      <OffthreadVideo src={staticFile("remain/main.mp4")} style={{ width: "100%", height: "100%" }} muted />
      <Audio src={staticFile("remain/dub.wav")} />
      <Subs />
    </Sequence>
    <Sequence from={REMAIN_MAIN_FRAMES}>
      <Ending />
    </Sequence>
  </AbsoluteFill>
);
