# 무쇠 MUSOE V2 — 인터랙티브 강화 버전

서울 연희동 주철 배전소 브랜드 **무쇠(MUSOE)**의 V2 인터랙티브 버전입니다 (`v2` 브랜치). 기존 정적 브랜드 톤(여백, 타이포그래피, 3색 기조, 무광 질감)을 유지하면서 Awwwards 수준의 모션·도구·접근성 인터랙션을 단일 HTML + 분리된 CSS/JS 구조(외부 라이브러리는 CDN GSAP + ScrollTrigger만 사용)로 구현했습니다.

## 1~10번 인터랙션 구현 체크리스트

| 번호 | 항목 | 구현 여부 | 구현 방식 |
| --- | --- | --- | --- |
| 1 | 히어로 멀티 레이어 패럴랙스 | 완료 | 배경 로스터(`hero-roaster.jpg`), 제품 플레이트(`bean-01.jpg`), 타이포 3개 레이어에 서로 다른 속도(`data-parallax-x/y`, `data-scroll-y`) 적용. 데스크톱은 `pointermove` + rAF 보간(`translate3d`), 모바일은 `deviceorientation` + 스크롤 패럴랙스 대체 |
| 2 | 스크롤 연동 애니메이션 | 완료 | GSAP `ScrollTrigger` 기반 섹션 스태거(`opacity`/`translateY`), `scaleY` 커튼 기반 이미지 마스크 리빌, 배전 지표 4종(`3.0kg`, `185°C`, `7일`, `2,150m`) 숫자 카운트업 |
| 3 | 원두 3종 3D 틸트·글레어 & 상세 모달 | 완료 | 데스크톱 포인터 기준 `rotateX`/`rotateY` 3D 틸트와 중성 지류 톤 글레어(`transform`/`opacity`). 클릭 시 등고선 지형도 SVG 배경과 5축 테이스팅 바 차트(`scaleX` 애니메이션)를 포함한 상세 모달 표시 |
| 4 | 장바구니 동작·영속화·비행 애니메이션 | 완료 | 담기·수량 변경·삭제·전체 비우기·배송비 조건(40,000원 이상 또는 구독 포함 무료)·합계 계산. `localStorage(musoe_v2_cart)` 영속화 및 담을 때 썸네일이 장바구니 버튼으로 날아가는 GSAP `transform`/`opacity` 비행 효과 |
| 5 | 구독 플랜 실시간 가격 계산기 | 완료 | 배송 주기(매주/2주/4주), 수량 스테퍼(1~4봉), 할인 구간(1~2봉 10%, 3~4봉 15%), 월 예상 소비량·월 환산 금액·1잔당 단가·다음 화요일 출고일 실시간 계산 |
| 6 | 커스텀 원형 커서 | 완료 | 브랜드 강조색 원형 점 + 링 커서, 호버 대상(`data-cursor`, `data-cursor-label`)에 따라 크기와 라벨(`자세히`, `담기`, `선택`, `시작`, `열기`) 변화. `@media (hover: hover) and (pointer: fine)` 조건으로 모바일 비활성 및 스크롤 시 호버 라벨 자동 해제 |
| 7 | SVG 로고 드로잉 로딩 인트로 | 완료 | GSAP 타임라인으로 무쇠 기하학 로고 선 드로잉(`stroke-dashoffset`) → 워드마크 등장 → 오버레이 `translateY(-100%)` 리프트업 후 히어로 연결 (약 1.3초) |
| 8 | 시간대 연동 4종 자연광 테마 | 완료 | 접속 시각 기준 `아침(morning)`·`낮(day)`·`저녁(evening)`·`밤(night)` 자동 적용 + 헤더 수동 전환 버튼(`localStorage` 저장) |
| 9 | 드립 타이머 미니 도구 | 완료 | 원두 프리셋, 원두 양(10~40g 슬라이더/직접 입력), 물 비율(1:15~1:17) 입력 시 총 물 양과 4단계 푸어오버 타이밍 자동 계산, 실시간 스톱워치(`rAF`), 단계별 하이라이트·진행 바(`scaleX`)·선택적 Web Audio 알림음 동작 |
| 10 | 키보드 접근성 & 모션 축소 존중 | 완료 | 본문 건너뛰기 링크, 전 인터랙티브 요소 `:focus-visible` 강조선, 모달·장바구니 포커스 트랩 및 `ESC` 닫기·포커스 복원, CSS/JS 양측 `prefers-reduced-motion: reduce` 대응 |

## V2 화면 스크린샷

![데스크톱 히어로 (낮 테마)](screenshots/v2/01-desktop-hero-day.png)
![데스크톱 히어로 (밤 테마)](screenshots/v2/02-desktop-hero-night.png)
![원두 3종 카탈로그](screenshots/v2/03-desktop-beans.png)
![원두 상세 모달 — 산지 지형도 & 테이스팅 바 차트](screenshots/v2/04-desktop-modal.png)
![정기구독 실시간 계산기](screenshots/v2/05-desktop-subscription.png)
![드립 타이머 실행 화면](screenshots/v2/06-desktop-timer.png)
![장바구니 드로어](screenshots/v2/07-desktop-cart.png)
![모바일 375px 히어로](screenshots/v2/08-mobile-hero.png)
![모바일 375px 드립 타이머](screenshots/v2/09-mobile-timer.png)

## 로컬 실행

```bash
python3 -m http.server 8080
```
