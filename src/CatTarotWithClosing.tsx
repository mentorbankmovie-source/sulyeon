import { AbsoluteFill, OffthreadVideo, Series, staticFile } from "remotion";

export const FPS = 24;
// 고양이 타로 본편: 721프레임 (30.05초)
export const MAIN_FRAMES = 721;
// 클로징: 원본 영상의 13.29초(319프레임)부터 끝(775프레임)까지 그대로 사용
export const CLOSING_START = 319;
export const CLOSING_FRAMES = 775 - CLOSING_START;
export const TOTAL_FRAMES = MAIN_FRAMES + CLOSING_FRAMES;

export const CatTarotWithClosing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("cat-tarot.mp4")} style={{ width: "100%", height: "100%" }} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={CLOSING_FRAMES}>
          <OffthreadVideo
            src={staticFile("closing-source.mp4")}
            trimBefore={CLOSING_START}
            style={{ width: "100%", height: "100%" }}
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
