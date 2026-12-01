import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { CatTarotWithClosing, FPS, TOTAL_FRAMES } from "./CatTarotWithClosing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CatTarotWithClosing"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "original" as const }}
      />
      <Composition
        id="CatTarotWithClosingMaleVoice"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "male" as const }}
      />
      <Composition
        id="CatTarotWithClosingFemaleVoice"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "female" as const }}
      />
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
