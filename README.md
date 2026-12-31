# 무쇠 MUSOE — 연희동 주철 배전소

서울 연희동에서 3kg 주철 드럼으로 매주 화요일과 목요일 아침 소량 배전하는 단일 원산지 커피 배전소 브랜드와 웹사이트 작업물입니다.

## 브랜드 컨셉

- **브랜드명**: 무쇠 (MUSOE)
- **세계관**: 주철(Cast Iron) 드럼의 느린 복사열과 종이 필터 추출에 집중하는 1인 소량 배전소 및 6석 시음 바
- **색상 체계 (3색 제한)**
  - 지류 `#F3EFE7` (바탕)
  - 무쇠 `#1A1917` (본문, 선, 기본 버튼)
  - 산화철 `#7A4B2E` (보조 강조)
- **시각 원칙**: 그라데이션, 유리 질감 카드, 이모지, 과장된 홍보 문구를 배제하고 여백, 1px 구분선, 한국어 세리프/산세리프/고정폭 타이포그래피 중심으로 구성

## 구성 요소

- **커스텀 로고**: [`assets/logo.svg`](assets/logo.svg) — 주철 드럼 단면과 한글 자음 `ㅁ`을 단순화한 기하학 인장 및 워드마크
- **브랜드 및 제품 사진 (6종)**: 동일한 자연광(좌측 북향 흐린 채광), 석재 선반, 회반죽 벽면, 35mm 필름 톤으로 통일해 제작
  - `assets/images/hero-roaster.jpg` — 연희동 배전실 3kg 주철 드럼 로스터
  - `assets/images/package-lineup.jpg` — 미표백 면지 200g 패키지 3종 (`01`, `02`, `03`)
  - `assets/images/bean-01.jpg` — NO. 01 에티오피아 구지 우라가
  - `assets/images/bean-02.jpg` — NO. 02 콜롬비아 우일라 라 프라데라
  - `assets/images/bean-03.jpg` — NO. 03 과테말라 우에우에테낭고 엘 인헤르토
  - `assets/images/space-counter.jpg` — 연희동 6석 단일 바 카운터
- **실제 사이트 구성**: 배전 철학 및 기준표, 원두 3종(산지·고도·품종·가공·배전도·컵 노트·추출 레시피·용량/분쇄 선택·가격), 정기구독 구성기(주기·용량·취향·다음 배전일 자동 계산), 연희동 매장 및 시음 메뉴, 슬라이드 장바구니

## 화면 스크린샷

![히어로](screenshots/01-hero.png)
![원두 패키지 라인업](screenshots/02-beans-lineup.png)
![원두 3종 카탈로그](screenshots/03-beans-catalog.png)
![정기구독 안내](screenshots/04-subscription.png)
![연희동 매장](screenshots/05-space.png)
![방문 안내 및 푸터](screenshots/06-space-footer.png)

## 로컬 실행

별도 빌드 도구 없이 정적 파일로 실행할 수 있습니다.

```bash
python3 -m http.server 8080
```
