import { AbsoluteFill, OffthreadVideo, Series, staticFile } from "remotion";
import { Closing, CLOSING_FRAMES } from "./CatTarotWithClosing";

// 사무실 광고(가로형, 1280x720, 24fps, 721프레임 = 30.04초) 뒤에 사주천궁 엔딩을 붙인다.
// 본편은 public/office-ad/main.mp4 (원본에서 음량만 엔딩에 맞춰 2.8dB 올린 파일).
export const OFFICE_AD_MAIN_FRAMES = 721;
export const OFFICE_AD_TOTAL_FRAMES = OFFICE_AD_MAIN_FRAMES + CLOSING_FRAMES;

export const OfficeAdWithClosing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={OFFICE_AD_MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("office-ad/main.mp4")} style={{ width: "100%", height: "100%" }} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={CLOSING_FRAMES}>
          <Closing />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
