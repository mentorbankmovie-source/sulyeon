import type { Subtitle } from "./subtitles";

// 행운 배송 광고 (쪽지 장면 삭제 + 복도 장면 교체본, 683프레임) 자막
export const DELIVERY_MAIN_FRAMES = 683;
export const DELIVERY_SUBTITLES: Subtitle[] = [
  { start: 1.6, end: 2.95, text: "배송 왔습니다!" },
  { start: 3.5, end: 4.75, text: "지금은 안 돼." },
  { start: 5.0, end: 6.3, text: "그냥 대답하지 말아야겠다." },
  { start: 8.85, end: 10.6, text: "고객님! 안 계시나요?" },
  { start: 12.65, end: 14.75, text: "안 계시니 어쩔 수 없군." },
  { start: 16.5, end: 18.5, text: "다음 분께 배송하겠습니다." },
  { start: 20.9, end: 22.9, text: "우와! 복권 당첨이다!" },
  { start: 23.35, end: 25.05, text: "준비하지 못해 기회를 놓쳤습니다." },
  { start: 25.25, end: 26.3, text: "다음은 언제 올까요?" },
];
