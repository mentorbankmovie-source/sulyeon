#!/usr/bin/env python3
"""뮤직비디오 초안 3개(전반·후반·아웃트로)를 노래 박자에 맞게 장면별로 다시 배치한다.
각 줄은 (원본 시작초, 원본 끝초, 노래상 시작초, 노래상 끝초). 원본에서 빠진 구간은 잘려 나간다.
사용: python3 scripts/mv-retime.py <전반.mp4> <후반.mp4> <아웃트로.mp4> <노래.mp3> <출력.mp4>
"""
import subprocess, sys, tempfile, os
FPS = 24
PART1 = [  # 노래 0~30초
    (0.000, 4.375, 0.0, 4.4),      # 전주: 전구가 켜짐
    (4.375, 8.000, 4.4, 8.0),      # 하트 클로즈업: 코옹닥, 콩닥콩닥
    (8.790, 11.92, 8.0, 11.1),     # 할머니 등장
    (11.92, 12.83, 11.1, 12.0),    # 콩! 발 구르기
    (12.83, 14.05, 12.0, 12.9),    # 닥! 부채
    (14.05, 14.67, 12.9, 13.6),    # 콩! 할아버지 한 걸음
    (14.67, 15.42, 13.6, 14.4),    # 닥! 할머니 한 걸음 (이후 멈춘 구간은 잘라냄)
    (18.10, 21.54, 14.4, 17.4),    # 당신 손을 잡을 때면
    (21.625, 23.875, 17.4, 21.3),  # 흑백 사진 속 스무 살 우리
    (23.875, 26.21, 21.3, 24.6),   # 수줍게 웃던 그날 그대로
    (26.21, 27.625, 24.6, 27.2),   # 주름진 손을 마주 잡으면 (젊은 손)
    (27.625, 28.21, 27.2, 28.2),   # (주름진 손)
    (28.21, 30.00, 28.2, 30.0),    # 그때 그 소리…
]
PART2 = [  # 노래 30~60초 (구간 안에서의 시간)
    (0.00, 2.92, 0.0, 2.3),        # …다시 들려요
    (2.92, 5.92, 2.3, 5.6),        # 오십 년 지나 물어봤어요: 가슴에 귀 대기
    (5.92, 8.75, 5.6, 9.3),        # 간주
    (8.75, 10.00, 9.3, 11.0),      # 지금도 뛰나요
    (10.00, 10.60, 11.0, 11.6),    # 정적 0.6초 (나머지 멈춘 구간은 잘라냄)
    (12.50, 13.40, 11.6, 13.3),    # 쿵! 하트가 튀어나옴
    (13.40, 16.58, 13.3, 17.3),    # 그럼요! 막이 열림
    (16.58, 19.50, 17.3, 19.6),    # 코옹닥, 콩닥콩닥: 두 사람의 하트
    (19.50, 22.54, 19.6, 23.0),    # 오십 년째 뛰는 내 맘
    (22.54, 23.46, 23.0, 24.1),    # (전원 대기)
    (23.46, 24.54, 24.1, 25.0),    # 콩! 발 구르기
    (24.54, 25.04, 25.0, 25.7),    # 닥! 박수
    (25.04, 26.96, 25.7, 27.3),    # 콩! 닥! 가슴에 손
    (26.96, 30.00, 27.3, 30.0),    # 내일도 뛰겠지요
]
PART3 = [  # 노래 60~76초
    (0.00, 3.54, 0.0, 3.4),        # 코옹— 닥 (할아버지 하트)
    (3.54, 6.17, 3.4, 6.6),        # 코옹— (할머니 하트가 부풂)
    (6.17, 7.29, 6.6, 7.7),        # 닥! 하트가 터짐
    (7.29, 13.42, 7.7, 14.0),      # 밴드 마무리
    (13.42, 16.04, 14.0, 16.04),   # 액자 두 개
]
def count(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries",
                        "stream=nb_read_packets", "-of", "csv=p=0", path], capture_output=True, text=True)
    return int(r.stdout.strip().strip(","))

def build(src, table, out):
    """장면마다 따로 만들어 프레임 수를 정확히 맞춘 뒤 이어 붙인다."""
    tmp = tempfile.mkdtemp(); files = []
    for i, (s0, s1, t0, t1) in enumerate(table):
        f0, f1 = round(s0 * FPS), round(s1 * FPS)
        n = round(t1 * FPS) - round(t0 * FPS)          # 목표 프레임 수
        k = n / max(1, f1 - f0)                         # 1보다 크면 느리게
        chain = f"trim=start_frame={f0}:end_frame={f1},setpts=(PTS-STARTPTS)*{k:.6f}"
        if k > 1.12:   # 느려지는 구간은 중간 프레임을 만들어 부드럽게
            chain += f",minterpolate=fps={FPS}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none"
        else:
            chain += f",fps={FPS}"
        chain += ",tpad=stop_mode=clone:stop=8"
        seg = os.path.join(tmp, f"s{i:02d}.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", chain, "-frames:v", str(n), "-an",
                        "-c:v", "libx264", "-crf", "12", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", str(FPS), seg], check=True)
        got = count(seg)
        assert got == n, f"segment {i}: {got} frames, wanted {n}"
        files.append(seg)
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{f}'\n" for f in files))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out], check=True)

if __name__ == "__main__":
    a, b, c, song, out = sys.argv[1:6]
    tmp = tempfile.mkdtemp()
    outs = []
    for i, (src, table) in enumerate(((a, PART1), (b, PART2), (c, PART3))):
        o = os.path.join(tmp, f"p{i}.mp4"); build(src, table, o); outs.append(o)
    total = 30 + 30 + 16.04
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", outs[0], "-i", outs[1], "-i", outs[2], "-i", song,
        "-filter_complex", f"[0:v][1:v][2:v]concat=n=3:v=1:a=0[v];[3:a]apad=whole_dur={total},afade=t=out:st={total-0.7}:d=0.7[a]",
        "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-t", str(total), "-movflags", "+faststart", out], check=True)
    for o in outs:
        print(os.path.basename(o), count(o), "frames")
