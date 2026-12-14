# 더블클릭 핑계 전문가 — Architecture & Design

## Design Movement
참조 사이트의 무드에서 가져온 **quiet digital ritual**. 어두운 화면, 넓은 여백, 느린 페이드, 한 번에 하나의 문장으로 사용자가 핑계를 고르는 행위를 작은 의식처럼 만든다.

## Core Principles
- 화면에는 현재 결정해야 할 것 하나만 둔다.
- 진지한 시각 언어와 건조한 문장의 대비를 웃음의 장치로 쓴다.
- 결과는 풍부하게, 인터페이스는 조용하게 유지한다.
- 모바일 한 손 사용을 우선하며 모든 핵심 조작은 엄지 영역에 둔다.

## Color Philosophy
거의 검은 네이비를 기본으로 사용해 참조 화면의 고요함을 만들고, 선택 상태와 성공률에만 따뜻한 앰버를 쓴다. 앰버는 경고가 아니라 '오늘의 결심'을 나타내는 유일한 신호다.

## Layout Paradigm
중앙 축을 따라 흐르는 세로 리추얼. 인트로는 화면 한가운데, 질문은 왼쪽 정렬된 작은 레이블과 큰 선택지, 결과는 얇은 세로 라인으로 연결되는 카드 스택으로 구성한다.

## Signature Elements
1. 화면 좌상단의 작은 `DOUBLECLICK / 001` 워드마크.
2. 결과 카드 옆의 얇은 세로 인덱스 라인.
3. 페이지 전환 때 들어오는 짧은 앰버 스캔 라인.

## Interaction Philosophy
선택할수록 문장이 정교해진다. 버튼은 즉각적인 팝보다 눌림과 페이드로 응답하고, 결과 생성 전 900ms의 '분석 중' 상태로 앱의 장난스러운 진지함을 보여준다.

## Animation
전체 전환 500–700ms ease-out. 선택지는 40ms 간격으로 순차 등장하고, 결과 카드에는 80ms의 stagger를 적용한다. 배경 글로우는 8초 주기의 느린 이동만 사용한다.

## Typography System
제목과 큰 결과 문장은 `Arial Rounded MT Bold`, `Nunito`, sans-serif 계열의 둥근 글자를 사용한다. 본문은 system-ui와 Pretendard fallback. 제목은 40–56px, 질문은 28–40px, 본문은 15–17px, 보조 정보는 11–12px 대문자 tracking으로 구분한다.

## Brand Essence
학원에 빠지고 싶은 순간, 말 한 줄을 대신 정리해주는 조용한 핑계 도구. 성격은 dry, calm, slightly shameless.

## Brand Voice
헤드라인: 짧고 단정하게. CTA: 명령보다 제안처럼. 예: “오늘을 설명해볼까요?” / “이 정도면 충분히 자연스럽습니다.”

## Wordmark & Logo
두 번 눌러야 켜지는 작은 사각 커서와 `DOUBLECLICK` 텍스트를 조합한다. 커서는 한 번 깜박이고, 두 번째 클릭에서 앰버로 변한다.

## Signature Brand Color
`#D6A85F` muted amber.

## Architecture
- Vite + vanilla JavaScript single-page app.
- UI state는 `intro`, `question`, `analyzing`, `results` 네 단계로 관리한다.
- 콘텐츠는 `src/main.js`의 구조화된 배열로 유지하며, 선택된 상대/상황/시점/톤에 따라 템플릿을 조합한다.
- 외부 API, 로그인, 데이터베이스 없이 클라이언트에서 즉시 생성한다.
