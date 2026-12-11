import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { SparkleLyrics, SPARKLE_FPS, SPARKLE_FRAMES } from "./SparkleLyrics";
import { CatTarotWithClosing, FPS, TOTAL_FRAMES } from "./CatTarotWithClosing";
import { SheepFengshui, SHEEP_FRAMES } from "./SheepFengshui";
import { OfficeAdWithClosing, OFFICE_AD_TOTAL_FRAMES } from "./OfficeAdWithClosing";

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
        id="CatTarotWithClosingNewVoice"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "synced" as const }}
      />
      <Composition
        id="CatTarotWithClosingFemaleVoice"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "synced-female" as const }}
      />
      <Composition
        id="CatTarotWithClosingFemaleConverted"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "converted-female" as const }}
      />
      <Composition
        id="CatTarotWithClosingNewVoiceV2"
        component={CatTarotWithClosing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ voice: "synced-v2" as const }}
      />
      <Composition
        id="OfficeAdWithClosing"
        component={OfficeAdWithClosing}
        durationInFrames={OFFICE_AD_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="SheepFengshui"
        component={SheepFengshui}
        durationInFrames={SHEEP_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="SparkleLyrics"
        component={SparkleLyrics}
        durationInFrames={SPARKLE_FRAMES}
        fps={SPARKLE_FPS}
        width={1080}
        height={1920}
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
