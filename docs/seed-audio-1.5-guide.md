# Seed Audio 1.5 음성·내레이션 제작 규칙 (Higgsfield CLI)

Higgsfield CLI로 Seed Audio 1.5를 써서 영상용 캐릭터 대사와 광고 내레이션을 만드는 규칙이다.
`sulyeon` 저장소의 고양이 타로 광고를 만들면서 실제로 통과한 방법만 "검증됨"으로 적었고,
외부 가이드에서 읽었지만 직접 해보지 않은 내용은 "미검증"으로 표시했다.

## 1. 준비

### 1-1. 클라우드 환경 네트워크 허용 목록
Claude Code 클라우드 환경에서는 아래 주소를 환경의 허용 호스트에 넣어야 한다.

```
api.higgsfield.ai
higgsfield.ai
cloud.higgsfield.ai
clerk.higgsfield.ai
fnf-api-gw.higgsfield.ai
fnf.higgsfield.ai
upload.higgsfield.ai
d2ol7oe51mr4n9.cloudfront.net
d8j0ntlcm91z4.cloudfront.net
release-assets.githubusercontent.com
```

### 1-2. 설치와 로그인 (세션마다)
```bash
npm i -g @higgsfield/cli
higgsfield auth login          # 포트 옵션을 붙이지 않는다 (기본 8765만 등록돼 있음)
higgsfield workspace list
higgsfield workspace set <워크스페이스 ID>
```
클라우드에서는 브라우저가 없으므로 이렇게 한다.
1. `/root/higgsfield-auth-*/sign-in.html` 안의 `clerk.higgsfield.ai/oauth/authorize...` 주소를 사람에게 준다.
2. 사람이 PC 브라우저에서 승인하면 `http://localhost:8765/callback?code=...` 주소로 넘어가며 오류 화면이 뜬다.
3. 그 주소를 받아 컨테이너 안에서 `curl --noproxy localhost "<주소>"` 로 호출하면 로그인이 끝난다.

## 2. 어떤 방법을 쓸지 고르기

| 만들 것 | 방법 | 비용(30초 기준) |
|---|---|---|
| 화면 속 캐릭터가 말하는 대사 (입 모양 맞춤) | **A. 영상 참고 생성** | 약 14.75 크레딧 |
| 화면에 말하는 사람이 없는 내레이션 | **B. 글만으로 생성** | 약 0.9 크레딧 (16초) |
| 마음에 든 연기는 두고 목소리만 교체 | **C. 음성 변환** | 3 크레딧 |
| 배경음악 | **D. 음악 모델** | 약 4.7 크레딧 (32초) |

실행 전에 `higgsfield generate cost <모델> <같은 옵션>` 으로 비용을 먼저 확인한다.

## 3. 방법 A — 영상의 입 움직임에 맞춘 캐릭터 대사 (검증됨, 합격 방식)

### 규칙
1. **영상에서 소리를 반드시 뺀다.** 원본 소리가 있는 영상은 `nsfw` 상태로 실패했다.
   ```bash
   ffmpeg -i input.mp4 -an -c:v copy silent.mp4
   ```
2. **대본 전체를 한 번에 생성한다.** 줄마다 따로 만들면 목소리와 톤이 달라진다.
3. **프롬프트는 아래 형식을 지킨다.**
   - 맨 위에 "따옴표 안의 글만 읽는다" 문장을 넣는다.
   - `[화자]` 칸에 목소리를 구체적으로 적는다: 성우 종류, 나이대, 음높이, 음색(허스키 등), 말투, 속도.
   - `[타임라인]` 칸에 줄마다 `화자 (연기 지시): [시작s:끝s] "대사"` 로 쓴다.
   - 대사는 한 글자도 빼지 않고 따옴표 안에 쓴다. "영상에 맞춰 더빙해줘"만 쓰지 않는다.
   - 음악을 따로 깔 거면 "음악은 넣지 않는다"고 명시한다.
4. **시간은 원본 대사가 나오던 구간으로 지정한다.** 원본에 음성이 있으면 음성 인식(whisper 등)으로 줄별 시작·끝을 재서 쓴다.
5. **"맛"은 질감과 캐릭터 설정에서 나온다.** "차분하고 매력적인 30대"처럼 무난한 설명은 내레이터 같은 밋밋한 소리가 났다.
   "허스키", "걸걸한", "능글맞은", "감초 조연 전문 베테랑 성우"처럼 질감과 캐릭터 유형을 적는다.

### 합격한 프롬프트 (한국어, 그대로 통과)
```
따옴표 안의 글만 읽는다. 화자 이름, 시간 표기, 괄호 속 지시문은 소리 내어 읽지 않는다. 참고 영상의 화면 동작과 입 움직임에 맞춰 대사와 소리를 만든다. 대사는 한국어. 음악은 넣지 않는다. 촛불 켜진 조용한 방의 은은한 공간음을 깔고, 카드를 섞고 내려놓는 소리만 화면 동작에 맞춰 넣는다.

[화자]
고양이: 안경 쓴 고양이 타로 마스터. 한국 애니메이션 전문 남자 성우가 연기하는 40대 남성 목소리. 낮은 음높이, 허스키한 음색. 능글맞고 건방지지만 속정 깊은 말투. 느긋한 속도로 말끝을 늘이고 강약과 쉼을 살려 맛깔나게 연기한다.

[타임라인]
고양이 (다 안다는 듯 능청스럽게): [1.5s:4.8s] "야, 이직 고민이지? 내가 다 보여."
고양이 (카드를 섞으며 흥얼거리듯): [7.4s:9.4s] "슥, 카드 잘 섞었다냥."
고양이 (진지하게): [9.9s:11.7s] "첫 카드는 지금 회사."
...
```

### 실행
```bash
higgsfield generate create seed_audio_1_5 \
  --prompt "$(cat prompt.txt)" \
  --video-references ./silent.mp4 \
  --format wav --sample_rate 48000 --wait --wait-timeout 12m
```
결과는 영상 길이와 같은 한 개의 음성 파일이다. 대사 사이 공간음도 같이 생성되므로, 영상의 원래 소리를 끄고 이 파일로 통째로 바꾼다.

## 4. 방법 B — 글만으로 내레이션 (검증됨)

### 규칙
1. 프롬프트는 `목소리 설명: "읽을 문장"` 형식으로 쓴다. 설명은 읽지 않고 따옴표 안만 읽는다.
2. 목소리 설명에는 성별, 나이대, 톤, 용도를 넣는다.
3. 길이는 조절할 수 없으므로 **두 번 생성해서 화면 길이에 맞는 쪽을 고른다.** 같은 문장이 15.9초와 19.7초로 나왔다.
4. 화면보다 길면 `--speech_rate` 를 올리거나 마지막 화면을 멈춰 늘린다.
5. 브랜드명 같은 고유명사는 발음이 뭉개질 수 있으니 사람이 꼭 들어본다.

### 통과한 프롬프트
```
차분하고 신뢰감 있는 40대 한국 여성 성우, 따뜻하고 낮은 톤의 또렷한 광고 내레이션: "AI는 당신의 이야기를 모두 저장합니다. 저장된 내 고민은 언젠가 해킹될 수 있습니다. 사주천궁은 상담 내용을 절대 녹음하지 않습니다. 고객과 선생님도 녹취 금지, 비밀은 서버에도 남지 않습니다."
```

### 실행
```bash
higgsfield generate create seed_audio_1_5 --prompt "$(cat narration.txt)" \
  --format wav --sample_rate 48000 --wait
```

## 5. 방법 C — 연기는 두고 목소리만 바꾸기 (검증됨)

```bash
higgsfield voices list                       # 기본 목소리 115개 (이름만 나오고 성별·설명은 없음)
higgsfield generate workflow voice_change \
  --video ./video_with_voice.mp4 --voice_id <ID> --voice_type preset --wait
```
- 말투, 쉼, 타이밍은 그대로 유지된다.
- 억양 폭이 원본보다 줄어든다(12.7 → 10.2반음). 목소리마다 결과 차이가 커서 2~3개를 시험해 고른다.
- 결과 음량이 작게 나오므로(약 -28dB) 올려서 쓴다.

## 6. 방법 D — 배경음악 (검증됨)

Seed Audio 1.5가 만든 음악은 잡음이 섞일 수 있다고 외부 리뷰가 지적한다. 음악은 음악 모델로 따로 만든다.
```bash
higgsfield generate create elevenlabs_music_v2_5 \
  --prompt "Instrumental background music ... sparse arrangement that leaves room for voice-over ... No vocals." \
  --duration 32 --force_instrumental true --wait
```
- 대사 밑에는 원래 크기의 25% 정도로 깐다.
- 이미 음악이 있는 구간(클로징 등)에는 겹치지 않는다.

## 7. 옵션 값

| 옵션 | 값 | 비고 |
|---|---|---|
| `--format` | wav, mp3, pcm, ogg_opus | 편집용은 wav |
| `--sample_rate` | 48000 권장 | ogg_opus는 48000만 가능 |
| `--speech_rate` | -50 ~ +100 | 광고 낭독은 -15 ~ +20이 자연스럽다고 함. 15를 써서 통과 |
| `--pitch_rate` | -12 ~ +12 반음 | 미검증 |
| `--loudness_rate` | -50 ~ +100 | 미검증 |
| `--audio-references` | 최대 6개 | 목소리 고정용 |
| `--video-references` | 1개 | 입 모양 맞춤용 |
| `--voice_style` | 글 | `--voice_id` 를 하나 지정했을 때만 쓸 수 있다 |

## 8. 실패 사례와 해결

| 증상 | 원인 | 해결 |
|---|---|---|
| 작업이 `nsfw` 로 끝남 | 원본 음성이 든 영상·음성을 입력함 | 소리를 뺀 영상을 넣는다 |
| 입 모양과 안 맞음 | 음성을 따로 만들어 끼워 넣음 | 방법 A(영상 참고)로 만든다 |
| 줄마다 목소리가 다름 | 줄별로 따로 생성함 | 대본 전체를 한 번에 생성한다 |
| 밋밋하고 맛이 없음 | 목소리 설명이 무난함 | 질감·캐릭터 유형을 구체적으로 적는다 |
| 원본 목소리가 그대로 나옴 | 원본 음성을 참고 음성으로 넣음 | 참고 음성을 빼고 설명으로 만든다 |
| `rate_limit_reached` | 동시 작업 8개 한도 | 동시에 7개 이하로 돌린다 |
| `No workspace selected` | 워크스페이스 미선택 | `higgsfield workspace set <ID>` |
| 업로드·다운로드 실패 | 허용 호스트 누락 | 1-1 목록을 추가한다 |
| 음원 분리(`--mode stem_separation`)가 `nsfw` | 원인 미확인 | 대사 없는 구간만 원본 소리를 살리는 식으로 우회 |

## 9. 생성 후 확인 (사람이 듣기 전 자동 점검)

1. 음성 인식으로 대사 내용과 줄별 시작 시간을 확인한다. 고유명사는 인식기가 틀릴 수 있다.
2. 길이가 영상과 같은지 확인한다.
3. 음량을 맞춘다. 생성할 때마다 평균 음량이 -20 ~ -24dB로 달랐다.
4. **연기의 맛, 발음, 자연스러움은 반드시 사람이 듣고 판단한다.**

## 10. 외부 가이드에서 읽은 것 (미검증)

- 참고 음성은 2~30초, 깨끗한 음성으로 넣고 프롬프트에서 "참고 음성 1번을 화자 A로"처럼 번호로 지정한다.
- 영상 입력은 4~360초, 720p~1080p. 480p와 4K는 거부된다.
- 대사 사이는 0.3~0.5초 띄운다. 모든 소리에 시간을 걸지 말고 꼭 맞아야 하는 것만 지정한다.
- 음악 크기는 말로 조절한다: 대사 구간은 "low volume under voice, secondary to dialogue", 음악이 주인공인 구간은 "featured, prominent foreground music".
- 시간을 지정해도 가끔 대사가 입보다 1초쯤 먼저 나온다. 그 구간만 잘라 다시 생성해 이어 붙일 수 있다.
- 일부 플랫폼은 대사 없이 효과음·음악만 생성하는 것을 지원하지 않는다.

## 출처

- 공식: [ByteDance Seed — Introducing Seed Audio 1.5](https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production)
- 공식: [Higgsfield CLI](https://github.com/higgsfield-ai/cli), [Higgsfield skills](https://github.com/higgsfield-ai/skills)
- 비공식: [Evolink — How to Use Seed Audio 1.5](https://evolink.ai/blog/how-to-use-seed-audio-1-5)
- 비공식: [Atlas Cloud — Seed Audio 1.5 Review](https://www.atlascloud.ai/blog/tips/seed-audio-1-5-review)
