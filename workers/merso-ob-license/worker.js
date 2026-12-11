/**
 * Merso Obstetric Emergency license API.
 * Secrets are configured only as Cloudflare Worker secrets:
 *   ADMIN_SECRET, VAULT_KEY
 * KV binding required: LICENSES
 */
const ALLOWED_ORIGINS = new Set([
  "https://merso1405.ir",
  "https://www.merso1405.ir",
  "http://127.0.0.1:8765",
  "http://localhost:8765"
]);

function isAllowedOrigin(origin) {
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const u = new URL(origin);
    return u.protocol === "https:" &&
      (u.hostname === "healthproject-7zr.pages.dev" || u.hostname.endsWith(".healthproject-7zr.pages.dev"));
  } catch {
    return false;
  }
}

function corsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Admin-Secret",
    "Access-Control-Max-Age": "86400",
    "Cache-Control": "no-store, max-age=0",
    "Vary": "Origin"
  };
  if (isAllowedOrigin(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function jsonRes(data, status = 200, cors = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff", ...cors }
  });
}

function genKey() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const hex = [...bytes].map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  const groups = hex.match(/.{4}/g);
  return `OBX-${groups.join("-")}`;
}

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const CORS = corsHeaders(origin);
    const respond = (data, status = 200) => jsonRes(data, status, CORS);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method === "POST" && Number(request.headers.get("Content-Length") || 0) > 12000) {
      return respond({ ok: false, msg: "درخواست بیش از حد بزرگ است." }, 413);
    }

    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/" && request.method === "GET") {
      return respond({ ok: true, service: "Merso Obstetric Emergency License API" });
    }

    // Public license verification and device binding.
    if (path === "/api/verify" && request.method === "POST") {
      if (!env.LICENSES || !env.VAULT_KEY) return respond({ ok: false, msg: "سرور لایسنس هنوز کامل پیکربندی نشده است." }, 503);
      const body = await readJson(request);
      if (!body) return respond({ ok: false, msg: "درخواست نامعتبر است." }, 400);

      const key = String(body.key || "").trim().toUpperCase();
      const devId = String(body.devId || "").trim().toUpperCase();
      const devInfo = String(body.devInfo || "").slice(0, 80);
      if (!/^OBX-(?:[A-F0-9]{4}-){5}[A-F0-9]{4}$/.test(key) || !/^OB-[A-F0-9]{4}-[A-F0-9]{4}$/.test(devId)) {
        return respond({ ok: false, msg: "کد لایسنس یا شناسه دستگاه نامعتبر است." }, 400);
      }

      const raw = await env.LICENSES.get("lic:" + key);
      if (!raw) return respond({ ok: false, msg: "کد لایسنس یافت نشد یا نامعتبر است." }, 403);
      let lic;
      try { lic = JSON.parse(raw); } catch { return respond({ ok: false, msg: "اطلاعات لایسنس خراب است؛ با پشتیبانی تماس بگیرید." }, 500); }
      const now = Math.floor(Date.now() / 1000);
      if (lic.revoked) return respond({ ok: false, msg: "این لایسنس توسط مدیریت مسدود شده است." }, 403);
      if (lic.exp > 0 && now >= lic.exp) return respond({ ok: false, msg: "مهلت اعتبار این لایسنس به پایان رسیده است." }, 403);

      lic.devices = Array.isArray(lic.devices) ? lic.devices : [];
      const maxDevices = Math.max(1, Math.min(50, Number(lic.maxDevices) || 1));
      let found = lic.devices.find(d => d.id === devId);
      if (!found) {
        if (lic.devices.length >= maxDevices) {
          return respond({ ok: false, msg: `ظرفیت مجاز این لایسنس (${maxDevices} دستگاه) تکمیل شده است.` }, 403);
        }
        lic.devices.push({ id: devId, info: devInfo, firstSeen: now, lastSeen: now });
      } else {
        found.lastSeen = now;
        if (devInfo) found.info = devInfo;
      }
      lic.lastCheck = now;
      await env.LICENSES.put("lic:" + key, JSON.stringify(lic));
      const graceSec = Math.max(0, Math.min(30, Number(lic.graceDays) || 0)) * 86400;
      return respond({
        ok: true,
        vaultKey: env.VAULT_KEY,
        owner: String(lic.owner || "کاربر مجاز"),
        exp: Number(lic.exp) || 0,
        maxDevices,
        usedDevices: lic.devices.length,
        graceUntil: graceSec > 0 ? now + graceSec : 0,
        serverTime: now
      });
    }

    // All management routes require the separate ADMIN_SECRET.
    if (path.startsWith("/api/admin/")) {
      const supplied = request.headers.get("X-Admin-Secret") || "";
      if (!env.ADMIN_SECRET || supplied.length < 24 || supplied !== env.ADMIN_SECRET) {
        return respond({ ok: false, msg: "رمز مدیریت نامعتبر است." }, 401);
      }
      if (!env.LICENSES) return respond({ ok: false, msg: "اتصال KV در سرور پیدا نشد." }, 503);

      if (path === "/api/admin/create" && request.method === "POST") {
        const b = await readJson(request);
        if (!b) return respond({ ok: false, msg: "درخواست نامعتبر است." }, 400);
        const owner = String(b.owner || "کاربر مجاز").trim().slice(0, 60);
        const days = Math.max(0, Math.min(3650, Number(b.days) || 0));
        const maxDevices = Math.max(1, Math.min(50, Number(b.maxDevices) || 1));
        const graceDays = Math.max(0, Math.min(30, Number(b.graceDays) || 0));
        const note = String(b.note || "").trim().slice(0, 120);
        const now = Math.floor(Date.now() / 1000);
        const exp = days > 0 ? now + days * 86400 : 0;
        const key = genKey();
        const lic = { key, owner, days, exp, maxDevices, graceDays, note, createdAt: now, lastCheck: 0, revoked: false, devices: [] };
        await env.LICENSES.put("lic:" + key, JSON.stringify(lic));
        return respond({ ok: true, license: lic });
      }

      if (path === "/api/admin/list" && request.method === "GET") {
        const items = [];
        let cursor;
        do {
          const listed = await env.LICENSES.list({ prefix: "lic:", limit: 1000, ...(cursor ? { cursor } : {}) });
          for (const k of listed.keys) {
            const v = await env.LICENSES.get(k.name);
            if (v) { try { items.push(JSON.parse(v)); } catch {} }
          }
          cursor = listed.list_complete ? undefined : listed.cursor;
        } while (cursor);
        items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        return respond({ ok: true, licenses: items, serverTime: Math.floor(Date.now() / 1000) });
      }

      if (["/api/admin/revoke", "/api/admin/reset-devices", "/api/admin/delete"].includes(path) && request.method === "POST") {
        const b = await readJson(request);
        if (!b) return respond({ ok: false, msg: "درخواست نامعتبر است." }, 400);
        const key = String(b.key || "").trim().toUpperCase();
        if (!/^OBX-(?:[A-F0-9]{4}-){5}[A-F0-9]{4}$/.test(key)) return respond({ ok: false, msg: "کد لایسنس نامعتبر است." }, 400);
        const kvKey = "lic:" + key;
        const raw = await env.LICENSES.get(kvKey);
        if (!raw) return respond({ ok: false, msg: "لایسنس پیدا نشد." }, 404);
        if (path === "/api/admin/delete") {
          await env.LICENSES.delete(kvKey);
          return respond({ ok: true });
        }
        const lic = JSON.parse(raw);
        if (path === "/api/admin/revoke") lic.revoked = !!b.revoked;
        if (path === "/api/admin/reset-devices") lic.devices = [];
        await env.LICENSES.put(kvKey, JSON.stringify(lic));
        return respond({ ok: true, license: lic });
      }
    }

    return respond({ ok: false, msg: "مسیر یا متد درخواست معتبر نیست." }, 404);
  }
};