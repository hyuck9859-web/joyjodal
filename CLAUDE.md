# 즐거운조달 디자인 시안

joyjodal.kr 디자인·UI/UX 개선 외주. 원본/A안/B안을 한 링크에서 좌측 하단 버튼으로 바꿔 보는 정적 페이지다. 빌드 과정은 없다.

## 파일
- `site/index.html` — 전환 버튼이 있는 껍데기. 세 안을 iframe으로 띄운다. `#original`, `#a`, `#b`로 바로 열 수 있다.
- `site/original.html` — 실제 홈페이지 클론. 비교 기준이므로 고치지 않는다.
- `site/a.html`, `site/b.html` — A안, B안. 디자인 작업은 여기서 한다.
- `site/assets/preview.js` — 폼 전송을 막는다. 모든 안에서 맨 마지막 스크립트로 유지한다.

## 규칙
- A안·B안의 디자인 방향은 의뢰인(레포 주인)이 정한다. 방향을 받기 전에 임의로 디자인하지 않는다.
- 안을 완성하면 `site/index.html`의 `notes`에서 그 안의 "작업 전" 문구를 비운다.
- 입력값을 실제 서비스나 외부로 보내지 않는다. `noindex` 메타를 유지한다.
- 작업 전에 `git pull`, 작업 후 커밋하고 푸시한다. 여러 계정이 함께 고치므로 GitHub를 기준본으로 삼는다.

## 미리보기
`python -m http.server 4173 --directory site` 실행 후 http://localhost:4173

데스크톱(1280px)과 모바일(375px)에서 모두 확인한다.
