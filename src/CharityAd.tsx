import "@fontsource/noto-sans-kr/700.css";
import "@fontsource/noto-sans-kr/900.css";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// "상담받아? 아니, 기부하는데?" 세로 광고
// 14~18초 통화 장면 교체본 위에 글자만 얹는다:
//  - 3~8초 하단: 기부상담이용료 2만원
//  - 27초~끝(연두색 배경): 엔드카드 문구
export const CHARITY_FRAMES = 721;
const END_START = 650 / 24; // 연두색 배경 시작
const sans = "'Noto Sans KR', sans-serif";
const DARK = "#1d5a36";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const CharityAd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const feeO = interpolate(t, [3.0, 3.3, 7.7, 8.0], [0, 1, 1, 0], clamp);
  const e = t - END_START;
  const headO = interpolate(e, [0.1, 0.5], [0, 1], clamp);
  const headPop = spring({ frame: frame - Math.round((END_START + 0.1) * fps), fps, config: { damping: 16, stiffness: 110 } });
  const subO = interpolate(e, [0.6, 1.0], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile("charity/main.mp4")} style={{ width: "100%", height: "100%" }} />

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250, opacity: feeO }}>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 58,
            color: "white",
            padding: "16px 40px",
            borderRadius: 20,
            backgroundColor: "rgba(0,0,0,0.55)",
            textShadow: "0 2px 6px rgba(0,0,0,0.6)",
            whiteSpace: "nowrap",
          }}
        >
          기부상담이용료 <span style={{ color: "#ffe27a" }}>2만원</span>
        </div>
      </AbsoluteFill>

      {e >= 0 ? (
        <>
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: headO }}>
            <div
              style={{
                transform: `translateY(${interpolate(headPop, [0, 1], [30, -60])}px)`,
                fontFamily: sans,
                fontWeight: 900,
                fontSize: 92,
                lineHeight: 1.35,
                color: DARK,
                textAlign: "center",
                letterSpacing: -1.5,
              }}
            >
              기부하러 왔다가,
              <br />
              내 마음 충전하고 갑니다
            </div>
          </AbsoluteFill>
          <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 230, opacity: subO }}>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 46, lineHeight: 1.5, color: DARK, textAlign: "center", letterSpacing: -0.5 }}>
              나누고 충전하는 <span style={{ fontWeight: 900 }}>사주천궁 기부상담</span>
              <br />
              <span style={{ fontSize: 40, opacity: 0.85 }}>월 1회 · 최대 15분</span>
            </div>
          </AbsoluteFill>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
