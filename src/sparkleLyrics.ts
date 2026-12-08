// "최종반짝반짝" 영상 가사 자막 (초 단위)
// 박자: 약 128.5BPM (한 박 0.467초). "반짝" 하나가 2박(0.934초), "반짝반짝"이 한 마디(1.868초).
export type LyricKind = "verse" | "sparkle" | "shout";
export type Lyric = { start: number; end: number; text: string; kind: LyricKind };

const BAR = 1.868;
const bars = (from: number, count: number, text: string, kind: LyricKind): Lyric[] =>
  Array.from({ length: count }, (_, i) => ({
    start: from + i * BAR,
    end: from + (i + 1) * BAR,
    text,
    kind,
  }));

export const SPARKLE_LYRICS: Lyric[] = [
  // 1절
  { start: 8.6, end: 10.71, text: "병아리가 춤을 춰", kind: "verse" },
  // 펭귄 화면으로 바뀌는 순간(원본 소리 기준 10.71초)에 맞춰 자막을 넘긴다
  { start: 10.71, end: 12.5, text: "펭귄도 춤을 춰", kind: "verse" },
  { start: 12.5, end: 14.42, text: "개구리가 뛰어올라", kind: "verse" },
  { start: 14.42, end: 16.22, text: "크리스마스가 왔어", kind: "verse" },
  // 후렴 1 (네 마디)
  ...bars(16.26, 4, "반짝반짝", "sparkle"),
  // 24~33초 대사("와~", "나도 반짝이고 싶어!")는 영상에 이미 글씨가 들어 있어 넣지 않는다
  // 햄스터 구간 (음성 인식이 불확실한 부분: 확인 필요)
  { start: 40.0, end: 40.95, text: "반짝!", kind: "shout" },
  { start: 40.95, end: 41.88, text: "짝!", kind: "shout" },
  { start: 41.88, end: 42.82, text: "반짝!", kind: "shout" },
  { start: 42.82, end: 43.6, text: "짝!", kind: "shout" },
  { start: 43.78, end: 44.26, text: "하나!", kind: "shout" },
  { start: 44.26, end: 44.72, text: "하나! 둘!", kind: "shout" },
  { start: 44.72, end: 45.45, text: "하나! 둘! 셋!", kind: "shout" },
  { start: 45.62, end: 47.1, text: "크리스마스가 왔어!", kind: "verse" },
  // 후렴 2 (네 마디) + 마무리
  ...bars(47.13, 4, "반짝반짝", "sparkle"),
  { start: 55.3, end: 56.79, text: "반짝!", kind: "sparkle" },
];
