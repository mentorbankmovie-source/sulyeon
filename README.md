# sulyeon — 고양이 타로 광고 영상 (Remotion)

## 완성본
- `final/cat-tarot-male-v2.mp4` — **합격본** (남성 성우 v2, 자막 + 클로징 내레이션 + 배경음악, 50.6초)
- `final/cat-tarot-male.mp4`, `final/cat-tarot-female-1-auntie.mp4`, `final/cat-tarot-female-2-converted.mp4` — 다른 목소리 버전

## 다시 렌더링
```bash
npm install
npx remotion render CatTarotWithClosingNewVoiceV2 out/cat-tarot-new-voice-v2.mp4 --crf=18
```
컴포지션은 `src/Root.tsx`, 편집 구성은 `src/CatTarotWithClosing.tsx`, 자막은 `src/subtitles.ts`.

## 합격한 음성 제작 방법 (Higgsfield Seed Audio 1.5)
1. 영상에서 소리를 뺀다: `ffmpeg -i public/cat-tarot.mp4 -an -c:v copy cat_silent.mp4`
   (소리가 있는 영상을 넣으면 Higgsfield 필터에 걸려 실패했다.)
2. 소리 뺀 영상을 참고 영상으로 넣고 생성한다:
   ```bash
   higgsfield generate create seed_audio_1_5 --prompt "$(cat assets/voice/seed15-video-synced-v2-prompt.txt)" \
     --video-references ./cat_silent.mp4 --format wav --sample_rate 48000 --wait
   ```
3. 프롬프트 형식 (`assets/voice/seed15-video-synced-v2-prompt.txt`):
   - 맨 위: "따옴표 안의 글만 읽는다. 화자 이름, 시간 표기, 괄호 속 지시문은 읽지 않는다."
   - `[화자]`: 성우 종류, 나이대, 음높이, 음색, 말투, 속도
   - `[타임라인]`: 줄마다 `화자 (연기 지시): [시작s:끝s] "대사"`
4. 클로징 내레이션과 배경음악 프롬프트도 `assets/voice/`에 있다.
