/* ══════════════════════════════════════════════════════
   Service Worker — MANMIN PWA
   김만민 건축사 — 대성건축사사무소
   ══════════════════════════════════════════════════════ */

const CACHE_VERSION = 'manmin-v3.81';   /* 2026-12-11 39 성능지표 v6.1.11 인쇄 바닥글 · 표 · 첫 쪽 통일 — 웹 카드 판 배지(§25-6-170) (종전 v3.80) */   /* 2026-12-11 A4 머리 작성일 · 작성자 띄어쓰기 — 웹 카드 6장 판 배지(23 · 31 · 35 · 36 · 38 · 40)(§25-6-169) (종전 v3.79) */   /* 2026-12-11 출력 6건 — 웹 카드 12장 판 배지(30 · 32 · 33 · 34 · 39 · 43 · 48 · 49 · 53 · 54 · 55 · 56)(§25-6-168) (종전 v3.78) */   /* 2026-12-10 공통 건물개요 MM-PROJECT v1.3(불러오기 창 표 색 고정) — 웹 카드 44 판 배지(§25-6-160) (종전 v3.75) */   /* 2026-12-10 JPG 매수 · 쪽 경계를 인쇄(PDF)와 같게 — 웹 카드 3장 판 배지(09 · 24 · 44)(§25-6-159) (종전 v3.74) */   /* 2026-12-10 인쇄 공통 개정 — MM-PRINT v1.2(인쇄 표 선 진하게) · JPG 약 290dpi — 웹 카드 40장 판 배지(01~56, 37 제외)(§25-6-158) (종전 v3.73) */   /* 2026-12-10 AI 오디오 해설 — 하단 유튜브 건축㉒ LCC · VE 대안 비교 추가 · 건축 24 videos(§25-6-157) (종전 v3.72) */   /* 2026-12-09 56 LCC · VE 대안 비교 카드 Ver 6.1.3(인쇄 · 출력 개선, §25-6-156) (종전 v3.71) */   /* 2026-12-09 56 LCC · VE 대안 비교 신규 — 허브 카드 A-19 · LIFE-CYCLE-COST 시리즈 카드 · 도구 41종 · 건축 20 tools · 건축 포털 카드 18종 · Ver 1.0.50 · 설치안내 공유판 48종 (§25-6-154) (종전 v3.69) */   /* 2026-12-07 55 마감재 비교 카드 Ver 6.1.5(인쇄 서명란 최하단 · JPG 저장 결함 수정, §25-6-153) (종전 v3.68) */   /* 2026-12-07 55 마감재 비교 카드 Ver 6.1.4(데이터 정리값 · 일반명 · 개정 메모, §25-6-152) (종전 v3.67) */   /* 2026-12-06 55 마감재 비교 카드 Ver 6.1.3(재검증 지적 반영 · 동판기와 사진 · 부위 전환 시 분류 닫기, §25-6-151) (종전 v3.66) */   /* 2026-12-06 55 마감재 비교 카드 Ver 6.1.2(재료 사진 41장 · 그림 3장) · 카드 그림 새 캡처(§25-6-150) (종전 v3.65) */   /* 2026-12-06 AI 오디오 해설 10사이클 — 하단 유튜브 건축⑲ 대지분석 · ⑳ 개략공사비 · ㉑ 마감재 비교 추가 · 건축 23 videos · 53 대지분석 카드 배지 Ver 6.1.4(§25-6-149) (종전 v3.64) */   /* 2026-12-05 인쇄 — 유튜브 공종 머리 새 쪽, 카드 두 쪽 잘림 해소(§25-6-148) (종전 v3.63) */   /* 2026-12-05 AI 오디오 해설 9사이클 — 하단 유튜브 건축⑨ 국토이용 · 소방⑦ 옥내+옥외 겸용 · 소방⑧ 통합 포털 교체 · 포털 카드 배지 Ver 5.2.20(§25-6-144) (종전 v3.62) */     /* 2026-12-05 F8 인쇄 결함 — MM-PRINT 홈피판 v1.3: 인쇄 본문 글꼴 시스템 TrueType 고정 · 최소 글자 약 6.7pt · 공종 머리 쪽 끝 방지(§25-6-142) (종전 v3.61) */   /* 2026-12-05 정밀 검토 반영(A 3자 교차검증) — 인쇄 설치 띠 숨김 · 건축 유튜브 머리 20 videos · 원스톱 포털 · manifest shortcut(#card-portal · #licenses) · version 필드 삭제 · sitemap lastmod · README 갱신일 (종전 v3.60) */   /* 2026-12-05 AI 오디오 해설 8사이클 — 하단 유튜브 건축⑥ 해체감리 · 기계④ 공조덕트 · 소방⑥ 옥내+간이 겸용 · 소방② 옥외소화전 교체(§25-6-140) (종전 v3.59) */   /* 2026-12-04 AI 오디오 해설 7사이클 — 하단 유튜브 기계⑤ 설비펌프 · 기계⑥ 급탕설비 · 소방⑤ 겸용펌프 · 건축⑦ 공기산정 교체(§25-6-138) (종전 v3.57) */   /* 2026-12-04 AI 오디오 해설 6사이클 — 하단 유튜브 기계③ 냉온수배관 · 소방④ 간이스프링클러 · 건축⑥ 상주감리 · 건축④ 공공대가 교체(§25-6-137) (종전 v3.56) */   /* 2026-12-03 55 마감재 비교 신규 — 허브 카드 A-18 · FINISHING-MATERIALS 시리즈 카드 · 도구 40종 · 건축 19 tools · 건축 포털 카드 17종 · Ver 1.0.48 · 설치안내 공유판 47종 (§25-6-136) */   /* 2026-12-03 53 대지분석 · 54 개략공사비 롱폼 교체(BGM 끝까지) — 카드 롱폼 단추 XPGz94Fihds → xRE-WXw5tV4 · WZR_w96ADkE → uybsBcrGRCo (§25-6-135) */   /* 2026-12-03 AI 오디오 해설 5사이클 — 하단 유튜브 기계② 위생배관 · 소방③ 스프링클러 · 구조② 설계하중 · 건축⑤ 성능지표 교체(§25-6-134) (종전 v3.53) */   /* 2026-12-02 54 개략공사비 신규 카드 A-17 · CONSTRUCTION-COST 시리즈(허가받은 이용자 전용) · 건축 포털 1.0.47(16종) · 도구 39종 · 설치안내 공유판(§25-6-132) (종전 v3.52) */
/* §17-1 — 같은 origin(manminkim-eng.github.io)에 40여 개 도구 캐시가 있다. 홈페이지 캐시명은 manmin-v<숫자> 계열만이다
   (manmin-hub- · manmin-mech-portal- · manmin-arch-portal- 등 다른 도구 접두어는 제외) */
const mmOwn = (k) => /^manmin-v\d/.test(k);
const OFFLINE_PAGE  = './offline.html';

/* ── 사전 캐시 목록 (앱 셸) ── */
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './offline.html',
  './favicon.ico',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
  './icons/apple-touch-icon.png',
  /* 로컬 폴백 폰트 — CDN 차단·오프라인 시 한글 깨짐 방지 */
  './assets/fonts/manmin-fonts.css',
  './assets/fonts/NotoSansKR-var.woff2',
];

/* ─────────────────────────────
   INSTALL — 앱 셸 사전 캐시
───────────────────────────── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

/* ─────────────────────────────
   ACTIVATE — 구버전 캐시 삭제 (자기 캐시만 · §17-1)
───────────────────────────── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_VERSION && mmOwn(k)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ─────────────────────────────
   FETCH — 전략별 응답
───────────────────────────── */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  /* 외부 CDN (폰트 등) → Network First + 캐시 fallback */
  const isCDN = ['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'].some(d => url.hostname.includes(d));
  if (isCDN) {
    event.respondWith(networkFirst(req));
    return;
  }

  /* 이미지(images, images01) → Cache First */
  if (url.pathname.includes('/images') ) {
    event.respondWith(cacheFirst(req));
    return;
  }

  /* HTML 내비게이션 → Network First + offline fallback */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match(OFFLINE_PAGE))
    );
    return;
  }

  /* 나머지 → Stale While Revalidate */
  event.respondWith(staleWhileRevalidate(req));
});

/* ─────────────────────────────
   SKIP_WAITING 메시지 처리
───────────────────────────── */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ── 전략 함수들 ── */
async function networkFirst(req) {
  try {
    const res = await fetch(req);
    if (res && res.status === 200) {
      const cache = await caches.open(CACHE_VERSION);
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    return caches.match(req);
  }
}

async function cacheFirst(req) {
  const cached = await caches.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && res.status === 200) {
      const cache = await caches.open(CACHE_VERSION);
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    return new Response('', { status: 404 });
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(req);
  const fetchPromise = fetch(req).then(res => {
    if (res && res.status === 200 && res.type !== 'opaque') {
      cache.put(req, res.clone());
    }
    return res;
  }).catch(() => cached);
  return cached || fetchPromise;
}
