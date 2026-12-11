import { AbsoluteFill, Audio, OffthreadVideo, Series, staticFile } from "remotion";
import { Subtitles } from "./Subtitles";
import { SHEEP_SUBTITLES } from "./sheepSubtitles";

// 양 풍수 인테리어 영상 (원본 1280x720, 24fps, 721프레임 = 30.04초)
export const SHEEP_FRAMES = 721;

// 거실 전경 장면(원본 454~566프레임, 18.92~23.62초)에서 양에게 팔 두 개가 잘못 생겨
// 다리가 여섯 개처럼 보였다. 그 장면만 Higgsfield FLUX 3 Video Edit로 팔을 지운
// public/sheep/fixed-shot.mp4 (113프레임)로 바꿔 끼운다. 소리는 원본 그대로 쓴다.
const FIX_FROM = 454;
const FIX_FRAMES = 113;

export const SheepFengshui: React.FC = () => {
  const fill = { width: "100%", height: "100%" } as const;
  const main = staticFile("sheep/main.mp4");
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={FIX_FROM}>
          <OffthreadVideo src={main} muted style={fill} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={FIX_FRAMES}>
          <OffthreadVideo src={staticFile("sheep/fixed-shot.mp4")} muted style={fill} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHEEP_FRAMES - (FIX_FROM + FIX_FRAMES)}>
          <OffthreadVideo src={main} muted trimBefore={FIX_FROM + FIX_FRAMES} style={fill} />
        </Series.Sequence>
      </Series>
      <Audio src={main} />
      <Subtitles subtitles={SHEEP_SUBTITLES} />
    </AbsoluteFill>
  );
};
