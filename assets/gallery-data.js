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

  /* 아크메르 동탄 — 현장 페이지 사진(acmer-dongtan/images/)을 그대로 재사용, 중복 업로드 없음 (2026-12-30) */
  acmer: {
    site: '아크메르 동탄',
    photos: [
      { src: 'acmer-dongtan/images/hero.jpg', alt: '아크메르 동탄 단지 석경 투시도 — 반송동 95·99번지 최고 49층 고층 주거동의 저녁 모습', w: 1800, h: 1255, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/perspective-day.jpg', alt: '아크메르 동탄 단지 주경 투시도 — 낮 시간대 고층 주거동과 저층 상가 전경', w: 1600, h: 1115, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/aerial.jpg', alt: '아크메르 동탄 조감도 — 중앙 공원을 사이에 둔 95·99번지 주거동과 도심 전경', w: 1600, h: 1111, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/view-centralpark.jpg', alt: '아크메르 동탄 고층 세대에서 내려다본 동탄 센트럴파크 조망', w: 1600, h: 1113, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/view-parkview.jpg', alt: '아크메르 동탄 고층 세대에서 바라본 반석산 근린공원 조망', w: 1600, h: 1114, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/sauna.jpg', alt: '아크메르 동탄 95번지 2층 사우나 내부 투시도', w: 1500, h: 777, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/teahouse.jpg', alt: '아크메르 동탄 99번지 3층 티하우스 라운지 투시도', w: 1500, h: 777, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/guesthouse.jpg', alt: '아크메르 동탄 게스트하우스 거실 투시도 — 95·99번지 각 2개소, 총 4개소', w: 1500, h: 777, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/edu-lounge.jpg', alt: '아크메르 동탄 99번지 지하 1층 프라이빗 에듀 라운지 투시도', w: 1500, h: 778, credit: '사업 주체 분양 자료 공개 투시도(CG)' },
      { src: 'acmer-dongtan/images/layout-95.jpg', alt: '아크메르 동탄 95번지 단지배치도 — 101~103동과 84C·84F·116A·116B·128A·129B·PH184B·PH188A 세대 구성', w: 1400, h: 1074, credit: '사업 주체 분양 자료(단지배치도)' },
      { src: 'acmer-dongtan/images/layout-99.jpg', alt: '아크메르 동탄 99번지 단지배치도 — 201~204동과 84A~84E·99A·PH148E·PH158D·PH162C 세대 구성', w: 1400, h: 1067, credit: '사업 주체 분양 자료(단지배치도)' },
      { src: 'acmer-dongtan/images/community-95-b1f.jpg', alt: '아크메르 동탄 95번지 지하 1층 커뮤니티 평면도 — 프리미엄 독서실, 작은도서관, 골프연습장, 스크린골프, 퍼팅존', w: 1400, h: 1198, credit: '사업 주체 분양 자료(커뮤니티 평면도)' },
      { src: 'acmer-dongtan/images/community-99-b2f.jpg', alt: '아크메르 동탄 99번지 지하 2층 커뮤니티 평면도 — 스크린골프 1·2, 골프연습장, 퍼팅존, 벙커존, 건식사우나 남·여', w: 1400, h: 1029, credit: '사업 주체 분양 자료(커뮤니티 평면도)' },
      { src: 'acmer-dongtan/images/location-map.jpg', alt: '아크메르 동탄 위치도 — 반송역(공사 중) 직결 추진 단지, 동탄~인덕원선·동탄도시철도(트램)·동탄역(KTX·GTX-A) 인접 지도', w: 1200, h: 933, credit: '사업 주체 분양 자료(위치도)' }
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
      { src: 'eterno-yongsan/images/gallery-01.jpg', alt: '에테르노 용산 조감도 — 용산공원을 마주한 두 개동의 전경', w: 1600, h: 1230, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-02.jpg', alt: '에테르노 용산 항공 조감도 — 용산공원과 서울 도심이 내려다보이는 입지', w: 1600, h: 1195, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-03.jpg', alt: '에테르노 용산 투시도 — 수목 사이로 올라오는 두 개동의 모습', w: 1600, h: 959, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-04.jpg', alt: '에테르노 용산 가을 정원 투시도 — 단지 내 조경과 휴게 공간', w: 1600, h: 1195, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-05.jpg', alt: '에테르노 용산 진입부 거리 투시도 — 벚꽃과 어우러진 단지 입구', w: 1574, h: 1176, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-06.jpg', alt: '에테르노 용산 가든 펜트하우스 진입로 투시도', w: 1600, h: 959, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-07.jpg', alt: '에테르노 용산 가든 펜트하우스 거실 투시도 — 용산공원 조망', w: 1600, h: 1131, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-08.jpg', alt: '에테르노 용산 싱글 레이어 마스터룸 투시도', w: 1600, h: 598, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-yongsan/images/gallery-09.jpg', alt: '에테르노 용산 커뮤니티 PDR 라운지 투시도', w: 1600, h: 1098, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' }
    ]
  },
  'bosque-namsan': {
    site: '보스크 남산',
    photos: [
      { src: 'bosque-namsan/images/hero.jpg', alt: '보스크 남산 야경 조감도 — 남산 자락의 14세대 하이엔드 레지던스', w: 1920, h: 1000, credit: '시행사 공식 홈페이지 공개 투시도(CG)' }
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

  /* 숨은 현장 2차 — 강남·서초 (2026-12-20) — 공식 홈페이지 공개 투시도(CG)·언론 보도 이미지 (출처별 상이) */
  'leel-upperhouse': {
    site: '르엘 어퍼하우스',
    photos: [
      { src: 'leel-upperhouse/images/hero.jpg', alt: '르엘 어퍼하우스 단지 조감도 — 숲으로 둘러싸인 서초 내곡 222세대 저층 주거단지', w: 1450, h: 815, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-01.jpg', alt: '르엘 어퍼하우스 진입부·수목 산책로 투시도', w: 1450, h: 815, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-02.jpg', alt: '르엘 어퍼하우스 거실에서 바라본 정원 투시도', w: 1451, h: 815, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'leel-upperhouse/images/gallery-03.jpg', alt: '르엘 어퍼하우스 테라스 라운지 투시도', w: 1450, h: 815, credit: '공식 홈페이지 공개 투시도(CG)' }
    ]
  },
  'eterno-apgujeong': {
    site: '에테르노 압구정',
    photos: [
      { src: 'eterno-apgujeong/images/gallery-01.jpg', alt: '에테르노 압구정 조감도 — 청담동 도심 속 15층 규모의 단지 전경', w: 1600, h: 1268, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-02.jpg', alt: '에테르노 압구정 투시도 — 노을 아래 바라본 외관', w: 1600, h: 1198, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-03.jpg', alt: '에테르노 압구정 반조감도 — 단지 정면의 계단식 매스', w: 1600, h: 1273, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-04.jpg', alt: '에테르노 압구정 투시도 — 프레임 구조의 외관 정면', w: 1600, h: 1582, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-05.jpg', alt: '에테르노 압구정 투시도 — 측면에서 바라본 입면과 조경', w: 1600, h: 1957, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' },
      { src: 'eterno-apgujeong/images/gallery-06.jpg', alt: '에테르노 압구정 야경 조감도 — 도심 불빛과 함께한 외관', w: 1600, h: 1791, credit: '에테르노 공식 홈페이지(eterno-official.com) 공개 투시도(CG)' }
    ]
  },
  'larbre27': {
    site: '라브르 27',
    photos: [
      { src: 'larbre27/images/hero.jpg', alt: '라브르 27 조감도 — 삼성동 2개동 27세대 고급 공동주택', w: 1600, h: 753, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-01.jpg', alt: '라브르 27 테라스하우스 테라스 투시도', w: 1600, h: 753, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-02.jpg', alt: '라브르 27 커뮤니티 공간 투시도', w: 1600, h: 1064, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-03.jpg', alt: '라브르 27 프라이빗 네이처 산책로 투시도', w: 1600, h: 894, credit: '공식 홈페이지 공개 투시도(CG)' },
      { src: 'larbre27/images/gallery-04.jpg', alt: '라브르 27 단지 배치·입지 안내도', w: 1600, h: 1029, credit: '공식 홈페이지 공개 안내도' }
    ]
  },
  'seocho-ph1603': {
    site: '서초 PH1603 프라이빗 오뜨 갤러리',
    photos: [
      { src: 'seocho-ph1603/images/hero.jpg', alt: '서초 PH1603 조감도 — 남부터미널역 인근 16층 도시형생활주택', w: 640, h: 360, credit: '흥국자산운용 제공 조감도 · 더벨 2026.10.22 보도' }
    ]
  },
  'the-peak-dosan': {
    site: '더 피크 도산',
    photos: [
      { src: 'the-peak-dosan/images/hero.jpg', alt: '더 피크 도산 구 사업 계획 공개 투시도 — 도산공원 인근 신사동 633-3', w: 800, h: 400, credit: '구 사업 계획 공개 투시도(CG)' },
      { src: 'the-peak-dosan/images/gallery-01.jpg', alt: '더 피크 도산 구 계획 조감도 — 숲으로 둘러싸인 타워', w: 640, h: 640, credit: '구 사업 계획 공개 투시도(CG)' },
      { src: 'the-peak-dosan/images/gallery-02.jpg', alt: '더 피크 도산 구 계획 입면 디테일 투시도', w: 640, h: 640, credit: '구 사업 계획 공개 투시도(CG)' }
    ]
  },

  /* 어퍼하우스 청담 2차 — 공식 홈페이지(upperhouse.co.kr) 공개 투시도·입지도 + 청담 1차 아카이브 (2026-12-20) */
  'upperhouse-cheongdam2': {
    site: '어퍼하우스 청담 2차',
    photos: [
      { src: 'upperhouse-cheongdam2/images/hero.jpg', alt: '어퍼하우스 청담 2차 공식 투시도 — 청담근린공원 옆 18세대 공동주택', w: 1024, h: 770, credit: '공식 홈페이지 공개 청담 2차 투시도(CG)' },
      { src: 'upperhouse-cheongdam2/images/gallery-map.jpg', alt: '어퍼하우스 청담 2차 공식 입지 안내도 — 청담공원과 청담역', w: 1280, h: 909, credit: '공식 홈페이지 청담 2차 입지도' },
      { src: 'upperhouse-cheongdam2/images/archive-01.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 단지 전경(청담 2차 아님)', w: 1600, h: 724, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-02.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 외관(청담 2차 아님)', w: 1600, h: 900, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-03.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 점토벽돌 외벽(청담 2차 아님)', w: 1600, h: 724, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-04.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 진입부(청담 2차 아님)', w: 1600, h: 900, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-05.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 다이닝·주방(청담 2차 아님)', w: 1600, h: 724, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-06.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 주거 공간(청담 2차 아님)', w: 1568, h: 882, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-07.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 프라이빗 가든(청담 2차 아님)', w: 1600, h: 900, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' },
      { src: 'upperhouse-cheongdam2/images/archive-08.jpg', alt: '어퍼하우스 청담 1차 공식 아카이브 — 커뮤니티 라운지(청담 2차 아님)', w: 1600, h: 724, credit: '어퍼하우스 청담 1차 공식 아카이브 (청담 2차 시공·외관 아님)' }
    ]
  }
};
