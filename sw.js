// Service worker: lưu app và tiếng trống vào máy để chơi được cả khi không có mạng.
// - Trang (HTML): lấy bản mới trên mạng trước, mất mạng thì dùng bản đã lưu.
// - File build (assets/, có mã băm trong tên): lấy từ bộ nhớ trước.
// - Danh sách tiếng (kit.json): lấy bản mới trên mạng trước, để luôn khớp với mã app.
// - Tiếng trống, biểu tượng: dùng bản đã lưu ngay, đồng thời cập nhật ngầm.
const CACHE = 'vao-nhip-v2';
// Bỏ qua header Vary (vd. Vary: Origin): trang nạp module gửi kèm Origin nên tra bộ nhớ sẽ trượt
const MATCH = { ignoreVary: true };
const KITS = ['electronic', 'unplugged', 'common'];

// Lưu từng file (cache.addAll báo lỗi "Entry already exists" trên một số trình duyệt)
async function store(cache, urls, required) {
  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      await cache.put(url, res);
    } catch (err) {
      if (required) throw err;
    }
  }
}

// Sao bản trả về NGAY (trước khi trang đọc hết nội dung), rồi mới lưu
function save(key, res) {
  const copy = res.clone();
  caches.open(CACHE).then((c) => c.put(key, copy)).catch(() => {});
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const base = new URL('./', self.location).href;
      await store(cache, ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './icons/logo.svg'], true);
      // File JS/CSS của bản build đang dùng
      const html = await (await cache.match(base, MATCH)).text();
      const assets = [...html.matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+)"/g)].map((m) => base + m[1]);
      await store(cache, assets, true);
      // Toàn bộ tiếng trống thật của mọi bộ (bỏ qua bộ nào chưa có)
      for (const kit of KITS) {
        try {
          const url = `${base}samples/${kit}/kit.json`;
          const res = await fetch(url, { cache: 'no-cache' });
          if (!res.ok) continue;
          await cache.put(url, res.clone());
          const m = await res.json();
          const files = new Set();
          for (const spec of Object.values(m.instruments ?? {})) {
            for (const item of spec) {
              if (typeof item === 'string') files.add(item);
              else for (const f of item.files ?? []) files.add(f);
            }
          }
          await store(cache, [...files].map((f) => `${base}samples/${kit}/${encodeURIComponent(f)}`), false);
        } catch {
          /* thiếu một bộ thì vẫn cài được */
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Chỉ dọn bản cũ của app này: bộ nhớ dùng chung với các trang khác cùng tên miền
      for (const key of await caches.keys())
        if (key.startsWith('vao-nhip-') && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const path = new URL(req.url).pathname;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) save('./', res);
          return res;
        })
        .catch(() => caches.match('./', MATCH)),
    );
    return;
  }
  if (path.endsWith('/kit.json')) {
    const url = req.url.split('?')[0]; // app thêm ?v=... theo bản build
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) save(url, res);
          return res;
        })
        .catch(async () => (await caches.match(url, MATCH)) ?? Response.error()),
    );
    return;
  }
  if (path.includes('/assets/')) {
    event.respondWith(
      caches.match(req, MATCH).then(
        (hit) =>
          hit ??
          fetch(req).then((res) => {
            if (res.ok) save(req, res);
            return res;
          }),
      ),
    );
    return;
  }
  // Tiếng trống, biểu tượng, manifest: dùng ngay bản đã lưu, cập nhật ngầm
  event.respondWith(
    caches.match(req, MATCH).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res.ok) save(req, res);
          return res;
        })
        .catch(() => hit);
      return hit ?? net;
    }),
  );
});
