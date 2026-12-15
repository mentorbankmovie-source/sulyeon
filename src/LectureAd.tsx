import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Subtitles } from "./Subtitles";
import { LECTURE_SUBTITLES } from "./lectureSubtitles";

export const LECTURE_MAIN_FRAMES = 721;
export const LECTURE_END_FRAMES = 95; // 마지막 이미지 약 4초
export const LECTURE_TOTAL_FRAMES = LECTURE_MAIN_FRAMES + LECTURE_END_FRAMES;
const FADE = 14;

const fill: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" };

// 사주천궁 특강 광고: 본편(새 소리) + 자막 + 마지막 안내 이미지
export const LectureAd: React.FC = () => {
  const frame = useCurrentFrame();
  const endStart = LECTURE_MAIN_FRAMES - FADE;
  const t = frame - endStart;
  const opacity = interpolate(t, [0, FADE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(t, [0, LECTURE_END_FRAMES + FADE], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence durationInFrames={LECTURE_MAIN_FRAMES}>
        <OffthreadVideo src={staticFile("lecture/main.mp4")} style={fill} muted />
        <Subtitles subtitles={LECTURE_SUBTITLES} />
      </Sequence>
      <Sequence from={endStart}>
        <AbsoluteFill style={{ opacity }}>
          <Img src={staticFile("lecture/end.jpg")} style={{ ...fill, transform: `scale(${scale})` }} />
        </AbsoluteFill>
      </Sequence>
      <Audio src={staticFile("lecture/audio.wav")} />
    </AbsoluteFill>
  );
};
