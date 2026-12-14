import { AbsoluteFill, OffthreadVideo, Series, staticFile } from "remotion";
import { SheepFengshui, SHEEP_FRAMES } from "./SheepFengshui";

// 양 풍수 인테리어 영상(팔 제거 + 자막) 뒤에 달 엔딩(로고 5초 + 해킹위험 안내 3초)을 붙인다.
// 엔딩: public/endcard/ending-logo-notice.mp4 (1920x1080, 24fps, 191프레임)
const ENDING_FRAMES = 191;
export const SHEEP_WITH_ENDING_FRAMES = SHEEP_FRAMES + ENDING_FRAMES;

export const SheepWithEnding: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={SHEEP_FRAMES}>
          <SheepFengshui />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ENDING_FRAMES}>
          <OffthreadVideo src={staticFile("endcard/ending-logo-notice.mp4")} style={{ width: "100%", height: "100%" }} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
