import "@fontsource/noto-sans-kr/700.css";
import { AbsoluteFill, Audio, OffthreadVideo, Series, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Subtitles } from "./Subtitles";
import type { Subtitle } from "./subtitles";

// 사주천궁 기부상담 광고: 본편(연두색 페이드아웃 삭제, 650프레임) + 전체 재더빙 + 자막
// + 달 엔딩은 로고 부분("나만의 고민해결사 사주천궁")까지만 사용, 엔딩 하단에 기부 안내 문구
export const DONATION_MAIN_FRAMES = 650;
export const DONATION_ENDING_FRAMES = 116;
export const DONATION_FRAMES = DONATION_MAIN_FRAMES + DONATION_ENDING_FRAMES;

const SUBS: Subtitle[] = [
  { start: 5.4, end: 7.3, text: "별일은 아닌데요…" },
  { start: 10.4, end: 13.8, text: "사실은… 좀 지쳤던 것 같아요." },
  { start: 17.4, end: 19.6, text: "나는 15분을 이야기했고," },
  { start: 19.9, end: 23.8, text: "누군가에겐 저의 이야기가 따뜻한 손길로 전해졌습니다." },
  { start: 24.4, end: 27.0, text: "사주천궁 기부상담" },
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Notice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // 엔딩의 "지금 바로 전화 상담" 버튼이 나오기 전까지(약 2.9초) 하단에 표시
  const o = interpolate(t, [0.1, 0.45, 2.55, 2.9], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 96, opacity: o }}>
      <div
        style={{
          fontFamily: "'Noto Sans KR', sans-serif",
          fontWeight: 700,
          fontSize: 44,
          color: "white",
          padding: "14px 36px",
          borderRadius: 16,
          backgroundColor: "rgba(0,0,0,0.55)",
          textShadow: "0 2px 6px rgba(0,0,0,0.7)",
          whiteSpace: "nowrap",
          letterSpacing: -0.5,
        }}
      >
        기부나눔 · 상담이용료 2만원 100% 기부 (VAT 별도) · 월 1회 · 최대 15분
      </div>
    </AbsoluteFill>
  );
};

export const DonationAd: React.FC = () => {
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={DONATION_MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("donation/main.mp4")} style={fill} muted />
          <Audio src={staticFile("donation/dub.wav")} />
          <Subtitles subtitles={SUBS} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DONATION_ENDING_FRAMES}>
          <OffthreadVideo
            src={staticFile("endcard/ending-logo-notice.mp4")}
            style={fill}
            endAt={DONATION_ENDING_FRAMES}
            volume={(f) => interpolate(f, [DONATION_ENDING_FRAMES - 10, DONATION_ENDING_FRAMES - 1], [1, 0], clamp)}
          />
          <Notice />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
