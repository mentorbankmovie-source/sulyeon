import { AbsoluteFill, Audio, OffthreadVideo, Series, staticFile } from "remotion";
import { Subtitles } from "./Subtitles";
import type { Subtitle } from "./subtitles";

// 광고 본편(자막 포함) 뒤에 달 엔딩(로고 5초 + 해킹위험 안내 3초)을 붙이는 공용 구성.
// 엔딩: public/endcard/ending-logo-notice.mp4 (1920x1080, 24fps, 191프레임)
export const MOON_ENDING_FRAMES = 191;

export type AdWithEndingProps = {
  main: string; // public 폴더 기준 본편 파일
  mainFrames: number; // 본편 길이(프레임)
  subtitles: Subtitle[];
  dub?: string;
  ending?: boolean;
};

export const AdWithEnding: React.FC<AdWithEndingProps> = ({ main, mainFrames, subtitles, dub, ending = true }) => {
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={mainFrames}>
          <OffthreadVideo src={staticFile(main)} style={fill} muted={Boolean(dub)} />
            {dub ? <Audio src={staticFile(dub)} /> : null}
          <Subtitles subtitles={subtitles} />
        </Series.Sequence>
        {ending ? (
            <Series.Sequence durationInFrames={MOON_ENDING_FRAMES}>
          <OffthreadVideo src={staticFile("endcard/ending-logo-notice.mp4")} style={fill} />
        </Series.Sequence>
          ) : null}
      </Series>
    </AbsoluteFill>
  );
};
