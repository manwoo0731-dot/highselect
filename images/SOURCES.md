# 하이셀렉트 현장 이미지 출처 (2026-12-19)

카드 상단·모달 상단에 쓰는 현장 대표 이미지 4장입니다. 모두 사업 주체가 공개한 투시도·조감도(CG)를 웹용 JPEG로 최적화한 것입니다.

| 파일 | 현장 | 원본 | 출처 |
| --- | --- | --- | --- |
| `parkside.jpg` (1400×930) | 더 파크사이드 스위트 | `main111.png` (2410×3001) 중 단지 야경 조감도 부분을 1400×930으로 크롭·축소 | 사용자 공식 홈페이지 자료 `repos/parkside-suites/main111.png` (https://www.theparksideyongsan.com/) |
| `clav60.jpg` (1100×701) | 더클라브60 워크앤 스테이 여의도 | 야경 항공 투시도 | 분양 홍보 자료 게재분 — 조선비즈·땅집고·리얼캐스트·파이낸스투데이 보도 및 분양안내(지로드 `yeouido-theclav60`) 게재 공식 투시도 |
| `banpo124.jpg` (2000×677) | 디에이치 반포124 | 단지 석양 조감도 「bn-complex-night.webp」(2155×730) | 반포주공1단지 1·2·4주구 재건축조합(https://www.thehbanpo124.com/) 조감도·투시도 |
| `cordia.jpg` (1600×1006) | 코르디아 용산 | 야경 투시도 「main4-cg-after.jpg」(1920×1207) | 코르디아 서울드래곤시티 공식 홈페이지(https://www.cordia.co.kr/) |

- 모든 이미지는 가로 800px 이상입니다.
- 카드(`.card__art`)와 모달(`.modal__art`)은 같은 이미지를 `object-fit: cover`로 잘라 씁니다. 현장별 세로 초점은 `index.html`의 `.card[data-id="…"] .art__img { object-position }`로 조정했습니다.
- 사이트 고지: "카드 상단 이미지는 사업 주체가 공개한 투시도·조감도(CG)로 실제 시공·외관과 다를 수 있습니다."

## 현장별 사진 폴더·갤러리 (v0.12, 2026-12-19)

현장 갤러리(`assets/gallery.css` · `assets/gallery.js`)는 사진 목록을 `assets/gallery-data.js` 한 곳에서 관리합니다.
현장별 추가 사진은 아래 폴더에 `01.jpg`, `02.jpg` … 규격(가로 1600px 이상, JPG 200~400KB)으로 넣고, `assets/gallery-data.js`에 한 줄 추가합니다.

| 현장 | 새 사진 폴더 | 출처·규격 기록 |
| --- | --- | --- |
| 더 파크사이드 스위트 | `images/parkside/` | `images/parkside/SOURCES.md` |
| 더클라브60 워크앤 스테이 여의도 | `images/clav60/` | `images/clav60/SOURCES.md` |
| 코르디아 용산 | `images/cordia/` | `images/cordia/SOURCES.md` |
| 디에이치 반포124 | `images/banpo124/` | `images/banpo124/SOURCES.md` |

- 공식 홈페이지·보도자료 조감도는 `credit`에 출처를 표기하고, 관계자에게 받은 사진은 `credit: '제공: ○○'`로 바꿉니다.
- 사진 캡션: “현장명 · credit” (갤러리 하단·라이트박스 하단).
- `logo-highselect.png` (512×512): HIGHSELECT 브랜드 마크 (Organization 구조화 데이터 로고용).
