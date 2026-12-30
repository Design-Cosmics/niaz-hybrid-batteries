/** End-to-end checks against the production build. Run: npm run build && npm run test:site */
import { chromium } from "playwright-core";
import { startSite } from "./server.mjs";

const site = await startSite(), { base, mails } = site;
const fails = []; let passed = 0;
const ok = (cond, msg) => { if (cond) passed++; else { fails.push(msg); console.log("FAIL", msg); } };
const pool = async (list, n, fn) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
const get = (p, o) => fetch(base + p, { redirect: "manual", ...o });

async function http() {
  const xml = await (await get("/sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
  const pages = new Set(["/", ...listed]), assets = new Set(), titles = new Map(), descs = new Map(), seen = new Set();
  let layer = [...pages];
  while (layer.length) { // Follow every internal link from the sitemap outwards.
    const next = new Set();
    await pool(layer, 12, async (p) => {
      seen.add(p);
      const r = await get(p), html = await r.text();
      ok(r.status === 200, `${p} returned ${r.status}`);
      ok((html.match(/<h1[\s>]/g) ?? []).length === 1, `${p} should have one h1`);
      const t = html.match(/<title>([^<]*)/)?.[1], d = html.match(/name="description" content="([^"]*)/)?.[1], c = html.match(/rel="canonical" href="([^"]*)/)?.[1];
      ok(t && d && c, `${p} is missing title, description or canonical`);
      ok(c && new URL(c).pathname === p, `${p} canonical is ${c}`);
      ok(/property="og:image" content="https:\/\/niazhybridbattery\.com\//.test(html) && /name="twitter:card"/.test(html), `${p} social tags`);
      ok(/noindex/.test(html.match(/name="robots" content="([^"]*)/)?.[1] ?? "") !== listed.includes(p), `${p} noindex and sitemap disagree`);
      ok(!titles.has(t), `duplicate title: ${p} and ${titles.get(t)}`); titles.set(t, p);
      ok(!descs.has(d), `duplicate description: ${p} and ${descs.get(d)}`); descs.set(d, p);
      for (const m of html.matchAll(/ld\+json">(.*?)<\/script>/gs)) { try { JSON.parse(m[1]); passed++; } catch { ok(false, `${p} invalid structured data`); } }
      for (const m of html.matchAll(/<img(?![^>]*\balt=)[^>]*>/g)) ok(false, `${p} image without alt: ${m[0].slice(0, 90)}`);
      for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) { if (m[1].startsWith("/img/")) assets.add(m[1]); else if (!pages.has(m[1])) { pages.add(m[1]); next.add(m[1]); } }
      for (const m of html.matchAll(/(?:src|srcSet|srcset)="(\/img\/[^"]*)/g)) for (const s of m[1].split(",")) assets.add(s.trim().split(" ")[0]);
    });
    layer = [...next].filter((p) => !seen.has(p));
  }
  await pool(assets, 16, async (a) => ok((await get(a, { method: "HEAD" })).status === 200, `missing asset ${a}`));
  console.log(`http: ${seen.size} pages, ${assets.size} images, ${listed.length} in sitemap`);

  // Every address the WordPress site used.
  for (const p of ["/abs-replacement/", "/abs-system/", "/batteries-prices/", "/benefits/", "/contact-us/", "/location/", "/oem-grade-batteries/", "/why-us/", "/work-proof/"]) ok((await get(p)).status === 200, `old URL ${p}`);
  for (const [p, to] of [["/home/", "/"], ["/home-2/", "/"], ["/hybridbatteryabssolutions/", "/services/"], ["/sitemap_index.xml", "/sitemap.xml"]]) {
    const r = await fetch(base + p); ok(r.ok && new URL(r.url).pathname === to, `${p} should lead to ${to}, got ${r.url}`);
  }
  for (const p of ["/nope/", "/vehicles/nope/", "/vehicles/toyota/nope/", "/services/nope/"]) ok((await get(p)).status === 404, `${p} should be 404`);
  const h = (await get("/")).headers;
  ok(h.get("x-content-type-options") === "nosniff" && !h.get("x-powered-by"), "security headers");
}

async function api() {
  const good = { form: "quote", name: "Test Person", phone: "0300 1234567", brand: "Toyota", model: "Aqua", year: "2016", message: "Line one\nLine two" };
  const post = (d, headers = {}) => { const f = new FormData(); for (const [k, v] of Object.entries(d)) f.set(k, v); return get("/api/lead/", { method: "POST", body: f, headers: { accept: "application/json", "x-forwarded-for": `10.0.0.${Math.ceil(Math.random() * 250)}`, ...headers } }); };
  let n = mails.length;
  let r = await post({ ...good, name: "Eve\r\nBcc: x@example.com" }); ok(r.status === 200, `lead accepted, got ${r.status}`);
  const m = mails.find((x) => x.subject.includes("Eve")); ok(m && !/[\r\n]/.test(m.subject) && m.to[0] === "owner@example.com" && m.text.includes("Line one\nLine two"), "lead email content");
  r = await post({ ...good, name: "", year: "1850" }); const j = await r.json(); ok(r.status === 422 && j.errors.name && j.errors.year, "server validation");
  n = mails.length; r = await post({ ...good, website: "spam" }); ok(r.status === 200 && mails.length === n, "honeypot discards");
  r = await post(good, { "sec-fetch-site": "cross-site" }); ok(r.status === 403, "cross-site post refused");
  r = await post({ ...good, name: "<b>x" }, { accept: "text/html", "x-forwarded-for": "10.9.9.8" }); ok(r.status === 200 && (await r.text()).includes("Thank you"), "works without JavaScript");
  const codes = []; for (let i = 0; i < 9; i++) codes.push((await post(good, { "x-forwarded-for": "10.9.9.9" })).status);
  ok(codes.slice(0, 8).every((c) => c === 200) && codes[8] === 429, `rate limit: ${codes}`);
  ok((await get("/api/lead/")).status === 405, "GET not allowed on lead API");
}

const browser = await chromium.launch(process.env.CI ? {} : { channel: "chrome" });
const open = async (path, o = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...o }), pg = await ctx.newPage();
  pg.on("console", (m) => { if (m.type() === "error") ok(false, `${path} console: ${m.text().slice(0, 200)}`); });
  pg.on("pageerror", (e) => ok(false, `${path} error: ${e.message.slice(0, 200)}`));
  await pg.goto(base + path, { waitUntil: "load" });
  return pg;
};
const PAGES = ["/", "/why-us/", "/services/", "/services/battery-balancing/", "/abs-replacement/", "/abs-system/", "/vehicles/", "/vehicles/toyota/", "/vehicles/toyota/prius/", "/vehicles/haval/h6/", "/vehicles/byd/seal/", "/batteries-prices/", "/oem-grade-batteries/", "/battery-warranty/", "/battery-guide/", "/work-proof/", "/location/", "/benefits/", "/contact-us/", "/image-credits/"];

async function layout() {
  await pool(PAGES, 4, async (p) => {
    const pg = await open(p, { reducedMotion: "reduce" });
    for (const w of [1920, 1366, 1024, 768, 390, 320]) {
      await pg.setViewportSize({ width: w, height: 800 });
      await pg.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const wide = await pg.evaluate(() => {
        const W = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth <= W) return "";
        return [...document.querySelectorAll("main *, footer *, header *")].filter((e) => e.getBoundingClientRect().right > W + 1 && !e.closest(".rail,.tbl,.hero__img")).slice(0, 2).map((e) => e.outerHTML.slice(0, 80)).join(" | ") || "scrolls sideways";
      });
      ok(!wide, `${p} at ${w}px overflows: ${wide}`);
    }
    // Load every lazy image and make sure it decodes.
    const broken = await pg.evaluate(async () => {
      const imgs = [...document.querySelectorAll("main img")]; imgs.forEach((i) => (i.loading = "eager"));
      const r = await Promise.all(imgs.map((i) => i.decode().then(() => "", () => i.currentSrc)));
      return r.filter(Boolean);
    });
    ok(!broken.length, `${p} broken images: ${broken}`);
    const heads = await pg.$$eval("h1,h2,h3,h4", (h) => h.map((x) => +x.tagName[1]));
    ok(heads.every((l, i) => !i || l <= heads[i - 1] + 1), `${p} heading levels skip`);
    const small = await pg.evaluate(() => [...document.querySelectorAll("main .btn, header .iconbtn, main select, main input:not(.hp)")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 40).length);
    ok(!small, `${p} has ${small} small touch targets`);
    await pg.context().close();
  });
}

/** The opening battery: scroll-driven on wide screens, tap-driven on phones and with reduced motion. */
async function battery() {
  const state = (pg) => pg.evaluate(() => ({ p: +getComputedStyle(document.querySelector(".bx")).getPropertyValue("--p"), on: document.querySelector(".bx__list .is-on button")?.textContent ?? null }));
  const pg = await open("/"); await pg.setViewportSize({ width: 1366, height: 768 }); await pg.waitForSelector(".bx.is-pinned");
  const to = async (t) => { await pg.evaluate((t) => { const e = document.querySelector(".bx"); scrollTo({ top: e.getBoundingClientRect().top + scrollY + t * (e.offsetHeight - innerHeight), behavior: "instant" }); }, t); await pg.waitForTimeout(250); return state(pg); };
  const shut = await to(0), end = await to(0.98), back = await to(0);
  ok(shut.p < 0.05 && !shut.on, `battery starts closed (${JSON.stringify(shut)})`);
  ok(end.p === 1 && end.on === "Safety plug", `scrolling opens it to the last part (${JSON.stringify(end)})`);
  ok(back.p < 0.05 && !back.on, "scrolling back closes it");
  await pg.click(".bx__list button:has-text('Cooling fan')"); await pg.waitForTimeout(1500);
  ok((await state(pg)).on === "Cooling fan", "choosing a part scrolls to it");
  await pg.context().close();
  for (const url of ["/", "/battery-guide/"]) {
    const m = await open(url); await m.setViewportSize({ width: 390, height: 844 });
    await m.locator(".bx__svg").scrollIntoViewIfNeeded(); await m.waitForFunction(() => +getComputedStyle(document.querySelector(".bx")).getPropertyValue("--p") === 1, null, { timeout: 5000 });
    ok(!(await m.$(".bx.is-pinned")), `${url} phone battery is not pinned`);
    await m.click(".bx__list button:has-text('Safety plug')");
    ok((await state(m)).on === "Safety plug" && await m.getAttribute(".bx__list .is-on button", "aria-expanded") === "true", `${url} phone tap shows a part`);
    await m.context().close();
  }
}

/** Animations must finish with everything visible, and must not run for people who turn motion off. */
async function motion() {
  const pg = await open("/");
  await pg.evaluate(() => { const start = document.startViewTransition.bind(document); window.morphs = []; document.startViewTransition = (...a) => { const t = start(...a); t.ready.then(() => window.morphs.push(...document.getAnimations().map((x) => x.effect.pseudoElement)), () => {}); return t; }; });
  await pg.locator(".rail").scrollIntoViewIfNeeded(); await pg.waitForTimeout(1600);
  ok(await pg.evaluate(() => { const c = document.querySelector(".rail .car"), i = c.querySelector("img"), h = c.closest(".sec").querySelector("h2"); return getComputedStyle(c).opacity === "1" && ["0px", "none"].includes(getComputedStyle(i).translate) && h.getBoundingClientRect().height > 20 && ["0px", "none"].includes(getComputedStyle(h).translate); }), "car and heading settle in place");
  await pg.click(".rail .car:nth-child(2) h3 a"); await pg.waitForURL(/toyota\/prius\/$/); await pg.waitForTimeout(900);
  ok((await pg.evaluate(() => window.morphs)).some((x) => x?.includes("car-toyota-prius")), "card photo grows into the vehicle page");
  await pg.context().close();
  const still = await open("/", { reducedMotion: "reduce" });
  const moving = await still.evaluate(() => document.getAnimations().filter((a) => a.effect.getComputedTiming().activeDuration > 1).map((a) => a.animationName ?? a.transitionProperty)); // the stylesheet cuts transitions to 0.01ms
  ok(!moving.length, `no animation with reduced motion (${moving})`);
  await still.context().close();
}

async function finder() {
  const h = await open("/"); await h.fill("#hs-q", "aqua"); await h.waitForSelector("#hs-o0"); 
  ok(await h.evaluate(() => { const r = document.getElementById("hs-o0").getBoundingClientRect(); return document.getElementById("hs-o0").contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }), "hero results are not covered");
  await h.keyboard.press("Enter"); await h.waitForURL(/\/vehicles\/toyota\/aqua\//); ok(true, "hero search opens the vehicle"); await h.context().close();
  const pg = await open("/");
  for (const name of [/^Hybrid/, /^Toyota/, /^Prius(?! )/]) await pg.locator(".fx__stage button", { hasText: name }).first().click();
  ok(await pg.locator(".pick--var button").count() > 1, "finder shows variants"); await pg.locator(".pick--var button").first().click();
  ok((await pg.locator(".res").innerText()).includes("Supported by Niaz"), "finder result verdict");
  ok(await pg.evaluate(() => document.activeElement?.classList.contains("fx__stage")), "finder moves focus to the result");
  await pg.locator(".fx__steps button").nth(1).click(); ok(await pg.locator(".pick button").count() > 5, "finder steps back to brands");
  await pg.fill("#fx-q", "vezel ru3"); await pg.waitForSelector("#fx-o0"); ok((await pg.locator("#fx-o0").innerText()).includes("Vezel"), "search by variant code");
  await pg.fill("#fx-q", "byd"); await pg.waitForTimeout(100); await pg.keyboard.press("ArrowDown"); ok(await pg.getAttribute("#fx-q", "aria-activedescendant") === "fx-o1", "arrow keys move the choice");
  await pg.fill("#fx-q", "byd seal"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(200);
  if (await pg.locator(".pick--var button").count()) await pg.locator(".pick--var button").first().click();
  ok((await pg.locator(".res").innerText()).includes("specialist"), "electric car is marked specialist");
  await pg.fill("#fx-q", "zzzz"); ok(await pg.locator(".fx .fx__list .none a[href*='wa.me']").isVisible(), "no match offers WhatsApp"); await pg.keyboard.press("Escape"); ok(await pg.locator(".fx .fx__list").isHidden(), "Escape closes the list");
  await pg.fill("#fx-q", "aqua"); await pg.locator("#fx-o0").click(); if (await pg.locator(".pick--var button").count()) await pg.locator(".pick--var button").first().click();
  await pg.locator(".res .btn--main").click(); await pg.waitForURL(/contact-us/);
  await pg.waitForFunction(() => document.querySelector("#q-model")?.value); ok(await pg.inputValue("#q-brand") === "Toyota" && (await pg.inputValue("#q-model")).startsWith("Aqua"), "quote form is prefilled from the finder");
  await pg.context().close();
  const off = await browser.newPage(); await off.route("**/vehicles.json", (r) => r.abort()); await off.goto(base); await off.locator(".fx__type").first().click(); ok(await off.getByText("We could not load the vehicle list").isVisible().catch(() => false) || await off.waitForSelector("text=We could not load the vehicle list", { timeout: 3000 }).then(() => true, () => false), "finder explains a failed load"); await off.close();
}

async function directory() {
  const pg = await open("/vehicles/"), n = () => pg.locator(".cars .car").count();
  ok(await n() === 24, "directory first page"); await pg.getByRole("button", { name: "Show more vehicles" }).click(); ok(await n() === 48, "show more");
  await pg.selectOption("#f-brand", "toyota"); await pg.selectOption("#f-types", "HEV"); ok((await pg.locator(".cars h3 span").allInnerTexts()).every((t) => t === "Toyota"), "brand filter");
  await pg.fill("#f-q", "prius"); ok(await n() >= 2 && await n() < 6, "text filter"); await pg.fill("#f-q", "qqq"); await pg.getByRole("button", { name: "Clear filters" }).click(); ok(await n() === 24, "clear filters");
  await pg.locator(".cars h3 a").first().click(); await pg.waitForURL(/\/vehicles\/.+\/.+\//); ok(await pg.locator(".tbl table").isVisible(), "card opens the vehicle");
  await pg.context().close();
}

async function forms() {
  const pg = await open("/contact-us/");
  await pg.getByRole("button", { name: "Request a quote" }).click(); ok(await pg.locator(".fld__err:not(:empty)").count() === 5, "empty form shows five errors"); ok(await pg.evaluate(() => document.activeElement?.id) === "q-name", "first bad field gets focus");
  await pg.fill("#q-name", "Browser Test"); await pg.fill("#q-phone", "03001234567"); await pg.selectOption("#q-brand", "Honda"); await pg.fill("#q-model", "Vezel"); await pg.fill("#q-year", "2017");
  await pg.waitForFunction(() => document.querySelectorAll("#q-models option").length > 3); 
  await pg.evaluate(() => { window.open = (u) => { window.__wa = u; return null; }; }); await pg.getByRole("button", { name: /Send on WhatsApp/ }).click(); ok(decodeURIComponent(await pg.evaluate(() => window.__wa)).includes("Honda Vezel 2017"), "WhatsApp message carries the car");
  await pg.getByRole("button", { name: "Request a quote" }).click(); await pg.waitForSelector(".form .is-ok"); ok(mails.some((m) => m.subject.includes("Browser Test")), "quote form sends the lead"); ok(await pg.inputValue("#q-name") === "", "form resets");
  await pg.route("**/api/lead/", (r) => r.abort()); const errs = pg.listeners("console"); pg.removeAllListeners("console"); await pg.fill("#news-email", "a@example.com"); await pg.getByRole("button", { name: "Subscribe" }).click(); await pg.waitForSelector(".news .is-bad"); ok(errs.length > 0, "newsletter reports an offline error"); await pg.context().close();
  const p2 = await open("/"); await p2.fill("#news-email", "bad"); await p2.getByRole("button", { name: "Subscribe" }).click(); ok((await p2.locator("#news-status").innerText()).includes("valid email"), "newsletter validation");
  await p2.fill("#news-email", "fan@example.com"); await p2.getByRole("button", { name: "Subscribe" }).click(); await p2.waitForSelector(".news .is-ok"); ok(mails.some((m) => m.reply_to === "fan@example.com"), "newsletter sends"); await p2.context().close();
}

async function ui() {
  const m = await open("/", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await m.getByRole("button", { name: "Menu" }).click(); ok(await m.locator(".nav__menu").isVisible() && await m.evaluate(() => document.getElementById("main").inert), "mobile menu opens and traps the page");
  await m.keyboard.press("Escape"); ok(await m.getAttribute(".nav__toggle", "aria-expanded") === "false", "Escape closes menu");
  await m.getByRole("button", { name: "Menu" }).click(); await m.locator(".nav__list a", { hasText: "Services" }).click(); await m.waitForURL(/services/); await m.waitForTimeout(300); ok(!(await m.evaluate(() => document.body.classList.contains("is-locked"))), "menu closes after navigation");
  await m.goto(base); ok(await m.evaluate(() => document.querySelector(".svcs.swipe").scrollWidth > innerWidth * 2 && document.documentElement.scrollWidth <= innerWidth), "phone service cards swipe sideways inside the page");
  await m.evaluate(() => scrollTo(0, 1200)); await m.waitForTimeout(500); ok(await m.locator(".dock").isVisible(), "mobile action bar appears"); await m.context().close();

  const pg = await open("/work-proof/"); await pg.locator(".gal a").first().click(); ok(await pg.locator(".lb").isVisible(), "lightbox opens"); const first = await pg.locator(".lb p").innerText(); await pg.keyboard.press("ArrowRight"); ok(await pg.locator(".lb p").innerText() !== first, "lightbox arrow key"); await pg.keyboard.press("Escape"); ok(await pg.locator(".lb").isHidden(), "lightbox closes");
  await pg.locator(".nav__list a", { hasText: "Home" }).click(); await pg.waitForURL(base + "/"); await pg.waitForTimeout(400);
  await pg.getByRole("link", { name: "Find Your Vehicle" }).click(); await pg.waitForTimeout(1200); const top = await pg.evaluate(() => document.getElementById("finder").getBoundingClientRect().top); ok(top > -5 && top < 160, `hero button scrolls to finder (${top})`);
  ok(await pg.locator(".nav").evaluate((e) => e.classList.contains("is-stuck")), "nav turns solid on scroll");
  // After in-app navigation every reveal must still appear.
  const hidden = await pg.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0;
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.classList.contains("is-in")) continue;
      el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
      for (let i = 0; i < 40 && !el.classList.contains("is-in"); i++) await wait(50);
      if (!el.classList.contains("is-in")) bad++;
    }
    await wait(1100); return bad;
  });
  ok(!hidden, `${hidden} sections never revealed`);
  ok(await pg.evaluate(() => [...document.querySelectorAll("[data-count]")].every((e) => e.textContent === e.dataset.count)), "figures finish on the real value");
  const q = pg.locator(".faq summary").first(); await q.scrollIntoViewIfNeeded(); await q.click(); ok(await pg.locator(".faq__a").first().waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false), "FAQ opens"); await pg.context().close();
  const l = await open("/location/"); ok(!(await l.locator("iframe").count()), "map waits for a click"); await l.context().close();
  const nojs = await open("/", { javaScriptEnabled: false }); ok(await nojs.locator("#svc-h").evaluate((e) => getComputedStyle(e).opacity).catch(() => "1") === "1" && await nojs.locator(".svc").first().isVisible(), "content shows without JavaScript"); await nojs.context().close();
}

const guard = (name, fn) => fn().catch((e) => ok(false, `${name} stopped: ${e.message.split("\n")[0]}`));
await Promise.all([guard("http", http), guard("api", api), guard("layout", layout), guard("finder", finder), guard("battery", battery), guard("motion", motion), guard("directory", directory), guard("forms", forms), guard("ui", ui)]);
await browser.close(); site.stop();
console.log(`${passed} checks passed, ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
