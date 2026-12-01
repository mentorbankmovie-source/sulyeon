#!/usr/bin/env python3
"""Seed Audio 1.5로 한 번에 생성한 대본 음성을 문장별로 잘라
고양이 영상의 원래 대사 시작 시점에 배치한 음성 트랙을 만든다.
사용: python3 scripts/build-voice.py   (ffmpeg 필요)
결과: public/cat-voice-<이름>.wav, src/subtitles.ts 의 자막 시간도 함께 출력
"""
import json, subprocess

TEXTS = [
    "야, 이직 고민이지? 내가 다 보여.", "슥, 카드 잘 섞었다냥.", "첫 카드는 지금 회사.",
    "흠, 여기 숨은 복지가 있네.", "눈에 안 보였을 뿐.", "두 번째는 타이밍, 지금이야.",
    "네 이력서, 벌써 3년 차 냄새나.", "마지막 연봉, 협상할 때 이 말 해봐.",
    "이 정도면 저도 좀 고민이 되네요.", "이게 팁이야.", "이직은 용기, 협상은 눈치.", "둘 다 챙겨.",
]
# 원본 영상에서 각 대사가 시작하던 시점(초) - 입 모양에 맞추기 위한 기준
STARTS = [1.54, 7.36, 9.94, 12.12, 13.92, 15.24, 17.66, 19.90, 22.52, 24.38, 25.68, 28.00]
# 생성된 음성 파일 안에서 각 문장의 (시작, 끝) 초
VOICES = {
    "male": ("assets/voice/seed15-male-full.wav", [
        (0.00, 2.40), (2.60, 4.40), (4.62, 5.97), (6.29, 8.20), (8.34, 9.36), (9.64, 11.46),
        (11.72, 13.83), (14.09, 16.21), (16.48, 18.36), (18.57, 19.34), (19.62, 21.63), (21.83, 22.56)]),
    "female": ("assets/voice/seed15-female-full.wav", [
        (0.00, 2.64), (2.87, 4.69), (4.92, 6.07), (6.38, 8.08), (8.13, 9.07), (9.27, 11.00),
        (11.14, 13.35), (13.66, 15.78), (16.00, 17.94), (18.13, 18.81), (19.08, 21.10), (21.29, 22.03)]),
}
# 원본 소리를 그대로 살리는 구간(대사가 없는 곳: 시작, 카드 섞는 소리, 끝)
KEEP = [(0.0, 1.45), (4.85, 7.30), (28.75, 30.05)]
TOTAL = 30.05
GAP = 0.08  # 문장 사이 최소 간격

subs = {}
for name, (src, cuts) in VOICES.items():
    fc, labels, prev_end, subs[name] = [], [], 0.0, []
    for i, (a, b) in enumerate(KEEP):
        d = b - a
        fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,"
                  f"afade=t=out:st={d-0.08:.3f}:d=0.08,adelay={int(a*1000)}:all=1[k{i}]")
        labels.append(f"[k{i}]")
    for i, ((a, b), at) in enumerate(zip(cuts, STARTS)):
        d = b - a
        at = max(at, prev_end + GAP)
        prev_end = at + d
        fc.append(f"[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,"
                  f"afade=t=out:st={d-0.03:.3f}:d=0.03,adelay={int(at*1000)}:all=1[p{i}]")
        labels.append(f"[p{i}]")
        subs[name].append({"start": round(at, 2), "end": round(at + d + 0.25, 2), "text": TEXTS[i]})
    for i in range(len(subs[name]) - 1):  # 자막이 다음 자막과 겹치지 않게
        subs[name][i]["end"] = min(subs[name][i]["end"], subs[name][i + 1]["start"] - 0.02)
    fc.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0:duration=longest,"
              f"apad=whole_dur={TOTAL},atrim=0:{TOTAL}[out]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "public/cat-tarot.mp4", "-i", src,
                    "-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "-ac", "2",
                    f"public/cat-voice-{name}.wav"], check=True)
    print("built", f"public/cat-voice-{name}.wav")
json.dump(subs, open("src/subtitles-new-voice.json", "w"), ensure_ascii=False, indent=1)
