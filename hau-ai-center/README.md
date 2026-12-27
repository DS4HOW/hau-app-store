# AI 작업 센터

집 서버(umbrelOS)에서 하는 AI 일을 한 화면에 모은 앱이에요. 대화·요약·번역은 Ollama, 전사는 faster-whisper, 그림은 ComfyUI가 계산하고 n8n과 OpenClaw는 연결해서 써요.

- 코드는 `app.tgz.b64.template` 하나에 묶여 있어요. 풀어 보기: `base64 -d app.tgz.b64.template | tar xz`
- 비밀번호나 키는 들어 있지 않아요. 연결 키는 설치한 서버의 앱 데이터에만 저장돼요.
- 전사 엔진과 그림 엔진은 처음 켤 때 정해 둔 버전으로 PyPI와 GitHub에서 받아요.
- 글꼴: Pretendard (SIL OFL 1.1), 아이콘: Lucide (ISC)
