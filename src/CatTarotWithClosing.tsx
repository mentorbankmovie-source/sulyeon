import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, Series, staticFile } from "remotion";
import { Subtitles } from "./Subtitles";
import { SUBTITLES } from "./subtitles";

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

// voice: "original" = 고양이 영상 원래 음성
// "synced" = Higgsfield Seed Audio 1.5가 영상의 입 움직임에 맞춰 새로 만든 성우 음성
//            (대사 시점이 원본과 같아서 자막 시간도 그대로 쓴다)
// "synced-female" = 같은 방식의 여성 성우 음성 (걸걸한 "점집 왕언니" 캐릭터)
// "converted-female" = "synced" 남성 연기를 Higgsfield voice_change(Vesper)로 여성 목소리로 바꾼 것
export type CatTarotProps = { voice: "original" | "synced" | "synced-female" | "converted-female" };

export const CatTarotWithClosing: React.FC<CatTarotProps> = ({ voice }) => {
  const newVoice = voice !== "original";
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={MAIN_FRAMES}>
          <OffthreadVideo
            src={staticFile("cat-tarot.mp4")}
            muted={newVoice}
            style={{ width: "100%", height: "100%" }}
          />
          {newVoice ? <Audio src={staticFile(`cat-voice-${voice}.wav`)} /> : null}
          <Subtitles subtitles={SUBTITLES} />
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
