/* TRIBE backend · Cloudflare Pages Functions + D1 (free tier). Owner's rules carried server-side so they can't be bypassed:
   T10 Pixelated Veil: clarity = self_ceiling(H) × reveal(relationship), clamped; below H 0.30 re-veiled for everyone;
   a viewer is only ever sent the veil level they've earned (the clear image never leaves the server for anyone else);
   strangers never get a number ("Not aligned. Clarity limited.").
   Bloom picks (25 Dec "Use all four leans"): Radiant = PEAK held 3 min (computed on the device), Full Bloom = SOVEREIGN,
   strangers see no Bloom unless the member switched Radiance on for Everyone; "the face emerges when the math says you're in tune".
   No scores, no counts, no ranking (D-156). Closed until the owner opens it (TRIBE_OPEN = "1"); until then joining needs an invite. */
const EARN = { RECOVERY: .15, STABILIZE: .40, OPTIMIZE: .70, PEAK: .90, SOVEREIGN: 1 };
const MULT = { self: 1, core: 1, pi: .8, date: 1, linked: .5, aligned: .5, stranger: .5 };
/* GATE88's own TRIBE rule, read from the app for all 88 arcs (owner 27 Nov T3): circle = the 11 arcs that resonate with yours;
   core = the 3 of them that make the cleanest chord with your arc. A link is consent; the math decides how aligned two people are. */
const G_CORE = [[80,88,85],[81,78,86],[82,79,87],[83,80,88],[84,81,83],[85,82,78],[86,83,79],[85,76,80],[76,85,81],[77,74,82],[78,75,83],[79,76,72],[80,77,73],[79,70,74],[70,79,75],[71,68,76],[72,69,77],[73,70,66],[74,71,67],[73,64,68],[64,73,69],[65,62,70],[66,63,71],[67,64,60],[68,65,61],[67,58,62],[58,67,63],[59,56,64],[60,57,65],[61,58,54],[62,59,55],[61,52,56],[52,61,57],[53,50,58],[54,51,59],[55,52,48],[56,53,49],[55,46,50],[46,55,51],[47,44,52],[48,45,53],[49,46,47],[50,47,46],[39,48,45],[40,49,44],[41,38,43],[42,39,41],[43,40,36],[44,41,37],[43,34,38],[34,43,39],[35,32,40],[36,33,41],[37,34,30],[38,35,31],[37,28,32],[28,37,33],[29,26,34],[30,27,35],[31,28,24],[32,29,25],[31,22,26],[22,31,27],[23,20,28],[24,21,29],[25,22,18],[26,23,19],[25,16,20],[16,25,21],[17,14,22],[18,15,23],[19,16,12],[20,17,13],[19,10,14],[10,19,15],[11,8,16],[12,9,17],[13,10,6],[14,11,7],[13,4,8],[4,13,9],[5,2,10],[6,3,11],[7,4,5],[8,5,1],[9,6,2],[10,7,3],[11,8,4]];
const G_CIRC = [[88,87,86,85,84,83,82,81,80,79,78],[87,86,88,85,84,83,82,81,80,79,78],[86,85,87,84,88,83,82,81,80,79,78],[85,84,86,83,87,82,88,81,80,79,78],[84,83,85,82,86,81,87,80,88,79,78],[83,82,84,81,85,80,86,79,87,78,88],[82,81,83,80,84,79,85,78,86,77,87],[81,80,82,79,83,78,84,77,85,76,86],[80,79,81,78,82,77,83,76,84,75,85],[79,78,80,77,81,76,82,75,83,74,84],[78,77,79,76,80,75,81,74,82,73,83],[77,76,78,75,79,74,80,73,81,72,82],[76,75,77,74,78,73,79,72,80,71,81],[75,74,76,73,77,72,78,71,79,70,80],[74,73,75,72,76,71,77,70,78,69,79],[73,72,74,71,75,70,76,69,77,68,78],[72,71,73,70,74,69,75,68,76,67,77],[71,70,72,69,73,68,74,67,75,66,76],[70,69,71,68,72,67,73,66,74,65,75],[69,68,70,67,71,66,72,65,73,64,74],[68,67,69,66,70,65,71,64,72,63,73],[67,66,68,65,69,64,70,63,71,62,72],[66,65,67,64,68,63,69,62,70,61,71],[65,64,66,63,67,62,68,61,69,60,70],[64,63,65,62,66,61,67,60,68,59,69],[63,62,64,61,65,60,66,59,67,58,68],[62,61,63,60,64,59,65,58,66,57,67],[61,60,62,59,63,58,64,57,65,56,66],[60,59,61,58,62,57,63,56,64,55,65],[59,58,60,57,61,56,62,55,63,54,64],[58,57,59,56,60,55,61,54,62,53,63],[57,56,58,55,59,54,60,53,61,52,62],[56,55,57,54,58,53,59,52,60,51,61],[55,54,56,53,57,52,58,51,59,50,60],[54,53,55,52,56,51,57,50,58,49,59],[53,52,54,51,55,50,56,49,57,48,58],[52,51,53,50,54,49,55,48,56,47,57],[51,50,52,49,53,48,54,47,55,46,56],[50,49,51,48,52,47,53,46,54,45,55],[49,48,50,47,51,46,52,45,53,44,54],[48,47,49,46,50,45,51,44,52,43,53],[47,46,48,45,49,44,50,43,51,52,41],[46,45,47,44,48,49,42,50,41,51,40],[45,46,43,47,42,48,41,49,40,50,39],[44,43,42,46,41,47,40,48,39,49,38],[43,42,44,41,45,40,39,47,38,48,37],[42,41,43,40,44,39,45,38,46,37,36],[41,40,42,39,43,38,44,37,45,36,46],[40,39,41,38,42,37,43,36,44,35,45],[39,38,40,37,41,36,42,35,43,34,44],[38,37,39,36,40,35,41,34,42,33,43],[37,36,38,35,39,34,40,33,41,32,42],[36,35,37,34,38,33,39,32,40,31,41],[35,34,36,33,37,32,38,31,39,30,40],[34,33,35,32,36,31,37,30,38,29,39],[33,32,34,31,35,30,36,29,37,28,38],[32,31,33,30,34,29,35,28,36,27,37],[31,30,32,29,33,28,34,27,35,26,36],[30,29,31,28,32,27,33,26,34,25,35],[29,28,30,27,31,26,32,25,33,24,34],[28,27,29,26,30,25,31,24,32,23,33],[27,26,28,25,29,24,30,23,31,22,32],[26,25,27,24,28,23,29,22,30,21,31],[25,24,26,23,27,22,28,21,29,20,30],[24,23,25,22,26,21,27,20,28,19,29],[23,22,24,21,25,20,26,19,27,18,28],[22,21,23,20,24,19,25,18,26,17,27],[21,20,22,19,23,18,24,17,25,16,26],[20,19,21,18,22,17,23,16,24,15,25],[19,18,20,17,21,16,22,15,23,14,24],[18,17,19,16,20,15,21,14,22,13,23],[17,16,18,15,19,14,20,13,21,12,22],[16,15,17,14,18,13,19,12,20,11,21],[15,14,16,13,17,12,18,11,19,10,20],[14,13,15,12,16,11,17,10,18,9,19],[13,12,14,11,15,10,16,9,17,8,18],[12,11,13,10,14,9,15,8,16,7,17],[11,10,12,9,13,8,14,7,15,6,16],[10,9,11,8,12,7,13,6,14,5,15],[9,8,10,7,11,6,12,5,13,4,14],[8,7,9,6,10,5,11,4,12,3,13],[7,6,8,5,9,4,10,3,11,2,12],[6,5,7,4,8,3,9,2,10,1,11],[5,4,6,3,7,2,8,1,9,10,11],[4,3,5,2,6,1,7,8,9,10,11],[3,2,4,1,5,6,7,8,9,10,11],[2,1,3,4,5,6,7,8,9,10,11],[1,2,3,4,5,6,7,8,9,10,11]];
const IVN = ["an octave", "a minor 2nd", "a major 2nd", "a minor 3rd", "a major 3rd", "a perfect 4th", "a tritone", "a perfect 5th", "a minor 6th", "a major 6th", "a minor 7th", "a major 7th"];
function tune(a, b) { a = +a; b = +b; if (!(a >= 1 && a <= 88 && b >= 1 && b <= 88)) return null;
  if (G_CORE[a - 1].includes(b) || G_CORE[b - 1].includes(a)) return "core"; if (G_CIRC[a - 1].includes(b) || G_CIRC[b - 1].includes(a)) return "pi"; return null; }
const chord = (a, b) => IVN[((((+b - +a) % 12) + 12) % 12)];
const NONUM = { stranger: 1, aligned: 1, linked: 1 };
const AUD_OF = { core: "core", pi: "pi", date: "date", linked: "aligned", aligned: "aligned", stranger: "everyone" };
const LEVELS = [10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const PARTS = ["face", "arc", "state", "radiance", "sky", "layers", "quotients", "place", "music", "creations"];
const DEF = { core: ["face", "arc", "state", "radiance", "music"], pi: ["face", "arc", "radiance"], date: ["face", "arc", "sky"], aligned: ["face", "arc"], everyone: ["face", "arc"] };   /* T10: strangers see the veil at half their ceiling */
const STALE_MS = 12 * 3600e3, DAY = 86400e3;
const CHANNELS = ["signal", "work", "create", "recovery", "sound", "gratitude"];
const REL_WORD = { core: "Core Resonance", pi: "PI Circle", date: "DATE88 match" };
const HELD = { stranger: "Not aligned. Clarity limited.", aligned: "In tune by the math. Connect to see more.", linked: "Connected. Not aligned by the math yet." };

const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...h } });
const err = (m, s = 400) => json({ error: m }, s);
const now = () => Date.now();
function rid(n = 16) { const b = new Uint8Array(n); crypto.getRandomValues(b); return [...b].map(x => x.toString(16).padStart(2, "0")).join(""); }
async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, "0")).join(""); }
function eq(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const clamp = v => Math.max(0, Math.min(1, v));
const st = s => (EARN[String(s || "").toUpperCase()] !== undefined ? String(s).toUpperCase() : "STABILIZE");
function lensOf(m) { let L = {}; try { L = JSON.parse(m.lens || "{}") || {}; } catch (e) { } const lens = L.lens && typeof L.lens === "object" ? L.lens : DEF;
  return { lens, caps: L.caps || {}, quiet: !!L.quiet, dateOn: !!L.dateOn, reveal: L.reveal || {}, anchors: Array.isArray(L.anchors) ? L.anchors.slice(0, 3) : [], moments: Array.isArray(L.moments) ? L.moments : [], work: L.work && typeof L.work === "object" ? L.work : null }; }
/* Dec 28: the work card (what you do, skills, open to). Plain text only, short, no links counted or ranked. */
const WORK_OPEN = ["Collaborating", "Hiring", "Being hired", "Mentoring", "Being mentored", "Freelance", "Investing"];
const wtxt = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
function workOf(w) { if (!w || typeof w !== "object") return null; const out = { what: wtxt(w.what, 60), skills: (Array.isArray(w.skills) ? w.skills : []).map(x => wtxt(x, 32)).filter(Boolean).slice(0, 8), open: (Array.isArray(w.open) ? w.open : []).filter(x => WORK_OPEN.includes(x)) }; return out.what || out.skills.length || out.open.length ? out : null; }
function shows(L, aud, part, t) { if (aud === "date" && !L.dateOn) return false; if (L.quiet && (part === "state" || part === "radiance")) return false;
  if (L.moments.some(m => m.aud === aud && m.part === part && m.until > t)) return true; return (L.lens[aud] || []).includes(part); }
function live(m, t) { return m.reading_at && t - m.reading_at < STALE_MS; }
function ceiling(m) { if (m.h != null && +m.h >= .95) return 1; return EARN[st(m.state)]; }
/* the clarity a viewer has earned on a member's face */
function clarityFor(m, rel, viewerId, t) {
  if (rel === "self") return ceiling(m);
  if (!live(m, t)) return 0;                                         /* no fresh reading: nothing is earned, the veil holds */
  if (m.h != null && +m.h < .30) return 0;                           /* re-veiled for everyone, nobody told */
  const L = lensOf(m), aud = AUD_OF[rel];
  if (!shows(L, aud, "face", t)) return 0;
  let cap = L.caps[aud] === undefined ? 1 : +L.caps[aud];
  if (viewerId && L.reveal[viewerId] !== undefined) cap = Math.max(cap, +L.reveal[viewerId]);
  return clamp(Math.min(ceiling(m) * MULT[rel], cap));
}
function label(rel, c) { if (rel === "self") return `Your clarity: ${Math.round(c * 100)}%`; if (NONUM[rel]) return HELD[rel]; return c <= 0 ? "Aligned. Clarity held." : `Aligned. ${Math.round(c * 100)}% clarity · ${REL_WORD[rel]}`; }
async function relation(db, me, other) {
  if (me === other) return "self";
  const r = await db.prepare("SELECT kind FROM links WHERE status='accepted' AND ((a=?1 AND b=?2) OR (a=?2 AND b=?1))").bind(me, other).all();
  const k = (r.results || []).map(x => x.kind); if (k.includes("date")) return "date";
  const q = await db.prepare("SELECT id,arc FROM members WHERE id IN (?1,?2)").bind(me, other).all(), A = {}; for (const x of q.results || []) A[x.id] = x.arc;
  const tn = tune(A[me], A[other]);
  if (k.length) return tn || "linked";                              /* connected: Core or PI Circle only if the arcs say so */
  return tn ? "aligned" : "stranger"; }                             /* in tune by the math but not connected: still veiled like a stranger */
async function auth(req, db) {
  const h = req.headers.get("authorization") || ""; const m = h.match(/^Bearer\s+([a-f0-9]{32})\.([a-f0-9]{64})$/i); if (!m) return null;
  const row = await db.prepare("SELECT * FROM members WHERE id=?1").bind(m[1]).first(); if (!row) return null;
  return eq(await sha(m[2]), row.key_hash) ? row : null; }
async function body(req, max = 2e6) { const len = +req.headers.get("content-length") || 0; if (len > max) throw new Error("too large"); const t = await req.text(); if (t.length > max) throw new Error("too large"); return t ? JSON.parse(t) : {}; }
async function activeBloom(db, id, t) { return await db.prepare("SELECT * FROM blooms WHERE member=?1 AND until>?2 ORDER BY at DESC LIMIT 1").bind(id, t).first(); }
/* what one viewer may see of one member */
async function card(db, m, rel, viewer, t) {
  const c = clarityFor(m, rel, viewer.id, t), L = lensOf(m), aud = rel === "self" ? "core" : AUD_OF[rel], self = rel === "self", out = { id: m.id, rel, label: label(rel, c) };
  const see = p => self || shows(L, aud, p, t);
  out.handle = m.handle; if (see("arc")) { out.arc = m.arc; if (!self && viewer.arc) { out.tune = tune(viewer.arc, m.arc); out.chord = chord(viewer.arc, m.arc); } } if (see("state") && !(m.h != null && +m.h < .30 && !self)) out.state = st(m.state);
  if (self || (!NONUM[rel] && c > 0)) out.clarity = Math.round(c * 100);   /* strangers never get a number; a re-veil shows none either */
  out.face = c > 0 ? `/api/tribe/face/${m.id}` : null;                 /* null: the orb, in their arc's colour */
  if (see("radiance")) { const b = await activeBloom(db, m.id, t); if (b && (self || b.audience === "all" || b.audience === rel || (b.audience === "one" && b.target === viewer.id))) out.bloom = { id: b.id, full: !!b.full, line: b.line, until: b.until }; }
  if (L.work && rel !== "stranger") out.work = workOf(L.work);   /* the work card: for people you're linked or in tune with, never strangers */
  out.live = !!live(m, t); return out; }

export async function onRequest(ctx) {
  const { request: req, env, params } = ctx, db = env.TRIBE_DB; if (!db) return err("TRIBE database not connected", 503);
  const path = (params.path || []).join("/"), M = req.method, t = now();
  try {
    if (path === "status" && M === "GET") return json({ open: env.TRIBE_OPEN === "1", levels: LEVELS, samples: env.TRIBE_SAMPLES !== "0" });   /* TRIBE_SAMPLES = "0" hides every sample profile for everyone */
    /* join: closed until the owner opens TRIBE; an invite code works meanwhile */
    if (path === "join" && M === "POST") { const b = await body(req, 4e3);
      if (env.TRIBE_OPEN !== "1" && !(env.TRIBE_INVITE_HASH && typeof b.invite === "string" && b.invite.length >= 16 && eq(await sha(b.invite), env.TRIBE_INVITE_HASH))) return err("TRIBE opens soon", 403);
      const arc = Math.round(+b.arc); if (!(arc >= 1 && arc <= 88)) return err("arc must be 1 to 88");
      const id = rid(16), key = rid(32), handle = String(b.handle || "").slice(0, 32);
      await db.prepare("INSERT INTO members (id,key_hash,handle,arc,state,h,reading_at,lens,created_at) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)")
        .bind(id, await sha(key), handle, arc, st(b.state), isFinite(+b.h) ? +b.h : null, isFinite(+b.h) ? t : 0, JSON.stringify({ lens: DEF }), t).run();
      return json({ id, token: `${id}.${key}` }, 201); }
    const me = await auth(req, db); if (!me) return err("sign in first", 401);
    if (path === "me" && M === "GET") { return json({ me: await card(db, me, "self", me, t), lens: lensOf(me) }); }
    if (path === "me" && M === "DELETE") { await db.batch([db.prepare("DELETE FROM faces WHERE member=?1").bind(me.id), db.prepare("DELETE FROM links WHERE a=?1 OR b=?1").bind(me.id),
        db.prepare("DELETE FROM blooms WHERE member=?1").bind(me.id), db.prepare("DELETE FROM activity WHERE to_member=?1 OR from_member=?1").bind(me.id), db.prepare("DELETE FROM tunes WHERE a=?1 OR b=?1").bind(me.id), db.prepare("DELETE FROM posts WHERE member=?1 OR room LIKE ?2").bind(me.id, "%" + me.id + "%"), db.prepare("DELETE FROM blocks WHERE a=?1 OR b=?1").bind(me.id), db.prepare("DELETE FROM members WHERE id=?1").bind(me.id)]); return json({ deleted: true }); }
    /* a live reading from the device (the app computes H and state with GATE88's own math; the server only stores them) */
    if (path === "reading" && M === "POST") { const b = await body(req, 2e3); const arc = Math.round(+b.arc); if (!(arc >= 1 && arc <= 88)) return err("arc must be 1 to 88");
      const h = isFinite(+b.h) ? clamp(+b.h) : null; await db.prepare("UPDATE members SET arc=?2,state=?3,h=?4,reading_at=?5 WHERE id=?1").bind(me.id, arc, st(b.state), h, t).run(); return json({ ok: true }); }
    if (path === "lens" && M === "PUT") { const b = await body(req, 2e4), L = lensOf(me), lens = {};
      for (const a of Object.keys(DEF)) lens[a] = (Array.isArray(b.lens && b.lens[a]) ? b.lens[a] : L.lens[a] || []).filter(p => PARTS.includes(p));
      const caps = {}; for (const a of Object.keys(DEF)) if (b.caps && isFinite(+b.caps[a])) caps[a] = clamp(+b.caps[a]);
      const reveal = {}; if (b.reveal && typeof b.reveal === "object") for (const k of Object.keys(b.reveal).slice(0, 200)) if (/^[a-f0-9]{32}$/.test(k) && isFinite(+b.reveal[k])) reveal[k] = clamp(+b.reveal[k]);
      const moments = (Array.isArray(b.moments) ? b.moments : []).filter(m => m && DEF[m.aud] && PARTS.includes(m.part) && +m.until > t).slice(0, 50).map(m => ({ aud: m.aud, part: m.part, until: Math.min(+m.until, t + DAY) }));
      const anchors = (Array.isArray(b.anchors) ? b.anchors : []).filter(x => /^[a-f0-9]{32}$/.test(x)).slice(0, 3);
      await db.prepare("UPDATE members SET lens=?2 WHERE id=?1").bind(me.id, JSON.stringify({ lens, caps, quiet: !!b.quiet, dateOn: !!b.dateOn, reveal, moments, anchors, work: workOf(b.work) })).run(); return json({ ok: true }); }
    /* one image, already veiled on the device at each fixed level; the server keeps them and hands out only the earned one */
    if (path === "face" && M === "PUT") { const b = await body(req, 2.5e6); const lv = b.levels || {}; const stmts = [db.prepare("DELETE FROM faces WHERE member=?1").bind(me.id)];
      for (const L of LEVELS) { const u = lv[L]; const m = typeof u === "string" && u.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/); if (!m) return err(`level ${L} missing`); if (m[2].length > 200000) return err("image too large");
        stmts.push(db.prepare("INSERT INTO faces (member,level,mime,data) VALUES (?1,?2,?3,?4)").bind(me.id, L, m[1], m[2])); }
      await db.batch(stmts); return json({ ok: true }); }
    if (path === "face" && M === "DELETE") { await db.prepare("DELETE FROM faces WHERE member=?1").bind(me.id).run(); return json({ ok: true }); }
    let mm;
    if ((mm = path.match(/^face\/([a-f0-9]{32})$/)) && M === "GET") { const m = await db.prepare("SELECT * FROM members WHERE id=?1").bind(mm[1]).first(); if (!m) return err("not found", 404);
      const rel = await relation(db, me.id, m.id), c = clarityFor(m, rel, me.id, t); if (c <= 0) return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
      const lvl = Math.max(...LEVELS.filter(L => L <= Math.round(c * 100) + 1e-9), 0); if (!lvl) return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
      const f = await db.prepare("SELECT mime,data FROM faces WHERE member=?1 AND level=?2").bind(m.id, lvl).first(); if (!f) return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
      const bin = Uint8Array.from(atob(f.data), ch => ch.charCodeAt(0)); return new Response(bin, { headers: { "content-type": f.mime, "cache-control": "private, no-store", "x-veil-level": NONUM[rel] ? "held" : String(lvl) } }); }
    /* your circle: everyone you're linked with, as their Lens lets you see them */
    if (path === "circle" && M === "GET") { const r = await db.prepare("SELECT CASE WHEN a=?1 THEN b ELSE a END AS other, kind FROM links WHERE status='accepted' AND (a=?1 OR b=?1)").bind(me.id).all();
      const ids = [...new Set((r.results || []).map(x => x.other))].slice(0, 200), out = [];
      for (const id of ids) { const m = await db.prepare("SELECT * FROM members WHERE id=?1").bind(id).first(); if (m) out.push(await card(db, m, await relation(db, me.id, id), me, t)); }
      return json({ circle: out }); }
    if (path === "discover" && M === "GET") { const r = await db.prepare("SELECT * FROM members WHERE id<>?1 AND reading_at>?2 AND id NOT IN (SELECT b FROM blocks WHERE a=?1 UNION SELECT a FROM blocks WHERE b=?1) ORDER BY reading_at DESC LIMIT 60").bind(me.id, t - STALE_MS).all(); const out = [];
      for (const m of r.results || []) { const rel = await relation(db, me.id, m.id); if (rel === "stranger" || rel === "aligned") out.push(await card(db, m, rel, me, t)); }
      const pend = await db.prepare("SELECT b FROM links WHERE a=?1 AND status='pending'").bind(me.id).all(), asked = new Set((pend.results || []).map(x => x.b));
      for (const p of out) if (asked.has(p.id)) p.asked = true;
      return json({ people: out }); }
    if (path === "link" && M === "POST") { const b = await body(req, 1e3); if (!/^[a-f0-9]{32}$/.test(b.to || "") || b.to === me.id) return err("who?"); if (await blocked(db, me.id, b.to)) return err("not available", 403); const kind = b.kind === "date" ? "date" : "tribe";   /* Core or circle is the math's call, not a request */
      if (kind === "date" && !lensOf(me).dateOn) return err("turn DATE88 on first");
      const back = await db.prepare("SELECT * FROM links WHERE a=?1 AND b=?2").bind(b.to, me.id).first();
      if (back && (back.kind === "date") === (kind === "date")) { await db.prepare("UPDATE links SET status='accepted', at=?3 WHERE a=?1 AND b=?2").bind(b.to, me.id, t).run(); await note(db, b.to, me.id, "linked", kind, ""); return json({ status: "accepted" }); }
      await db.prepare("INSERT OR REPLACE INTO links (a,b,kind,status,at) VALUES (?1,?2,?3,'pending',?4)").bind(me.id, b.to, kind, t).run(); await note(db, b.to, me.id, "asked", kind, ""); return json({ status: "pending" }); }
    if (path === "link" && M === "DELETE") { const b = await body(req, 1e3); await db.prepare("DELETE FROM links WHERE (a=?1 AND b=?2) OR (a=?2 AND b=?1)").bind(me.id, String(b.to || "")).run(); return json({ ok: true }); }
    /* Bloom: the device decides you're radiant (PEAK held 3 minutes); sharing is your choice of who */
    if (path === "bloom" && M === "POST") { const b = await body(req, 2e3); if (!(me.h != null && +me.h >= .90 && live(me, t))) return err("a Bloom is computed, not claimed: no PEAK reading", 409);
      const aud = ["core", "pi", "date", "one", "all"].includes(b.audience) ? b.audience : "core", id = rid(16), line = String(b.line || "").slice(0, 80);
      await db.prepare("INSERT INTO blooms (id,member,audience,target,line,full,at,until) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)").bind(id, me.id, aud, aud === "one" ? String(b.to || "") : null, line, +me.h >= .95 ? 1 : 0, t, t + DAY).run();
      const r = await db.prepare("SELECT CASE WHEN a=?1 THEN b ELSE a END AS other, kind FROM links WHERE status='accepted' AND (a=?1 OR b=?1)").bind(me.id).all();
      for (const x of r.results || []) { const rl = await relation(db, me.id, x.other); if (aud === "all" || aud === rl || (aud === "one" && x.other === b.to)) await note(db, x.other, me.id, "bloom", id, `Arc ${me.arc} is radiant`); }
      return json({ id, until: t + DAY }, 201); }
    if (path === "echo" && M === "POST") { const b = await body(req, 1e3); const bl = await db.prepare("SELECT * FROM blooms WHERE id=?1 AND until>?2").bind(String(b.bloom || ""), t).first(); if (!bl) return err("that Bloom has folded", 404);
      const rel = await relation(db, me.id, bl.member); if (!(bl.audience === "all" || bl.audience === rel || (bl.audience === "one" && bl.target === me.id))) return err("not shared with you", 403);
      const kind = b.kind === "hold" ? "hold" : "echo"; await note(db, bl.member, me.id, kind, bl.id, kind === "hold" ? `Arc ${me.arc} held your note` : `Arc ${me.arc} echoed you`); return json({ ok: true }); }
    /* Anchors: only the member's own tap sends this, and it carries no state and no number */
    if (path === "company" && M === "POST") { const L = lensOf(me); for (const a of L.anchors) await note(db, a, me.id, "company", null, `Arc ${me.arc} would like company`); return json({ told: L.anchors.length }); }
    /* Tune in together: two connected people hear their two arcs as one interval and breathe to one shared clock.
       Their veils lift side by side, never past what each has earned. */
    if (path === "tune" && M === "POST") { const b = await body(req, 1e3); if (!/^[a-f0-9]{32}$/.test(b.to || "")) return err("who?");
      const rel = await relation(db, me.id, b.to); if (rel === "self" || rel === "stranger" || rel === "aligned") return err("connect first", 403);
      await db.prepare("UPDATE tunes SET ended=1 WHERE (a=?1 OR b=?1) AND ended=0").bind(me.id).run();
      const id = rid(16); await db.prepare("INSERT INTO tunes (id,a,b,created,at,until,ended) VALUES (?1,?2,?3,?4,0,?5,0)").bind(id, me.id, b.to, t, t + 5 * 60e3).run();
      await note(db, b.to, me.id, "tune", id, `Arc ${me.arc} would like to tune in with you`); return json({ id }, 201); }
    if (path === "tune/join" && M === "POST") { const b = await body(req, 1e3); const x = await db.prepare("SELECT * FROM tunes WHERE id=?1 AND b=?2 AND ended=0 AND until>?3").bind(String(b.id || ""), me.id, t).first(); if (!x) return err("that moment has passed", 404);
      if (!x.at) { await db.prepare("UPDATE tunes SET ended=1 WHERE (a=?1 OR b=?1) AND ended=0 AND id<>?2").bind(me.id, x.id).run(); await db.prepare("UPDATE tunes SET at=?2, until=?3 WHERE id=?1").bind(x.id, t + 3000, t + 3000 + 10 * 60e3).run(); }
      return json({ ok: true }); }
    if (path === "tune/leave" && M === "POST") { const b = await body(req, 1e3); await db.prepare("UPDATE tunes SET ended=1 WHERE id=?1 AND (a=?2 OR b=?2)").bind(String(b.id || ""), me.id).run(); return json({ ok: true }); }
    if (path === "tune" && M === "GET") { const r = await db.prepare("SELECT * FROM tunes WHERE (a=?1 OR b=?1) AND (until>?2 OR ended=1) AND created>?3 ORDER BY created DESC LIMIT 3").bind(me.id, t, t - 30 * 60e3).all(), out = [];
      for (const x of r.results || []) { const oid = x.a === me.id ? x.b : x.a, m = await db.prepare("SELECT * FROM members WHERE id=?1").bind(oid).first(); if (!m) continue;
        const rel = await relation(db, me.id, oid); if (rel === "stranger" || rel === "aligned") continue;
        out.push({ id: x.id, role: x.a === me.id ? "asked" : "invited", status: x.ended || x.until <= t ? "ended" : x.at ? "live" : "pending", at: x.at, until: x.until, mine: me.arc, other: await card(db, m, rel, me, t) }); }
      return json({ now: t, tunes: out }); }
    /* Channels (27 Dec "Slack meets WhatsApp"): group rooms everyone in TRIBE can read and post in; Direct: one-to-one, only
       between people who've connected (a link both accepted). Samples live on the device only and never post here. */
    const chm = path.match(/^channels\/([a-z0-9]{2,16})$/), dmm = path.match(/^dm\/([a-f0-9]{32})$/);
    if (chm || dmm) { let room;
      if (chm) { if (!CHANNELS.includes(chm[1])) return err("no such channel", 404); room = "ch:" + chm[1]; }
      else { const o = dmm[1]; if (o === me.id) return err("who?");
        const ok = await db.prepare("SELECT 1 FROM links WHERE status='accepted' AND ((a=?1 AND b=?2) OR (a=?2 AND b=?1))").bind(me.id, o).first(); if (!ok) return err("connect first", 403); if (await blocked(db, me.id, o)) return err("not available", 403);
        room = "dm:" + [me.id, o].sort().join(":"); }
      if (M === "GET") { const r = await db.prepare("SELECT p.id,p.member,p.text,p.at,m.handle,m.arc,m.lens FROM posts p JOIN members m ON m.id=p.member WHERE p.room=?1 AND p.member NOT IN (SELECT b FROM blocks WHERE a=?2 UNION SELECT a FROM blocks WHERE b=?2) ORDER BY p.at DESC LIMIT 60").bind(room, me.id).all();
        const posts = (r.results || []).reverse().map(x => { const o = { id: x.id, member: x.member, handle: x.handle, text: x.text, at: x.at }; if (x.member === me.id || dmm || shows(lensOf(x), "everyone", "arc", t)) o.arc = x.arc; return o; });
        return json({ posts }); }
      if (M === "POST") { const b = await body(req, 4e3), text = String(b.text || "").replace(/\s+/g, " ").trim().slice(0, 600); if (!text) return err("say something");
        const last = await db.prepare("SELECT at FROM posts WHERE member=?1 ORDER BY at DESC LIMIT 1").bind(me.id).first(); if (last && t - last.at < 2500) return err("one moment", 429);
        const id = rid(12); await db.prepare("INSERT INTO posts (id,room,member,text,at) VALUES (?1,?2,?3,?4,?5)").bind(id, room, me.id, text, t).run();
        if (dmm) await note(db, dmm[1], me.id, "dm", room, `${me.handle || "Someone"} sent you a message`);
        return json({ id, at: t }, 201); } }
    /* Dec 28 (audit pass 3, gap 2): glimmers, blocks and reports land here for real people. A glimmer is private and never
       counted; a block works both ways on the server (no DMs, no posts shown, no discovery); a report is kept for the TRIBE team. */
    if (path === "glimmer" && M === "POST") { const b = await body(req, 1e3), to = String(b.to || ""); if (!/^[a-f0-9]{32}$/.test(to) || to === me.id) return err("who?");
      if (await blocked(db, me.id, to)) return json({ ok: true });
      const was = await db.prepare("SELECT 1 FROM activity WHERE to_member=?1 AND from_member=?2 AND kind='glimmer' AND at>?3").bind(to, me.id, t - 12 * 3600e3).first();
      if (!was) await note(db, to, me.id, "glimmer", null, `${me.handle || "Someone"} sent you a glimmer`); return json({ ok: true }); }
    if (path === "block" && (M === "POST" || M === "DELETE")) { const b = await body(req, 1e3), o = String(b.member || ""); if (!/^[a-f0-9]{32}$/.test(o) || o === me.id) return err("who?");
      if (M === "POST") { await db.batch([db.prepare("INSERT OR IGNORE INTO blocks (a,b,at) VALUES (?1,?2,?3)").bind(me.id, o, t), db.prepare("DELETE FROM links WHERE (a=?1 AND b=?2) OR (a=?2 AND b=?1)").bind(me.id, o)]); }
      else await db.prepare("DELETE FROM blocks WHERE a=?1 AND b=?2").bind(me.id, o).run();
      return json({ ok: true }); }
    if (path === "report" && M === "POST") { const b = await body(req, 4e3), o = String(b.member || ""); if (!/^[a-f0-9]{32}$/.test(o) || o === me.id) return err("who?");
      const reason = String(b.reason || "").replace(/\s+/g, " ").trim().slice(0, 500);
      await db.prepare("INSERT INTO reports (id,reporter,member,reason,at,status) VALUES (?1,?2,?3,?4,?5,'open')").bind(rid(12), me.id, o, reason, t).run();
      return json({ ok: true }, 201); }
    if (path === "activity" && M === "GET") { const r = await db.prepare("SELECT id,from_member,kind,ref,text,at FROM activity WHERE to_member=?1 ORDER BY at DESC LIMIT 100").bind(me.id).all(); return json({ activity: r.results || [] }); }
    return err("unknown", 404);
  } catch (e) { return err(String(e && e.message || e).slice(0, 120), /too large/.test(String(e)) ? 413 : 400); }
}
async function blocked(db, x, y) { return !!(await db.prepare("SELECT 1 FROM blocks WHERE (a=?1 AND b=?2) OR (a=?2 AND b=?1)").bind(x, y).first()); }
async function note(db, to, from, kind, ref, text) { await db.prepare("INSERT INTO activity (id,to_member,from_member,kind,ref,text,at) VALUES (?1,?2,?3,?4,?5,?6,?7)").bind(rid(16), to, from, kind, ref, text, now()).run(); }
