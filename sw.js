/* ══════════════════════════════════════════════════════
   Service Worker — MANMIN PWA
   김만민 건축사 — 대성건축사사무소
   ══════════════════════════════════════════════════════ */

const CACHE_VERSION = 'manmin-v4.12';   /* 2026-12-18 도구 연계 2단계(설계검토 → 주차장법 → 편의시설 · 허가조서) 카드 5장(§25-6-213) */   /* 2026-12-18 58 착공 전 의무 판정 카드에 매뉴얼 롱폼 단추(WlMHmAGMHKg) · 유튜브 구역에 AI 오디오 해설 카드(maLq7cGRQNM) · 건축 26 videos(§25-6-212) */   /* 2026-12-17 58 착공 전 의무 판정 신규 — 허브 카드 A-21 · PRE-CONSTRUCTION-DUTIES 시리즈 카드 · 도구 43종 · 건축 22 tools · 건축 포털 카드 20종 · Ver 1.0.53 · 설치안내 공유판 50종(§25-6-211) */   /* 2026-12-17 유튜브 구역에 57 인증 의무대상 판정 AI 오디오 해설 카드(DdLLNDXZ_xI) · 건축 25 videos(§25-6-210) */   /* 2026-12-17 57 인증 의무대상 판정 카드에 매뉴얼 롱폼 단추(p_BLKDb33gg) · 건축 포털 매뉴얼 19종 · 24행 */   /* 2026-12-17 57 인증 의무대상 판정 신규 — 허브 카드 A-20 · BUILDING-CERTIFICATION 시리즈 카드 · 도구 42종 · 건축 21 tools · 건축 포털 카드 19종 · Ver 1.0.52 · 설치안내 공유판 49종(§25-6-208) */   /* 2026-12-17 개략공사비 6.1.11 평당 함께 표시 카드 · 그림(§25-6-207) */   /* 2026-12-17 앱 설치 안내 반복 정정 — 공통 원본 MM-INSTALL v1.0(§25-6-206) · 카드 판 배지 */   /* 2026-12-17 도구 연계 1단계(대지분석 → 국토이용 · 허가조서 · 설계검토) 카드 4장(§25-6-205) */   /* 2026-12-17 성능지표 6.1.16 카드 판 배지(§25-6-204) */   /* 2026-12-17 창 겹침 정정 8종 카드 판 배지(§25-6-203) */   /* 2026-12-16 위생배관 6.1.15 · 기계 포털 1.0.27 카드(오수량 · 정화조, §25-6-202) */   /* 2026-12-16 제연설비 6.1.16 카드(부속실 제연, §25-6-201) */   /* 2026-12-15 개략공사비 6.1.9 카드(총사업비, §25-6-200) */   /* 2026-12-15 작성일 · 저장 날짜 한국 시각 정정 13종 카드 배지(§25-6-199) */   /* 2026-12-15 웹 카드 도구 화면 그림 46장 갱신(§25-6-198) */   /* 2026-12-15 업무대가 6.1.14 카드 배지(§25-6-196) */   /* 2026-12-14 부하계산 6.1.12 · 옥내+스프 겸용 6.1.13 카드 배지(§25-6-193) */   /* 2026-12-14 입력창 통일 40종 카드 배지(§25-6-192) */   /* 2026-12-14 환기설비 6.1.17 카드 배지(§25-6-189) */   /* 2026-12-14 인쇄 기호 정정 19종 카드 배지(§25-6-187) */   /* 2026-12-14 JPG 저장 정정 4종 카드 배지(지내력 6.1.10 · 건물우수 6.1.13 · 소방시설 6.1.12 · 성능지표 6.1.12, §25-6-186) */   /* 2026-12-13 공기산정 6.1.14 · LCC·VE 6.1.8 카드 배지(§25-6-185) */   /* 2026-12-13 인쇄 기호 복원(46 · 52 · 54 · 56) · 산출서 4종 바닥글 삭제 · 34 안내 창 가운데 — 웹 카드 판 배지 9장 */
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
