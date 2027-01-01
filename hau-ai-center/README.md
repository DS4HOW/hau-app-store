# AI 작업 센터

집 서버(umbrelOS)에서 하는 AI 일을 한 화면에 모은 앱이에요. 대화·요약·번역은 Ollama, 전사는 faster-whisper, 그림은 ComfyUI, 그림체 학습은 musubi-tuner가 계산하고 n8n과 OpenClaw는 연결해서 써요.

- 코드는 `app.tgz.b64.template` 하나에 묶여 있어요. 풀어 보기: `base64 -d app.tgz.b64.template | tar xz`
- 비밀번호나 키는 들어 있지 않아요. 연결 키는 설치한 서버의 앱 데이터에만 저장돼요.
- 전사 엔진과 그림 엔진은 처음 켤 때, 학습 엔진은 처음 학습할 때, 음성 비서는 처음 켤 때 정해 둔 버전으로 PyPI와 GitHub에서 받아요.
- 글꼴: Pretendard (SIL OFL 1.1), 아이콘: Lucide (ISC), PDF 읽기: PDF.js (Apache-2.0, 전문은 묶음 안 `web/pdf/license.txt`)
- 그림 모델은 이 저장소에 들어 있지 않고, 고른 것만 Hugging Face에서 받아요. 라이선스는 모델마다 달라요: FLUX.2 klein 4B와 Z-Image-Turbo는 Apache 2.0, Anima는 CircleStone Labs 비상업용, Krea 2는 Krea 2 Community License, Qwen-Image 2.1은 Qwen Research License(비상업용)예요.
- 음성 비서: 마이크와 스피커는 같은 서버의 음악 재생기가 쓰는 PulseAudio 소켓(`/home/umbrel/yt-music/pulse`)으로만 써요. 들은 소리는 파일로 저장하지 않아요. 날씨는 [Open-Meteo](https://open-meteo.com/)(CC BY 4.0, 무료 사용은 비상업용), 공휴일은 한국천문연구원 월력요항과 구글의 한국 공휴일 달력이에요.
- 음성 모델도 이 저장소에 들어 있지 않고 GitHub에서 받아 지문(sha256)을 확인해요: [SenseVoiceSmall](https://github.com/FunAudioLLM/SenseVoice)(FunASR Model License, sherpa-onnx용으로 바꾼 것), Supertonic 3(OpenRAIL-M), 3D-Speaker ERes2NetV2와 Silero VAD, [openWakeWord](https://github.com/dscripka/openWakeWord)의 호출어 모델(CC BY-NC-SA 4.0, 비상업용).
