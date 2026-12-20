/* =====================================================================
   HIGHSELECT (하이셀렉트) — 현장 갤러리 사진 목록 (한 곳에서 관리)
   ---------------------------------------------------------------------
   사진을 추가·교체할 때 고치는 곳은 이 파일 하나입니다.
   1) 새 사진은 `images/{slug}/01.jpg`, `02.jpg` … 규격으로 저장합니다.
      · 파일명: 두 자리 숫자 (01.jpg, 02.jpg …), JPG
      · 권장 규격: 가로 1600px 이상, JPG 200~400KB (최대 500KB 이내 권장)
      · slug: parkside / cordia / banpo124 / clav60
   2) 아래 해당 현장의 photos 배열에 한 줄 추가합니다. (src 는 사이트 루트 기준)
      { src: 'images/parkside/01.jpg', alt: '더 파크사이드 스위트 단지 전경', w: 1600, h: 1067, credit: '제공: ○○' }
   3) 출처·저작권 표기
      · 공식 홈페이지·보도자료에서 가져온 조감도·투시도(CG): credit 에 출처를 적습니다.
        예) credit: '사업 주체 공개 투시도(CG)' · '공식 홈페이지 CG'
      · 관계자·시행사에서 직접 받은 사진: credit 을 '제공: ○○' 로 바꿔 주세요.
      · 사진 하단 캡션에 "현장명 · credit" 이 작게 표시됩니다.
   4) alt 에는 반드시 현장명을 포함합니다. (예: "더 파크사이드 스위트 조감도")
   5) 각 현장의 상세 출처는 images/{slug}/SOURCES.md 에 함께 기록합니다.
   ===================================================================== */
window.HS_GALLERIES = {
  /* 더 파크사이드 스위트 — 새 사진 폴더: images/parkside/ */
  parkside: {
    site: '더 파크사이드 스위트',
    photos: [
      { src: 'images/parkside/parkside-terrace-01.jpg', alt: '더 파크사이드 스위트 파크프론트 테라스에서 바라본 용산공원 조망', w: 1600, h: 539, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-reception.jpg', alt: '더 파크사이드 스위트 리셉션·로비 투시도', w: 1131, h: 1600, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-amenity-map.jpg', alt: '더 파크사이드 스위트 어메니티·더파크사이드몰 아이소메트릭 안내도', w: 1600, h: 1203, credit: '공식 어메니티 안내도' },
      { src: 'images/parkside/parkside-spa.jpg', alt: '더 파크사이드 스위트 프라이빗 스파 공간', w: 1280, h: 1600, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-courtyard.jpg', alt: '더 파크사이드 스위트 어메니티 중정', w: 1600, h: 1130, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-lounge-01.jpg', alt: '더 파크사이드 스위트 라운지·다이닝 공간', w: 1500, h: 1500, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-lounge-02.jpg', alt: '더 파크사이드 스위트 라운지 휴게 공간', w: 1500, h: 1500, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-lounge-03.jpg', alt: '더 파크사이드 스위트 라운지 전경', w: 1600, h: 1203, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-fitness.jpg', alt: '더 파크사이드 스위트 피트니스 짐', w: 1600, h: 800, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-screen-golf.jpg', alt: '더 파크사이드 스위트 스크린골프 룸', w: 1600, h: 1131, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-avenue.jpg', alt: '더 파크사이드 스위트 더파크사이드 애비뉴 거리', w: 1280, h: 1600, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-market-inner.jpg', alt: '더 파크사이드 스위트 고급 푸드 마켓 내부', w: 1600, h: 1067, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-market-entrance.jpg', alt: '더 파크사이드 스위트 키친 애비뉴 마켓 출입구', w: 1600, h: 800, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-pet-lounge.jpg', alt: '더 파크사이드 스위트 펫 라운지·카페', w: 1600, h: 889, credit: '공식 투시도(CG)' },
      { src: 'images/parkside/parkside-tasty-boutique.jpg', alt: '더 파크사이드 스위트 테이스티 부티크', w: 1600, h: 889, credit: '공식 투시도(CG)' },
      { src: 'images/parkside.jpg', alt: '더 파크사이드 스위트 단지 야경 항공 조감도', w: 1400, h: 930, credit: '사업 주체 공개 투시도(CG)' }
    ]
  },

  /* 디에이치 반포124 — 새 사진 폴더: images/banpo124/ */
  banpo124: {
    site: '디에이치 반포124',
    photos: [
      { src: 'images/banpo124.jpg', alt: '디에이치 반포124 단지 석양 조감도', w: 2000, h: 677, credit: '사업 주체(재건축조합) 공개 조감도' },
      { src: 'banpo124/images/gallery-river.jpg', alt: '디에이치 반포124 인근 한강변 야경', w: 1600, h: 833, credit: '공식 홈페이지' },
      { src: 'banpo124/images/hero-gate.jpg', alt: '디에이치 반포124 THE H 전경', w: 914, h: 854, credit: '공식 홈페이지' },
      { src: 'banpo124/images/hero-wave.jpg', alt: '디에이치 반포124 메인 비주얼', w: 1600, h: 833, credit: '공식 홈페이지' }
    ]
  },

  /* 더클라브60 워크앤 스테이 여의도 — 새 사진 폴더: images/clav60/ */
  clav60: {
    site: '더클라브60 워크앤 스테이 여의도',
    photos: [
      { src: 'images/clav60.jpg', alt: '더클라브60 워크앤 스테이 여의도 야경 항공 투시도', w: 1100, h: 701, credit: '분양 홍보 자료 게재 투시도(CG)' },
      { src: 'clav60/images/main-hero.webp', alt: '더클라브60 워크앤 스테이 여의도 여의도 항공 조감도', w: 1800, h: 1013, credit: '공식 홈페이지' },
      { src: 'clav60/images/aerial-night.webp', alt: '더클라브60 여의도 야간 항공 투시도', w: 1100, h: 701, credit: '공식 홈페이지' },
      { src: 'clav60/images/gallery-office.jpg', alt: '더클라브60 워크앤 스테이 오피스 공간', w: 900, h: 646, credit: '공식 홈페이지 SPACE' },
      { src: 'clav60/images/gallery-stay.jpg', alt: '더클라브60 워크앤 스테이 스테이 공간', w: 900, h: 646, credit: '공식 홈페이지 SPACE' },
      { src: 'clav60/images/gallery-lounge.jpg', alt: '더클라브60 라운지·아트리움', w: 900, h: 717, credit: '공식 홈페이지' },
      { src: 'clav60/images/space-04.jpg', alt: '더클라브60 워크앤 스테이 공간 이미지', w: 1100, h: 790, credit: '공식 홈페이지 SPACE' }
    ]
  },

  /* 코르디아 용산 — 새 사진 폴더: images/cordia/ */
  cordia: {
    site: '코르디아 용산',
    photos: [
      { src: 'images/cordia.jpg', alt: '코르디아 용산과 서울드래곤시티 야경 투시도', w: 1600, h: 1006, credit: '사업 주체 공개 투시도(CG)' },
      { src: 'cordia/images/gallery-day.jpg', alt: '코르디아 용산 주간 조감도', w: 1200, h: 486, credit: '공식 홈페이지 CG' },
      { src: 'cordia/images/gallery-dusk.jpg', alt: '코르디아 용산 한강로3가 석양 조감도', w: 1200, h: 602, credit: '공식 홈페이지 CG' },
      { src: 'cordia/images/gallery-aerial.jpg', alt: '코르디아 용산 일대 용산 항공 전경', w: 1100, h: 639, credit: '공식 홈페이지 항공 이미지' }
    ]
  },

  /* 숨은 현장 1차 (2026-12-20) — 공식 공개 투시도(CG) */
  'eterno-yongsan': {
    site: '에테르노 용산',
    photos: [
      { src: 'eterno-yongsan/images/hero.jpg', alt: '에테르노 용산 조감도 — 용산공원 앞 2개동의 하이엔드 주거단지', w: 1920, h: 1478, credit: '사업 주체 공개 투시도(CG)' }
    ]
  },
  'bosque-namsan': {
    site: '보스크 남산',
    photos: [
      { src: 'bosque-namsan/images/hero.jpg', alt: '보스크 남산 야경 조감도 — 남산 자락의 14세대 하이엔드 레지던스', w: 1200, h: 630, credit: '사업 주체 공개 투시도(CG)' }
    ]
  },
  'soyo-hannam': {
    site: '소요 한남 by 파르나스',
    photos: [
      { src: 'soyo-hannam/images/hero.jpg', alt: '소요 한남 by 파르나스 외관 조감도', w: 1440, h: 1080, credit: '공식 홈페이지 CG' },
      { src: 'soyo-hannam/images/dropoff.jpg', alt: '소요 한남 by 파르나스 드롭오프 공간', w: 1200, h: 1796, credit: '공식 홈페이지 CG' },
      { src: 'soyo-hannam/images/pavilion.jpg', alt: '소요 한남 by 파르나스 파빌리온 정원', w: 1333, h: 751, credit: '공식 홈페이지 CG' }
    ]
  },
  'hapjeong-ravium': {
    site: '라비움 한강',
    photos: [
      { src: 'hapjeong-ravium/images/hero.jpg', alt: '라비움 한강 외관 조감도 — 한강과 합정역을 마주한 38층 주상복합', w: 1920, h: 1080, credit: '공식 홈페이지 CG' }
    ]
  },

  /* 숨은 현장 2차 — 강남·서초 (2026-12-20) — 공식 홈페이지 공개 투시도(CG) */
  'leel-upperhouse': {
    site: '르엘 어퍼하우스',
    photos: [
      { src: 'leel-upperhouse/images/hero.jpg', alt: '르엘 어퍼하우스 조감도 — 숲으로 둘러싸인 서초 내곡 222세대 저층 주거단지', w: 1600, h: 900, credit: '사업 주체 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-01.jpg', alt: '르엘 어퍼하우스 단지 전경 투시도', w: 1600, h: 900, credit: '사업 주체 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-02.jpg', alt: '르엘 어퍼하우스 야경 조감도', w: 1600, h: 900, credit: '사업 주체 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-03.jpg', alt: '르엘 어퍼하우스 저층 세대 외부 공간 투시도', w: 1600, h: 900, credit: '사업 주체 공개 투시도(CG)' }
    ]
  },
  'eterno-apgujeong': {
    site: '에테르노 압구정',
    photos: [
      { src: 'eterno-apgujeong/images/hero.jpg', alt: '에테르노 압구정 정면 투시도 — 청담동 29세대 하이엔드 레지던스', w: 1600, h: 1076, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-01.jpg', alt: '에테르노 압구정 야경 투시도', w: 1600, h: 1073, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-02.jpg', alt: '에테르노 압구정 열주 디테일 투시도', w: 1600, h: 1074, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-03.jpg', alt: '에테르노 압구정 청담 조감 투시도', w: 1600, h: 1076, credit: '공식 홈페이지 공개 투시도(CG)' }
    ]
  },
  'larbre27': {
    site: '라브르 27',
    photos: [
      { src: 'larbre27/images/hero.jpg', alt: '라브르 27 조감도 — 삼성동 2개동 27세대 고급 공동주택', w: 900, h: 642, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-01.jpg', alt: '라브르 27 저층부 진입부 투시도', w: 1600, h: 898, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-02.jpg', alt: '라브르 27 커뮤니티 \'THE WELL\' 투시도', w: 900, h: 579, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-03.jpg', alt: '라브르 27 단면 개요 및 외부공간 계획', w: 900, h: 797, credit: '공식 홈페이지 공개 자료' },
      { src: 'larbre27/images/gallery-04.jpg', alt: '라브르 27 삼성동·영동대로 입지 조감', w: 900, h: 964, credit: '공식 홈페이지 공개 자료' }
    ]
  },
  'seocho-ph1603': {
    site: '서초 PH1603 프라이빗 오뜨 갤러리',
    photos: [
      { src: 'seocho-ph1603/images/hero.jpg', alt: '서초 PH1603 외관 야경 조감도 — 남부터미널역 앞 16층 도시형생활주택', w: 1600, h: 1333, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'seocho-ph1603/images/gallery-01.jpg', alt: '서초 PH1603 주간 외관 조감도', w: 1600, h: 907, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'seocho-ph1603/images/gallery-02.jpg', alt: '서초 PH1603 거실 인테리어 투시도', w: 1300, h: 820, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'seocho-ph1603/images/gallery-03.jpg', alt: '서초 PH1603 수경재배 라운지 커뮤니티', w: 1300, h: 820, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'seocho-ph1603/images/gallery-04.jpg', alt: '서초 PH1603 갤러리 커뮤니티 야경', w: 1300, h: 820, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'seocho-ph1603/images/gallery-05.jpg', alt: '서초 PH1603 선큰 가든 산책로', w: 1600, h: 1071, credit: '공식 홈페이지 공개 투시도(CG)' }
    ]
  },
  'the-peak-dosan': {
    site: '더 피크 도산',
    photos: [
      { src: 'the-peak-dosan/images/hero.jpg', alt: '더 피크 도산 구 사업 계획 공개 투시도 — 도산공원 인근 신사동 633-3', w: 800, h: 400, credit: '구 사업 계획 공개 투시도(CG)' },
      { src: 'the-peak-dosan/images/gallery-01.jpg', alt: '더 피크 도산 구 계획 조감도 — 숲으로 둘러싸인 타워', w: 640, h: 640, credit: '구 사업 계획 공개 투시도(CG)' },
      { src: 'the-peak-dosan/images/gallery-02.jpg', alt: '더 피크 도산 구 계획 입면 디테일 투시도', w: 640, h: 640, credit: '구 사업 계획 공개 투시도(CG)' }
    ]
  }
};
