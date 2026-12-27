# Hau Community App Store (umbrelOS)

ハウ의 개인 홈페이지를 umbrelOS 앱으로 설치하기 위한 커뮤니티 앱 스토어입니다.
구조는 공식 템플릿을 따릅니다: https://github.com/getumbrel/umbrel-community-app-store

- `umbrel-app-store.yml` — 스토어 ID(`hau`)와 이름
- `hau-homepage/` — 홈페이지 (Caddy 웹서버, 비밀값 없음)
- `hau-dulle/` — 둘레, 친구와 쓰는 마인드맵·사진 앱 (Node, 비밀값 없음). 코드는 `app.tgz.b64.template` 에 묶여 있음
- `hau-ai-center/` — AI 작업 센터, 대화·전사·그림·자동화·비서를 한 화면에서 쓰는 앱 (Node·Python, 비밀값 없음). 코드는 `app.tgz.b64.template` 에 묶여 있음

이 저장소에는 토큰·비밀번호 같은 비밀값이 없어서 공개 저장소로 두어도 안전합니다.
