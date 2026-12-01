// 고양이 타로 본편 자막 (초 단위)
export type Subtitle = { start: number; end: number; text: string };

export const SUBTITLES: Subtitle[] = [
  { start: 1.54, end: 5.0, text: "야, 이직 고민이지? 내가 다 보여." },
  { start: 7.36, end: 9.7, text: "슥, 카드 잘 섞었다냥." },
  { start: 9.94, end: 11.95, text: "첫 카드는 지금 회사." },
  { start: 12.12, end: 13.8, text: "흠, 여기 숨은 복지가 있네." },
  { start: 13.92, end: 15.0, text: "눈에 안 보였을 뿐." },
  { start: 15.24, end: 17.45, text: "두 번째는 타이밍, 지금이야." },
  { start: 17.66, end: 19.75, text: "네 이력서, 벌써 3년 차 냄새나." },
  { start: 19.9, end: 22.35, text: "마지막 연봉, 협상할 때 이 말 해봐." },
  { start: 22.52, end: 24.2, text: "이 정도면 저도 좀 고민이 되네요." },
  { start: 24.38, end: 25.5, text: "이게 팁이야." },
  { start: 25.68, end: 27.85, text: "이직은 용기, 협상은 눈치." },
  { start: 28.0, end: 28.9, text: "둘 다 챙겨." },
];

// Seed Audio 1.5로 새로 만든 음성(public/cat-voice-seed15.wav)에 맞춘 자막 시간
export const SUBTITLES_NEW_VOICE: Subtitle[] = [
  { start: 1.54, end: 4.5, text: "야, 이직 고민이지? 내가 다 보여." },
  { start: 7.36, end: 9.75, text: "슥, 카드 잘 섞었다냥." },
  { start: 9.94, end: 11.85, text: "첫 카드는 지금 회사." },
  { start: 12.12, end: 13.88, text: "흠, 여기 숨은 복지가 있네." },
  { start: 13.92, end: 15.1, text: "눈에 안 보였을 뿐." },
  { start: 15.24, end: 17.3, text: "두 번째는 타이밍, 지금이야." },
  { start: 17.66, end: 20.0, text: "네 이력서, 벌써 3년 차 냄새나." },
  { start: 20.05, end: 22.85, text: "마지막 연봉, 협상할 때 이 말 해봐." },
  { start: 22.9, end: 24.8, text: "이 정도면 저도 좀 고민이 되네요." },
  { start: 24.85, end: 25.63, text: "이게 팁이야." },
  { start: 25.68, end: 27.9, text: "이직은 용기, 협상은 눈치." },
  { start: 28.0, end: 28.9, text: "둘 다 챙겨." },
];
