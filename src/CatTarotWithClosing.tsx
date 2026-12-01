import { AbsoluteFill, Img, OffthreadVideo, Sequence, Series, staticFile } from "remotion";
import { Subtitles } from "./Subtitles";

export const FPS = 24;
// 고양이 타로 본편: 721프레임 (30.05초)
export const MAIN_FRAMES = 721;
// 클로징: 원본 영상의 13.29초(319프레임)부터 끝(775프레임)까지 그대로 사용
export const CLOSING_START = 319;
export const CLOSING_FRAMES = 775 - CLOSING_START;
export const TOTAL_FRAMES = MAIN_FRAMES + CLOSING_FRAMES;

// 클로징 로고 화면의 "— 웬디 —" 문구를 글자 없는 배경으로 덮는 패치
// 원본 기준 326프레임(13.58초, 글자 나오기 전)~415프레임(17.29초, 다음 화면 전환)
const PATCH_FROM = 326 - CLOSING_START;
const PATCH_TO = 415 - CLOSING_START;
const PATCH = { left: 680, top: 562, width: 560, height: 150 };

export const CatTarotWithClosing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("cat-tarot.mp4")} style={{ width: "100%", height: "100%" }} />
          <Subtitles />
        </Series.Sequence>
        <Series.Sequence durationInFrames={CLOSING_FRAMES}>
          <OffthreadVideo
            src={staticFile("closing-source.mp4")}
            trimBefore={CLOSING_START}
            style={{ width: "100%", height: "100%" }}
          />
          <Sequence from={PATCH_FROM} durationInFrames={PATCH_TO - PATCH_FROM} layout="none">
            <Img
              src={staticFile("closing-name-patch.png")}
              style={{ position: "absolute", ...PATCH }}
            />
          </Sequence>
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
