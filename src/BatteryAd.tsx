import "@fontsource/noto-sans-kr/700.css";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// "운이 방전됐을 땐 전화 한 통 충전" 광고: 하단 배터리 표시
// 처음엔 방전(빨간 테두리 깜빡임) → 전화 상담 중 한 칸씩 충전 → 변신 장면에서 초록색 완충
export const BATTERY_FRAMES = 721;

const CELLS = 5;
// 각 칸이 차는 시각(초): 상담사 대사 흐름에 맞춤
const FILL_AT = [13.9, 15.8, 17.6, 19.4, 22.0];
const FULL_AT = 22.0;
const RED = "#ff3b30";
const GREEN = "#34d058";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const BatteryAd: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Sequence durationInFrames={BATTERY_FRAMES}>
      <BatteryMain />
    </Sequence>
    <Sequence from={BATTERY_FRAMES}>
      <OffthreadVideo src={staticFile("endcard/ending-logo-notice.mp4")} style={{ width: "100%", height: "100%" }} />
    </Sequence>
  </AbsoluteFill>
);

const BatteryMain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const filled = FILL_AT.filter((x) => t >= x).length;
  const empty = filled === 0;
  const full = t >= FULL_AT;
  const charging = !empty && !full;
  const blink = empty ? 0.45 + 0.55 * Math.abs(Math.sin(t * Math.PI * 1.2)) : 1;
  const fullPop = spring({ frame: frame - Math.round(FULL_AT * fps), fps, config: { damping: 9, stiffness: 140 } });
  const glow = full ? interpolate(t, [FULL_AT, FULL_AT + 0.4, FULL_AT + 1.6], [0, 1, 0.45], clamp) : 0;
  const appear = interpolate(t, [0.2, 0.7], [0, 1], clamp);
  const border = empty ? RED : full ? GREEN : "#ffffff";
  const pct = Math.round((filled / CELLS) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile("battery/main.mp4")} style={{ width: "100%", height: "100%" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 34, opacity: appear }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "12px 22px",
            borderRadius: 22,
            backgroundColor: "rgba(0,0,0,0.5)",
            transform: `scale(${1 + 0.12 * (full ? fullPop : 0) - (full ? 0.12 : 0) + (full ? 0.12 : 0)})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", opacity: blink }}>
            <div
              style={{
                display: "flex",
                gap: 5,
                padding: 6,
                width: 190,
                height: 62,
                boxSizing: "border-box",
                border: `5px solid ${border}`,
                borderRadius: 14,
                boxShadow: full ? `0 0 ${30 * glow}px ${GREEN}` : empty ? `0 0 14px rgba(255,59,48,0.6)` : "none",
              }}
            >
              {Array.from({ length: CELLS }).map((_, i) => {
                const p = spring({ frame: frame - Math.round(FILL_AT[i] * fps), fps, config: { damping: 12, stiffness: 160 } });
                const on = t >= FILL_AT[i];
                const showRedSliver = empty && i === 0;
                return (
                  <div key={i} style={{ flex: 1, borderRadius: 6, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.08)" }}>
                    <div
                      style={{
                        width: showRedSliver ? "28%" : "100%",
                        height: "100%",
                        backgroundColor: showRedSliver ? RED : GREEN,
                        opacity: showRedSliver ? 1 : on ? 1 : 0,
                        transform: showRedSliver ? "none" : `scaleY(${on ? p : 0})`,
                        transformOrigin: "bottom",
                        boxShadow: on ? `0 0 10px ${GREEN}` : "none",
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div style={{ width: 9, height: 26, marginLeft: 3, borderRadius: "0 5px 5px 0", backgroundColor: border }} />
          </div>
          <div
            style={{
              minWidth: 150,
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 700,
              fontSize: 34,
              color: empty ? RED : full ? GREEN : "white",
              textShadow: "0 2px 6px rgba(0,0,0,0.7)",
              opacity: blink,
              whiteSpace: "nowrap",
            }}
          >
            {empty ? "방전" : full ? "100% 완충" : `⚡ ${pct}%`}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
