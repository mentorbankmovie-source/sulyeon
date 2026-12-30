import { CharityAd, CHARITY_FRAMES } from "./CharityAd";
import { RemainAd, REMAIN_FRAMES } from "./RemainAd";
import { DonationAd, DONATION_FRAMES } from "./DonationAd";
import { BatteryAd, BATTERY_FRAMES } from "./BatteryAd";
import { DELIVERY_MAIN_FRAMES, DELIVERY_SUBTITLES } from "./deliverySubtitles";
import { Fail2027Ad, FAIL2027_FRAMES } from "./Fail2027Ad";
import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { SparkleLyrics, SPARKLE_FPS, SPARKLE_FRAMES } from "./SparkleLyrics";
import { CatTarotWithClosing, FPS, TOTAL_FRAMES } from "./CatTarotWithClosing";
import { SajuEndCard, END_CARD_FPS, END_CARD_FRAMES } from "./SajuEndCard";
import { SheepFengshui, SHEEP_FRAMES } from "./SheepFengshui";
import { AdWithEnding, MOON_ENDING_FRAMES } from "./AdWithEnding";
import { LectureAd, LECTURE_TOTAL_FRAMES } from "./LectureAd";
import { KING_MAIN_FRAMES, KING_SUBTITLES } from "./kingSubtitles";
import { DESSERT_SUBTITLES } from "./dessertSubtitles";
import { SOCCER_MAIN_FRAMES, SOCCER_SUBTITLES } from "./soccerSubtitles";
import { TEAMLEAD_MAIN_FRAMES, TEAMLEAD_SUBTITLES } from "./teamleadSubtitles";
import { GRANDMA_SUBTITLES } from "./grandmaSubtitles";
import { AiVsSaju, AI_VS_FRAMES } from "./AiVsSaju";
import { FAMILY_SUBTITLES } from "./familySubtitles";
import { RABBIT_SUBTITLES } from "./rabbitSubtitles";
import { SheepWithEnding, SHEEP_WITH_ENDING_FRAMES } from "./SheepWithEnding";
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
        id="SajuEndCardMoon"
        component={SajuEndCard}
        durationInFrames={END_CARD_FRAMES}
        fps={END_CARD_FPS}
        width={1920}
        height={1080}
        defaultProps={{ theme: "moon" as const }}
      />
      <Composition
        id="SajuEndCardDawn"
        component={SajuEndCard}
        durationInFrames={END_CARD_FRAMES}
        fps={END_CARD_FPS}
        width={1920}
        height={1080}
        defaultProps={{ theme: "dawn" as const }}
      />
      <Composition
        id="SheepWithEnding"
        component={SheepWithEnding}
        durationInFrames={SHEEP_WITH_ENDING_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RabbitWithEnding"
        component={AdWithEnding}
        durationInFrames={721 + MOON_ENDING_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ main: "rabbit/main.mp4", mainFrames: 721, subtitles: RABBIT_SUBTITLES }}
      />
      <Composition
        id="FamilyWithEnding"
        component={AdWithEnding}
        durationInFrames={721 + MOON_ENDING_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ main: "family/main.mp4", mainFrames: 721, subtitles: FAMILY_SUBTITLES }}
      />
      <Composition id="LectureAd" component={LectureAd} durationInFrames={LECTURE_TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="AiVsSaju" component={AiVsSaju} durationInFrames={AI_VS_FRAMES} fps={FPS} width={1080} height={1920} />
      <Composition id="KingAd" component={AdWithEnding} durationInFrames={KING_MAIN_FRAMES + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "king/main.mp4", mainFrames: KING_MAIN_FRAMES, subtitles: KING_SUBTITLES }} />
      <Composition id="DessertAd" component={AdWithEnding} durationInFrames={721 + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "dessert/main.mp4", mainFrames: 721, subtitles: DESSERT_SUBTITLES, dub: "dessert/dub.wav" }} />
      <Composition id="SoccerAd" component={AdWithEnding} durationInFrames={SOCCER_MAIN_FRAMES + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "soccer/main.mp4", mainFrames: SOCCER_MAIN_FRAMES, subtitles: SOCCER_SUBTITLES }} />
      <Composition id="TeamleadAd" component={AdWithEnding} durationInFrames={TEAMLEAD_MAIN_FRAMES + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "teamlead/main.mp4", mainFrames: TEAMLEAD_MAIN_FRAMES, subtitles: TEAMLEAD_SUBTITLES }} />
      <Composition id="DeliveryAd" component={AdWithEnding} durationInFrames={DELIVERY_MAIN_FRAMES + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "delivery/main.mp4", mainFrames: DELIVERY_MAIN_FRAMES, subtitles: DELIVERY_SUBTITLES }} />
      <Composition id="Fail2027Ad" component={Fail2027Ad} durationInFrames={FAIL2027_FRAMES} fps={FPS} width={1080} height={1920} />
      <Composition id="BatteryAd" component={BatteryAd} durationInFrames={BATTERY_FRAMES + MOON_ENDING_FRAMES} fps={FPS} width={1280} height={720} />
      <Composition id="WaterAd" component={AdWithEnding} durationInFrames={907 + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "water/main.mp4", mainFrames: 907, subtitles: [] }} />
      <Composition id="DonationAd" component={DonationAd} durationInFrames={DONATION_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="RemainAd" component={RemainAd} durationInFrames={REMAIN_FRAMES} fps={FPS} width={1080} height={1920} />
      <Composition id="CharityAd" component={CharityAd} durationInFrames={CHARITY_FRAMES} fps={FPS} width={1080} height={1920} />
      <Composition id="GrandmaAd" component={AdWithEnding} durationInFrames={721 + MOON_ENDING_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{ main: "grandma/main.mp4", mainFrames: 721, subtitles: GRANDMA_SUBTITLES, dub: "grandma/dub.wav" }} />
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
