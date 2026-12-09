import {
  AbsoluteFill,
  Audio,
  Freeze,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  Series,
  staticFile,
} from "remotion";
import { Subtitles } from "./Subtitles";
import { SUBTITLES } from "./subtitles";

export const FPS = 24;
// 고양이 타로 본편: 721프레임 (30.05초)
export const MAIN_FRAMES = 721;
// 클로징: 원본 영상의 13.29초(319프레임)부터 끝(775프레임)까지 사용
export const CLOSING_START = 319;
const CLOSING_SOURCE_END = 775;
const CLOSING_VIDEO_FRAMES = CLOSING_SOURCE_END - CLOSING_START;
// 내레이션이 끝날 때까지 마지막 화면을 1.5초 더 멈춰 둔다
const CLOSING_HOLD = 36;
export const CLOSING_FRAMES = CLOSING_VIDEO_FRAMES + CLOSING_HOLD;
export const TOTAL_FRAMES = MAIN_FRAMES + CLOSING_FRAMES;

// 클로징 로고 화면의 "— 웬디 —" 문구를 글자 없는 배경으로 덮는 패치
// 원본 기준 326프레임(13.58초, 글자 나오기 전)~415프레임(17.29초, 다음 화면 전환)
const PATCH_FROM = 326 - CLOSING_START;
const PATCH_TO = 415 - CLOSING_START;
const PATCH = { left: 680, top: 562, width: 560, height: 150 };

// "데이터 해킹위험!" 안내 화면(원본 415프레임~)에 얹는 내레이션 (15.9초)
const NARRATION_FROM = PATCH_TO + 7;
const NARRATION_FRAMES = 382;
// 내레이션이 나오는 동안 클로징 원래 음악을 낮춘다
const closingMusicVolume = (f: number) =>
  interpolate(
    f,
    [NARRATION_FROM - 12, NARRATION_FROM + 6, NARRATION_FROM + NARRATION_FRAMES],
    [1, 0.3, 0.3],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

// 사주천궁 엔딩: 로고 화면("— 웬디 —" 제거) → "데이터 해킹위험!" 안내 화면 + 내레이션.
// 다른 영상 뒤에도 그대로 붙일 수 있다. 길이는 CLOSING_FRAMES.
export const Closing: React.FC = () => {
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <>
      <Sequence durationInFrames={CLOSING_VIDEO_FRAMES}>
        <OffthreadVideo
          src={staticFile("closing-source.mp4")}
          trimBefore={CLOSING_START}
          volume={closingMusicVolume}
          style={fill}
        />
      </Sequence>
      <Sequence from={CLOSING_VIDEO_FRAMES} durationInFrames={CLOSING_HOLD}>
        <Freeze frame={0}>
          <OffthreadVideo src={staticFile("closing-source.mp4")} trimBefore={CLOSING_SOURCE_END - 1} muted style={fill} />
        </Freeze>
      </Sequence>
      <Sequence from={PATCH_FROM} durationInFrames={PATCH_TO - PATCH_FROM} layout="none">
        <Img src={staticFile("closing-name-patch.png")} style={{ position: "absolute", ...PATCH }} />
      </Sequence>
      <Sequence from={NARRATION_FROM} layout="none">
        <Audio src={staticFile("closing-narration.wav")} />
      </Sequence>
    </>
  );
};

// 고양이 구간 배경음악: 대사 밑에 작게 깔고 클로징으로 넘어가며 서서히 뺀다
const BGM_VOLUME = 0.25;
const BGM_FRAMES = MAIN_FRAMES + 12;
const bgmVolume = (f: number) =>
  interpolate(f, [0, 8, MAIN_FRAMES - 30, BGM_FRAMES], [0, BGM_VOLUME, BGM_VOLUME, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// voice: "original" = 고양이 영상 원래 음성
// "synced" = Higgsfield Seed Audio 1.5가 영상의 입 움직임에 맞춰 새로 만든 성우 음성
//            (대사 시점이 원본과 같아서 자막 시간도 그대로 쓴다)
// "synced-v2" = "synced"와 같은 캐릭터를 가이드 권장 형식 프롬프트([화자]/[타임라인], 줄마다 시간 지정)로 다시 만든 것
// "synced-female" = 같은 방식의 여성 성우 음성 (걸걸한 "점집 왕언니" 캐릭터)
// "converted-female" = "synced" 남성 연기를 Higgsfield voice_change(Vesper)로 여성 목소리로 바꾼 것
export type CatTarotProps = { voice: "original" | "synced" | "synced-v2" | "synced-female" | "converted-female" };

export const CatTarotWithClosing: React.FC<CatTarotProps> = ({ voice }) => {
  const newVoice = voice !== "original";
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("cat-tarot.mp4")} muted={newVoice} style={fill} />
          {newVoice ? <Audio src={staticFile(`cat-voice-${voice}.wav`)} /> : null}
          <Subtitles subtitles={SUBTITLES} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={CLOSING_FRAMES}>
          <Closing />
        </Series.Sequence>
      </Series>
      <Sequence durationInFrames={BGM_FRAMES} layout="none">
        <Audio src={staticFile("bgm-cat.mp3")} volume={bgmVolume} />
      </Sequence>
    </AbsoluteFill>
  );
};
