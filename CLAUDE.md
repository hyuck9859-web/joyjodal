# 즐거운조달 디자인 시안

joyjodal.kr 디자인·UI/UX 개선 외주. 원본/A안/B안을 한 링크에서 좌측 하단 버튼으로 바꿔 보는 정적 페이지다. 빌드 과정은 없다.

## 배포
- 공유 링크: https://hyuck9859-web.github.io/joyjodal/ (`#a`, `#b`로 각 안 바로 열기)
- `main`에 푸시하면 GitHub Pages가 `docs/`를 자동 배포한다. 보통 몇 분 안에 반영된다.
- 푸시하려면 이 레포의 쓰기 권한(collaborator)이 있는 GitHub 계정이 필요하다. Claude 계정은 무엇이든 상관없다.
- 레포가 공개 상태다. 의뢰인 정보, 비밀값, 테스트 계정을 커밋하지 않는다.

## 파일
- `docs/index.html` — 전환 버튼이 있는 껍데기. 세 안을 iframe으로 띄운다. `#original`, `#a`, `#b`로 바로 열 수 있다.
- `docs/original.html` — 실제 홈페이지 클론. 비교 기준이므로 고치지 않는다.
- `docs/a.html`, `docs/b.html` — A안, B안. 디자인 작업은 여기서 한다.
- `docs/assets/preview.js` — 폼 전송을 막는다. 모든 안에서 맨 마지막 스크립트로 유지한다.
- `docs/proposal.html` — 의뢰인에게 공유하는 개선 제안서. 내용이 암호화되어 있어 직접 고치지 않는다. 여는 열쇠는 공유 링크의 `#` 뒤에만 있다. 열쇠나 전체 링크를 커밋하지 않는다.
- `ROADMAP.md` — 단계, 일정, 할 일의 기준본.

## 규칙
- A안·B안의 디자인 방향은 의뢰인(레포 주인)이 정한다. 방향을 받기 전에 임의로 디자인하지 않는다.
- 안을 완성하면 `docs/index.html`의 `notes`에서 그 안의 "작업 전" 문구를 비운다.
- 입력값을 실제 서비스나 외부로 보내지 않는다. `noindex` 메타를 유지한다.
- 할 일을 끝내거나 일정이 바뀌면 같은 커밋에서 `ROADMAP.md`의 체크와 상태를 고친다.
- 작업 전에 `git pull`, 작업 후 커밋하고 푸시한다. 여러 계정이 함께 고치므로 GitHub를 기준본으로 삼는다.

## 미리보기
`python -m http.server 4173 --directory docs` 실행 후 http://localhost:4173

데스크톱(1280px)과 모바일(375px)에서 모두 확인한다.
