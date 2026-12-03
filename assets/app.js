/* Меню AIR LOUNGE & BAR. Все тексты берутся из data/*.json — в этом файле текстов нет. */
(function () {
  "use strict";

  const LS_KEY = "menu-lang";
  const FALLBACK = "en";

  // Простые иконки (линии), используются как заглушки фото и в вкладках
  const ICONS = {
    hookah: '<path d="M12 2v3M9 5h6M10 5l-1 6h6l-1-6M8 11h8v2a4 4 0 0 1-8 0v-2Z"/><path d="M9 17c-2 0-3 1-3 2.5S7 22 12 22s6-1 6-2.5S17 17 15 17"/><path d="M16 12h2a2 2 0 0 1 2 2v1"/>',
    cocktail: '<path d="M4 4h16l-8 9z"/><path d="M12 13v7M8 20h8"/><path d="M15 4l3-2"/>',
    shot: '<path d="M7 4h10l-1.5 16h-7z"/><path d="M7.6 10h8.8"/>',
    beer: '<path d="M6 7h10v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M16 10h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M6 7a3 3 0 0 1 5-2.5A3 3 0 0 1 16 7"/>',
    spirits: '<path d="M10 2h4v4l2 3v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-3z"/><path d="M8 12h8"/>',
    wine: '<path d="M7 2h10v6a5 5 0 0 1-10 0z"/><path d="M12 13v8M8 21h8M7 6h10"/>',
    lemonade: '<path d="M6 6h12l-1.5 15h-9z"/><path d="M13 6l2-4"/><circle cx="12" cy="13" r="2.5"/>',
    soda: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 7h10M7 17h10"/>',
    tea: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1a3 3 0 0 1 0 6h-1"/><path d="M8 3v3M12 3v3"/>',
    milkshake: '<path d="M7 8h10l-1.5 13h-7z"/><path d="M6 8a6 4 0 0 1 12 0"/><path d="M13 4l2-2"/>',
    snack: '<path d="M5 11 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0"/><path d="M5 11c.9 3 .9 7.6 0 10.6"/><path d="M19 11c-.9 3-.9 7.6 0 10.6"/><path d="M5 21.6 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0 q0.70 -1 1.40 0 t1.40 0"/><path d="M6.8 18.2c2.6 0 3.6-1.6 5.2-2.8s3-1.8 5.2-1.6"/><path d="M5.6 3.2l4.8.6-2.8 3.9z"/><path d="M13.8 2.8l4.6 1.8-3.8 3z"/><path d="M7.6 4.6h.01M15.6 4.5h.01"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8c-2 0-5-1-5-3s3-2 5 3c2-5 5-5 5-3s-3 3-5 3"/>',
    cake: '<path d="M4 21h16M5 21v-7h14v7"/><path d="M5 17c2 1 3-1 4.7 0s2.6 1 4.6 0 3 1 4.7 0"/><path d="M12 14v-4M12 7a1 1 0 0 0 1-1c0-1-1-2-1-2s-1 1-1 2a1 1 0 0 0 1 1z"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
    umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/>',
    crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
    telegram: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 8-6"/>',
    google: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    gamepad: '<path d="M7.5 8h9a4.5 4.5 0 0 1 4.3 5.8l-1 3.3a2.2 2.2 0 0 1-3.8.8L14.4 16H9.6l-1.6 1.9a2.2 2.2 0 0 1-3.8-.8l-1-3.3A4.5 4.5 0 0 1 7.5 8z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="11.6" r=".5" fill="currentColor"/><circle cx="17.3" cy="13.4" r=".5" fill="currentColor"/>',
    dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.3" cy="8.3" r="1" fill="currentColor"/><circle cx="15.7" cy="8.3" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="8.3" cy="15.7" r="1" fill="currentColor"/><circle cx="15.7" cy="15.7" r="1" fill="currentColor"/>',
    idcard: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.2 16.2c.6-1.6 1.9-2.4 3.3-2.4s2.7.8 3.3 2.4"/><path d="M14.5 10h4.5M14.5 13.5h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.2a9.5 9.5 0 0 1 13 0"/><path d="M8.6 15.3a5 5 0 0 1 6.8 0"/><circle cx="12" cy="18.6" r=".9" fill="currentColor"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    yandex: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><path d="M13 6v9M13 6h-1.5a2.5 2.5 0 0 0 0 5H13M11 11l-2 4"/>'
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.cocktail}</svg>`;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let settings, ui, tabs = {}, lang, currentTab;

  // Текст на текущем языке; если пусто — английский, потом русский
  const t = (obj) => (obj && (obj[lang] || obj[FALLBACK] || obj.ru)) || "";
  const u = (key) => t(ui[key]);

  function pickLang() {
    const codes = settings.languages.map((l) => l.code);
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (codes.includes(saved)) return saved;
    } catch (e) { /* приватный режим */ }
    for (const l of navigator.languages || [navigator.language || ""]) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (codes.includes(c)) return c;
    }
    return settings.defaultLang || FALLBACK;
  }

  function num(n) {
    return new Intl.NumberFormat(lang === "en" ? "en-US" : lang, { maximumFractionDigits: 2 }).format(n);
  }
  function money(p) { return `${num(p)} ${settings.currency}`; }
  // пустое поле из админки ("" или null) — значит «не указано»
  const has = (v) => v !== null && v !== undefined && v !== "";
  // путь к фото из админки может прийти как "/photos/x.webp" — сайт лежит в подпапке, поэтому без первого "/"
  const src = (p) => String(p || "").replace(/^\/+/, "");
  function amount(a, unit) { return !has(a) || !unit ? "" : `${num(a)} ${u("unit_" + unit)}`; }

  // ---------------- отрисовка ----------------
  function renderLangs() {
    $("langs").innerHTML = settings.languages.map((l) =>
      `<button type="button" data-lang="${l.code}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join("");
  }

  function renderTabbar() {
    $("tabs").innerHTML = settings.tabs.map((id) => {
      const tab = tabs[id];
      // значок «О нас» — пламя из логотипа (картинка-маска), остальные — линейные значки
      const ic = tab.icon === "flame" ? '<i class="tab-flame" aria-hidden="true"></i>' : icon(tab.icon);
      return `<a class="tab" href="#${id}" data-tab="${id}" ${id === currentTab ? 'aria-current="page"' : ""}>${ic}<span>${esc(t(tab.tabLabel) || t(tab.title))}</span></a>`;
    }).join("");
    // «линза» переезжает под активную вкладку
    const bar = $("tabbar");
    bar.style.setProperty("--n", settings.tabs.length);
    bar.style.setProperty("--i", settings.tabs.indexOf(currentTab));
  }

  function renderHero() {
    const tab = tabs[currentTab];
    // подпись «Меню» под заголовком — только там, где она уместна (в файле вкладки "menuLabel": false убирает её)
    // "hideTitle": true — страница без большого заголовка (например «О нас» начинается сразу с приветствия)
    $("hero").hidden = !!tab.hideTitle;
    if (tab.layout === "event") {
      // страница ивента: эмодзи, название, подпись с датой
      // обложка ивента (картинка из админки) — вместо большого значка
      const top = tab.cover ? `<img class="ev-cover" src="${esc(src(tab.cover))}" alt="" decoding="async">`
        : tab.emoji ? `<div class="ev-emoji" aria-hidden="true">${esc(tab.emoji)}</div>` : "";
      // тема оформления: украшения за значком (icon) и картинка-сцена под ним (scene)
      const th = evTheme(tab) || {};
      const icon = th.noIcon ? "" : top && th.icon ? `<div class="ev-top">${th.icon()}${top}</div>` : top;
      $("hero").innerHTML = `${icon}${th.scene ? th.scene() : ""}<h1>${esc(t(tab.title))}</h1>${t(tab.subtitle) ? `<span>${esc(t(tab.subtitle))}</span>` : ""}${t(tab.text) ? `<p class="ev-intro">${esc(t(tab.text))}</p>` : ""}`;
      return fitHero();
    }
    const sb = tab.saleBanner;
    const note = sb && sb.show && t(sb.text) && saleOpen(tab) ? `<p class="sale-note">${icon("percent")}<span>${esc(t(sb.text))}</span></p>` : "";
    $("hero").innerHTML = tab.hideTitle ? "" : `<h1>${esc(t(tab.title))}</h1>${tab.menuLabel === false ? "" : `<span>${esc(u("menu"))}</span>`}${note}`;
    fitHero();
  }

  // длинный заголовок (например «PROMOTIONS») уменьшаем, чтобы он целиком помещался в ширину экрана
  function fitHero() {
    const h = $("hero").querySelector("h1");
    if (!h) return;
    h.style.fontSize = "";
    const avail = $("hero").clientWidth - 32;
    const need = h.scrollWidth;
    if (need > avail) {
      const size = parseFloat(getComputedStyle(h).fontSize);
      h.style.fontSize = Math.floor(size * avail / need) + "px";
    }
  }

  // название в кнопке ленты; у раздела-новинки «NEW» привязан к концу первой буквы — стоит справа от её верхней части
  // (ширина у якоря нулевая, так что название не сдвигается)
  function chipTitle(s) {
    const title = t(s.title);
    if (!s.isNew || !title) return esc(title);
    const [first, ...rest] = [...title];
    return `${esc(first)}<span class="chip-new-at"><span class="chip-new">${esc(u("newBadge") || "NEW")}</span></span>${esc(rest.join(""))}`;
  }

  // скидки раздела: если в «Плашке о скидках» заданы даты «с/по» — скидки и плашка видны только в эти дни
  function saleOpen(tab) {
    const b = tab && tab.saleBanner;
    if (!b) return true;
    const d = today();
    return (!b.from || d >= b.from) && (!b.to || d <= b.to);
  }

  // «Показывать фото позиций» выключено в админке — карточки без фото (классический вид меню)
  const photosOn = () => settings.showPhotos !== false;

  function photoHtml(it, sec) {
    if (!photosOn()) return "";
    if (it.photo) {
      return `<button class="photo" type="button" data-photo="${esc(src(it.photo))}" data-caption="${esc(t(it.name))}" aria-label="${esc(t(it.name))}">
        <img src="${esc(src(it.thumb || it.photo))}" alt="" decoding="async"></button>`;
    }
    return `<div class="photo">${icon(sec.icon)}</div>`;
  }

  function itemHtml(it, sec) {
    const desc = t(it.desc);
    const amt = amount(it.amount, it.unit);
    let price = "";
    if (has(it.price)) price = it.priceFrom ? u("priceFrom").replace("{price}", money(it.price)) : money(it.price);
    // старая цена (на странице ивента) — зачёркнутая перед новой
    let old = has(it.oldPrice) && has(it.price) ? `<s class="item-old">${esc(money(it.oldPrice))}</s>` : "";
    // скидка из админки: обычная цена зачёркнута, рядом — цена со скидкой (если у раздела заданы даты — только в эти дни)
    const saleOn = !!(it.sale && it.sale.on) && saleOpen(tabs[currentTab]);
    const sale = saleOn && has(it.sale.price) && has(it.price) && +it.sale.price < +it.price;
    if (sale) {
      old = `<s class="item-old">${esc(money(it.price))}</s>`;
      price = `<span class="item-new">${esc(money(it.sale.price))}</span>`;
    }
    // короткое описание (новые позиции) — над составом
    const tagline = t(it.tagline);
    const vars = (it.variants || []).filter((v) => has(v.price));
    // скидка у вариантов (лимонады 0,4 л / 1 л): у каждого своя «цена со скидкой»
    const vSale = (v) => saleOn && has(v.salePrice) && +v.salePrice < +v.price;
    const vPrice = (v) => vSale(v) ? `<s class="item-old">${esc(money(v.price))}</s><span class="item-new">${esc(money(v.salePrice))}</span>` : esc(money(v.price));
    const anySale = sale || vars.some(vSale);
    // варианты с подписью (джерки: куриные / свиные) — строками «подпись ··· цена»;
    // без подписи (лимонады 0,5 л / 1 л) — плашками
    const labeled = vars.some((v) => t(v.label));
    const variants = !vars.length ? "" : labeled
      ? `<div class="vrows">${vars.map((v) => `<div class="vrow"><span>${t(v.label) ? esc(t(v.label)) + (amount(v.amount, v.unit) ? ` <i class="vamt">${esc(amount(v.amount, v.unit))}</i>` : "") : esc(amount(v.amount, v.unit))}</span><span class="lead"></span><b>${vPrice(v)}</b></div>`).join("")}</div>`
      : `<div class="variants">${vars.map((v) => `<span class="variant">${esc(amount(v.amount, v.unit))} <b>${vPrice(v)}</b></span>`).join("")}</div>`;
    const amtHtml = amt ? `<div class="item-amount">${esc(amt)}</div>` : "";
    return `<article class="item${anySale ? " on-sale" : ""}${tagline ? " has-more" : ""}">
      ${photoHtml(it, sec)}
      <div class="item-body">
        <div class="item-head"><div class="item-name">${esc(t(it.name))}</div>${price ? `<span class="lead"></span><div class="item-price">${old}${sale ? price : esc(price)}</div>` : ""}</div>
        ${desc ? `<div class="item-desc">${esc(desc)}</div>` : ""}
        ${labeled ? variants + amtHtml : amtHtml + variants}
        ${tagline ? `<button type="button" class="desc-toggle" aria-expanded="false"><span class="dt-show">${esc(u("showDesc") || "Описание")}</span><span class="dt-hide">${esc(u("hideDesc") || "Скрыть")}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="item-more"><div><div class="item-tagline">${esc(tagline)}</div></div></div>` : ""}
      </div>
    </article>`;
  }

  function builderHtml(it) {
    const steps = (it.steps || []).map((s, i) => `<li class="step"><span class="step-num">${i + 1}</span>
      <div><div class="step-title">${esc(t(s.title))}</div><div class="step-options">${esc(t(s.options))}</div></div></li>`).join("");
    return `<div class="builder">
      <div class="item-head"><div class="item-name">${esc(t(it.name))}</div>${has(it.price) ? `<div class="item-price">${esc(money(it.price))}</div>` : ""}</div>
      ${t(it.desc) ? `<div class="item-desc">${esc(t(it.desc))}</div>` : ""}
      ${steps ? `<ol class="steps">${steps}</ol>` : ""}
    </div>`;
  }

  function promoHtml(it) {
    return `<article class="promo"><div class="promo-icon">${icon(it.icon)}</div>
      <div><div class="promo-title">${esc(t(it.name))}</div><div class="promo-text">${esc(t(it.desc))}</div></div></article>`;
  }

  // ---------- страница «О нас» ----------
  function aboutHtml(tab) {
    const row = (ic, label, value, extra = "") => `<div class="info-row">${icon(ic)}<div><div class="info-label">${esc(label)}</div><div class="info-value">${value}</div>${extra}</div></div>`;
    const features = (tab.features || []).map((f, i) => [f, i]).filter(([f]) => t(f.title)).map(([f, i]) => {
      const inner = `<div class="promo-icon">${icon(f.icon)}</div>
        <div class="promo-title">${esc(t(f.title))}</div><div class="promo-text">${esc(t(f.text))}</div>`;
      // у карточки есть список (настольные игры) — карточка нажимается и открывает его снизу
      return f.list && f.list.length
        ? `<button type="button" class="feature has-list" data-list="${i}">${inner}<span class="feature-more">${esc(t(f.listLabel))} ›</span></button>`
        : `<article class="feature">${inner}</article>`;
    }).join("");
    const rows = [];
    if (t(tab.hours && tab.hours.value)) rows.push(row("clock", t(tab.hours.label), esc(t(tab.hours.value))));
    if (t(tab.address && tab.address.value)) {
      const map = (settings.socials || []).find((x) => x.type === "google" && x.url);
      const v = esc(t(tab.address.value));
      rows.push(row("pin", t(tab.address.label), map ? `<a href="${esc(map.url)}" target="_blank" rel="noopener">${v}</a>` : v));
    }
    const w = settings.wifi || {};
    if (w.show && w.name) rows.push(row("wifi", u("wifi"),
      `${esc(w.name)}`,
      w.password ? `<button type="button" class="wifi-pass" data-copy="${esc(w.password)}"><span>${esc(u("password"))}: <b>${esc(w.password)}</b></span>${icon("copy")}</button>
        <div class="info-hint" data-hint="${esc(t(tab.wifiHint))}" data-done="${esc(t(tab.copied))}">${esc(t(tab.wifiHint))}</div>` : ""));
    return `<section class="about">
      <div class="welcome">
        <h2>${esc(t(tab.welcome && tab.welcome.title)).replace(esc(settings.name), `<span class="nowrap">${esc(settings.name)}</span>`)}</h2>
        <p>${esc(t(tab.welcome && tab.welcome.text))}</p>
      </div>
      ${rows.length ? `<div class="info-card">${rows.join("")}</div>` : ""}
      ${tab.booking && tab.booking.url && t(tab.booking.label) ? `<a class="book-btn" href="${esc(tab.booking.url)}" target="_blank" rel="noopener">${esc(t(tab.booking.label))}</a>` : ""}
      ${t(tab.age && tab.age.title) ? `<article class="promo"><div class="promo-icon">${icon(tab.age.icon || "idcard")}</div><div><div class="promo-title">${esc(t(tab.age.title))}</div><div class="promo-text">${esc(t(tab.age.text))}</div></div></article>` : ""}
      ${features ? `<div class="features">${features}</div>` : ""}
    </section>`;
  }

  function renderTab() {
    const tab = tabs[currentTab];
    if (tab.layout === "about") {
      $("content").innerHTML = aboutHtml(tab);
      $("chipsWrap").hidden = true;
      $("hero").classList.add("single");
      $("chips").innerHTML = "";
      return;
    }
    // «Коктейль вне меню» хранится отдельным блоком (в админке у него свои поля) — ставим его после нужного раздела
    let all = [...(tab.sections || [])];
    if (tab.offMenu) {
      const at = all.findIndex((x) => x.id === tab.offMenu.after);
      all.splice(at >= 0 ? at + 1 : all.length, 0, { ...tab.offMenu, layout: "builder" });
    }
    const sections = all
      .map((s) => ({ ...s, items: (s.items || []).filter((i) => !i.hidden) }))
      .filter((s) => s.items.length);

    // украшения темы мероприятия (привидения и т.п.) — по краям, за карточками
    const deco = tab.layout === "event" && evTheme(tab) && evTheme(tab).content ? evTheme(tab).content() : "";
    const titleDeco = tab.layout === "event" && evTheme(tab) && evTheme(tab).titleDeco;
    $("content").innerHTML = deco + sections.map((s, si) => {
      let body;
      if (s.layout === "builder") body = s.items.map((i) => (i.steps || []).length ? builderHtml(i) : `<div class="items">${itemHtml(i, s)}</div>`).join("");
      else if (s.layout === "promo") body = `<div class="items">${s.items.map(promoHtml).join("")}</div>`;
      // «Подзаголовок перед позицией» (например «Spritz» внутри «Авторских коктейлей») — без отдельной кнопки в ленте
      else body = `<div class="items">${s.items.map((i) => (t(i.group) ? `<h3 class="item-group">${esc(t(i.group))}</h3>` : "") + itemHtml(i, s)).join("")}</div>`;
      const note = t(s.note);
      return `<section class="section" id="s-${s.id}" data-section="${s.id}">
        <h2 class="section-title">${esc(t(s.title))}${titleDeco ? titleDeco(si) : ""}</h2>
        ${note ? `<p class="section-note">${esc(note)}</p>` : ""}
        ${body}
      </section>`;
    }).join("");

    const chips = $("chips");
    $("chipsWrap").hidden = sections.length < 2;
    $("hero").classList.toggle("single", sections.length < 2);
    chips.innerHTML = sections.map((s, i) =>
      `<button type="button" class="chip${i === 0 ? " active" : ""}${s.isNew ? " is-new" : ""}" data-target="${s.id}">${chipTitle(s)}</button>`).join("");

    setupSpy();
    setupReveal();
  }

  // Плавное появление: всё, что на первом экране, видно сразу,
  // а карточки ниже проявляются, когда до них долистали.
  let revealObs = null;
  function revealNow(el) { el.classList.add("shown"); el.classList.remove("pre"); }
  function setupReveal() {
    if (revealObs) revealObs.disconnect();
    const els = $("content").querySelectorAll(".item, .promo, .builder, .section-title, .section-note");
    if (!("IntersectionObserver" in window)) return;
    revealObs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { revealNow(e.target); revealObs.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("pre"); revealObs.observe(el); }
    });
  }
  // страховка: если гость прыгнул к разделу, всё, что уже на экране, точно показываем
  function revealVisible() {
    document.querySelectorAll(".pre").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) revealNow(el);
    });
  }

  function fadeIn() {
    ["content", "hero"].forEach((id) => {
      const c = $(id);
      c.classList.remove("fade");
      void c.offsetWidth;
      c.classList.add("fade");
    });
  }

  function renderFooter() {
    const socials = (settings.socials || []).map((s) =>
      `<a href="${esc(s.url || "#")}" class="${s.url ? "" : "empty"}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${icon(s.type)}</a>`).join("");
    $("footer").innerHTML = `
      <p class="rule">${esc(u("ownDrinks"))}</p>
      <p>${esc(u("orderHint"))}</p>
      <p>${esc(u("followUs"))}</p>
      <div class="socials">${socials}</div>`;
  }

  function renderAll() {
    document.documentElement.lang = lang;
    document.body.classList.toggle("no-photos", !photosOn());
    document.title = u("pageTitle");
    // «&» в названии стоит ближе к соседним словам (пробелы вокруг него вдвое уже)
    $("brand").innerHTML = esc(settings.name).replace(/ &amp; /g, '<span class="amp">&amp;</span>');
    $("viewerClose").setAttribute("aria-label", u("close"));
    $("evBackLabel").textContent = u("eventBack");
    $("evTrashLabel").textContent = u("eventHide");
    $("evFace").textContent = $("evMiniFace").textContent = tabs.event ? tabs.event.emoji || "★" : "";
    $("evMini").setAttribute("aria-label", $("evBubble").getAttribute("aria-label") || "");
    $("evBubble").setAttribute("aria-label", u("eventOpen") + (tabs.event ? ": " + t(tabs.event.title) : ""));
    renderLangs();
    renderTabbar();
    renderHero();
    renderTab();
    renderFooter();
  }

  // ---------------- поведение ----------------
  // Подсветка текущего раздела в ленте чипсов.
  // pinned — раздел, выбранный нажатием: держим его, пока гость сам не начнёт листать
  // (иначе короткие разделы в конце страницы, вроде «Вина» или «VIP», не подсвечивались бы).
  let pinned = null, spyTick = false;

  function setActiveChip(id) {
    const chips = $("chips");
    chips.querySelectorAll(".chip").forEach((c) => {
      const on = c.dataset.target === id;
      if (on && !c.classList.contains("active")) chips.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" });
      c.classList.toggle("active", on);
    });
  }

  function updateSpy() {
    spyTick = false;
    revealVisible();
    const secs = [...document.querySelectorAll(".section")];
    if (!secs.length) return;
    if (pinned) return setActiveChip(pinned);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const line = $("chips").offsetHeight + 24;
    let id = secs[0].dataset.section;
    for (const s of secs) if (s.getBoundingClientRect().top <= line) id = s.dataset.section;
    if (atBottom) {
      // внизу страницы — последний раздел, который виден целиком
      const visible = secs.filter((s) => s.getBoundingClientRect().top < window.innerHeight - 80);
      if (visible.length) id = visible[visible.length - 1].dataset.section;
    }
    setActiveChip(id);
  }

  function setupSpy() {
    pinned = null;
    updateSpy();
  }

  // подложка под лентой разделов появляется плавно, по мере прокрутки.
  // Считать заново и при смене вкладки: если страница уже вверху, события прокрутки не будет,
  // и осталась бы подложка от прошлой вкладки (на «О нас» заголовка нет — там она тёмная сразу)
  function updateChipsBg() {
    const hero = $("hero");
    const start = hero.offsetTop + hero.offsetHeight - 50;
    $("chipsBg").style.opacity = Math.min(1, Math.max(0, (window.scrollY - start) / 50)).toFixed(3);
  }

  function setTab(id, scroll) {
    if (!tabs[id]) id = settings.tabs[0];
    if (id === currentTab) return;
    const from = currentTab;
    currentTab = id;
    applyEventMode();
    renderTabbar();
    renderHero();
    renderTab();
    fadeIn();
    // вернулись со страницы ивента — на то же место меню, где были
    if (from === "event" && evReturn && evReturn.tab === id) window.scrollTo({ top: evReturn.y });
    else if (scroll) window.scrollTo({ top: 0 });
    updateChipsBg();
  }

  // ---------------- ивент (Хеллоуин и т.п.) ----------------
  // Отдельная страница #event + плавающая кнопка-«пузырь». Включается в админке: галочка и даты «с/по».
  const EV_POS = "ev-pos", EV_SEEN = "ev-seen";
  let evReturn = null;     // откуда пришли на страницу ивента: { tab, y }
  let evHidden = false;
  let evVisited = false;   // гость уже открывал страницу мероприятия (до перезагрузки) — меню в его оформлении    // гость унёс пузырь в «×» — прячем до обновления страницы (не запоминаем)
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* приватный режим */ } };
  // «ключ» ивента: сменили название или даты — для гостей это новый ивент (снова видна точка «новое»)
  const evKey = () => tabs.event ? `${tabs.event.file}|${tabs.event.dateFrom || ""}|${(tabs.event.title || {}).ru || ""}` : "";

  // тема оформления мероприятия из assets/event-themes.js (поле «Оформление» в админке)
  const evTheme = (ev) => (ev && ev.theme && window.EVENT_THEMES && window.EVENT_THEMES[ev.theme]) || null;

  function eventActive(ev) {
    if (!ev || !ev.enabled || !t(ev.title)) return false;
    const d = today();
    return (!ev.dateFrom || d >= ev.dateFrom) && (!ev.dateTo || d <= ev.dateTo);
  }

  // на странице ивента: свой цвет, вместо вкладок — «Вернуться в меню», пузырь спрятан
  function applyEventMode() {
    const on = currentTab === "event";
    document.body.classList.toggle("is-event", on);
    // оформление (тема) мероприятия: класс theme-<имя> и её CSS-переменные.
    // «Вау-эффект»: сайт открывается в обычном виде; после страницы мероприятия и всё меню остаётся в его оформлении
    // (галочка в админке, по умолчанию да) — до перезагрузки страницы. Сцена и крупные украшения — только на странице мероприятия.
    if (on) evVisited = true;
    const ev = tabs.event, th = evTheme(ev);
    const themed = !!th && (on || (evVisited && ev.themeSite !== false));
    [...document.body.classList].filter((c) => c.startsWith("theme-")).forEach((c) => document.body.classList.remove(c));
    if (themed) {
      document.body.classList.add("theme-" + ev.theme);
      Object.entries(th.vars || {}).forEach(([k, v]) => document.body.style.setProperty(k, v));
    }
    // основное меню в оформлении мероприятия — закреплённые фоновые украшения (видны при любой прокрутке)
    const layer = $("evBgDeco"), wantLayer = themed && !on && th.fixed;
    if (wantLayer && !layer.childElementCount) layer.innerHTML = th.fixed();
    if (!wantLayer) layer.innerHTML = "";
    layer.hidden = !wantLayer;
    $("evBack").hidden = !on;
    if (on) lsSet(EV_SEEN, evKey());
    updateBubble();
  }

  function updateBubble() {
    const b = $("evBubble");
    const show = !!tabs.event && currentTab !== "event" && !evHidden;
    if (show && b.hidden) {
      b.hidden = false;
      placeBubble();
      b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    }
    if (!show) b.hidden = true;
    b.classList.toggle("seen", lsGet(EV_SEEN) === evKey());
    // гость спрятал пузырь — маленькая кнопка в шапке справа от названия (до обновления страницы)
    const mini = !!tabs.event && currentTab !== "event" && evHidden;
    const m = $("evMini");
    if (mini && m.hidden) { m.hidden = false; m.classList.remove("pop"); void m.offsetWidth; m.classList.add("pop"); }
    if (!mini) m.hidden = true;
    document.body.classList.toggle("ev-mini-on", mini);
  }

  // положение пузыря: где гость его отпустил (x — от левого края, b — от низа экрана); запоминается
  function bubblePos() {
    let p = null;
    try { p = JSON.parse(lsGet(EV_POS)); } catch (e) { /* ничего */ }
    return p && typeof p.x === "number" && typeof p.b === "number" ? p : null;
  }
  // ставит пузырь, не давая уйти за края экрана и на нижние вкладки; без сохранённого места — справа над вкладками
  function placeBubble(p = bubblePos()) {
    const b = $("evBubble"), w = b.offsetWidth || 62;
    const tb = $("tabbar").getBoundingClientRect();
    const minB = (tb.height ? window.innerHeight - tb.top : 90) + 10;
    const maxB = window.innerHeight - w - 12;
    const x = Math.max(8, Math.min(window.innerWidth - w - 8, p ? p.x : window.innerWidth - w - 14));
    const bottom = Math.max(minB, Math.min(maxB, p ? p.b : minB + 30));
    b.style.left = x + "px";
    b.style.right = "auto";
    b.style.top = "auto";
    b.style.bottom = bottom + "px";
    return { x, b: bottom };
  }

  function bindBubble() {
    const b = $("evBubble"), trash = $("evTrash");
    try { localStorage.removeItem("ev-hidden"); } catch (e) { /* прежняя версия прятала пузырь до завтра */ }
    let drag = null;
    // анимация появления держит размер пузыря — снимаем её, когда доиграла, иначе не сработает «увеличение при перетаскивании»
    b.addEventListener("animationend", (e) => { if (e.animationName === "ev-pop") b.classList.remove("pop"); });
    const overTrash = (x, y) => {
      const r = trash.firstElementChild.getBoundingClientRect();
      return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < 64;
    };
    b.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
    });
    b.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.hypot(dx, dy) < 8) return;                 // это ещё нажатие, а не перетаскивание
        drag.on = true;
        try { b.setPointerCapture(e.pointerId); } catch (err) { /* ничего */ }
        // пока тащат — привязка к верху экрана: если Safari меняет высоту видимой части,
        // пузырь не уезжает от пальца (привязка к низу двигала бы его вместе с панелью)
        // сначала снять анимацию появления (она меняет размер) и включить «без анимаций», потом замерять
        b.classList.remove("pop");
        b.classList.add("dragging");
        b.style.transform = "";
        b.style.top = b.getBoundingClientRect().top + "px";
        b.style.bottom = "auto";
        trash.hidden = false; void trash.offsetWidth; trash.classList.add("show");
      }
      b.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      const near = overTrash(e.clientX, e.clientY);
      if (near !== trash.classList.contains("near")) trash.classList.toggle("near", near);
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      // палец отпустили, не перетаскивая, — это нажатие: открываем сразу, не дожидаясь «click»
      // (iPhone после перетаскивания иногда не присылает click, и прежний флажок «съедал» следующее нажатие)
      if (!d.on) { if (e.type === "pointerup") openEvent(); return; }
      // на время «приземления» не анимируем сдвиг, иначе пузырь дёргается от старого места к новому
      b.style.transition = "scale .25s, opacity .25s, box-shadow .2s";
      b.classList.remove("dragging");
      trash.classList.remove("show", "near");
      setTimeout(() => { if (!trash.classList.contains("show")) trash.hidden = true; }, 250);
      if (e.type === "pointerup" && overTrash(e.clientX, e.clientY)) {
        // спрятать до обновления страницы
        evHidden = true;
        b.classList.add("gone");
        setTimeout(() => { b.hidden = true; b.classList.remove("gone"); b.style.transform = ""; b.style.transition = ""; updateBubble(); }, 260);
        return;
      }
      // остаётся ровно там, где отпустили. По центру пузыря: пока его тащат, он чуть увеличен
      const r = b.getBoundingClientRect(), w = b.offsetWidth;
      const want = { x: r.left + r.width / 2 - w / 2, b: window.innerHeight - (r.top + r.height / 2 + w / 2) };
      b.style.transform = "";
      const p = placeBubble(want);
      lsSet(EV_POS, JSON.stringify(p));
      const dx = want.x - p.x, dy = p.b - want.b;
      if (Math.abs(dx) > .5 || Math.abs(dy) > .5) {
        // задел край экрана или вкладки — мягко отъезжает внутрь из того места, где отпустили
        b.style.transform = `translate(${dx}px, ${dy}px)`;
        void b.offsetWidth;
        b.style.transition = "";
        b.style.transform = "";
      } else {
        void b.offsetWidth;
        b.style.transition = "";
      }
    };
    b.addEventListener("pointerup", end);
    b.addEventListener("pointercancel", end);
    const openEvent = () => { evReturn = { tab: currentTab, y: window.scrollY }; location.hash = "event"; };
    // нажатие пальцем/мышью обрабатывает pointerup выше; click здесь — только с клавиатуры (Enter/пробел)
    b.addEventListener("click", (e) => { if (e.detail === 0) openEvent(); });
    $("evMini").addEventListener("click", openEvent);
    $("evMini").addEventListener("animationend", (e) => { if (e.animationName === "ev-pop") e.currentTarget.classList.remove("pop"); });
    // «Вернуться в меню»: если пришли из меню — шаг назад (на то же место), если по прямой ссылке — на первую вкладку
    $("evBack").addEventListener("click", (e) => {
      e.preventDefault();
      if (evReturn) history.back();
      else location.hash = settings.tabs[0];
    });
    window.addEventListener("resize", () => { if (!b.hidden) placeBubble(); });
  }

  function bind() {
    $("langs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-lang]");
      if (!b || b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem(LS_KEY, lang); } catch (err) { /* ничего */ }
      const y = window.scrollY;
      renderAll();
      window.scrollTo({ top: y });
      updateChipsBg();
    });

    // на компьютере: ленту можно тянуть мышкой и крутить колёсиком (на телефоне — обычный свайп)
    const strip = $("chips");
    let drag = null, dragged = false;
    strip.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      drag = { x: e.clientX, left: strip.scrollLeft };
      dragged = false;
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) dragged = true;
      strip.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", () => { drag = null; });
    strip.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      strip.scrollLeft += e.deltaY;
      e.preventDefault();
    }, { passive: false });

    $("chips").addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      if (dragged) { dragged = false; return; } // это было перетаскивание, а не нажатие
      const sec = document.getElementById("s-" + c.dataset.target);
      pinned = c.dataset.target;
      setActiveChip(pinned);
      if (sec) window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - $("chips").offsetHeight + 1, behavior: "smooth" });
    });
    // гость сам листает — снова следим за прокруткой
    const unpin = () => { if (pinned) { pinned = null; updateSpy(); } };
    ["touchstart", "wheel", "keydown"].forEach((ev) => window.addEventListener(ev, unpin, { passive: true }));

    // логотип/название в шапке — открыть сайт заново, как по ссылке из QR: с заставкой, первой вкладкой и с самого верха
    document.querySelector(".brand").addEventListener("click", (e) => {
      if (e.target.closest(".ev-mini")) return; // мини-кнопка ивента в шапке — своя
      window.scrollTo(0, 0);
      location.href = location.pathname;
    });
    window.addEventListener("hashchange", () => setTab(location.hash.slice(1), true));
    window.addEventListener("resize", fitHero);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero); // шрифт догрузился — пересчитать

    const chips = $("chips");
    window.addEventListener("scroll", () => {
      updateChipsBg();
      if (!spyTick) { spyTick = true; requestAnimationFrame(updateSpy); }
    }, { passive: true });

    // «О нас»: нажатие на пароль Wi-Fi копирует его
    $("content").addEventListener("click", async (e) => {
      const b = e.target.closest(".wifi-pass");
      if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.copy); }
      catch (err) {
        const ta = document.createElement("textarea"); ta.value = b.dataset.copy; document.body.appendChild(ta);
        ta.select(); try { document.execCommand("copy"); } catch (x) { /* ничего */ } ta.remove();
      }
      const hint = b.parentNode.querySelector(".info-hint");
      if (hint) { hint.textContent = hint.dataset.done; hint.classList.add("ok"); setTimeout(() => { hint.textContent = hint.dataset.hint; hint.classList.remove("ok"); }, 2000); }
    });

    // «О нас»: список настольных игр — выезжает снизу
    const sheet = $("sheet");
    const closeSheet = () => { sheet.classList.remove("open"); document.documentElement.classList.remove("locked"); setTimeout(() => { if (!sheet.classList.contains("open")) sheet.hidden = true; }, 300); };
    $("content").addEventListener("click", (e) => {
      const b = e.target.closest(".feature.has-list");
      if (!b) return;
      const tab = tabs[currentTab], f = tab.features[+b.dataset.list];
      $("sheetTitle").textContent = t(f.title);
      $("sheetCount").textContent = t(tab.playersLabel);
      $("sheetList").innerHTML = f.list.filter((g) => t(g.name)).map((g) =>
        `<li><span>${esc(t(g.name))}</span>${g.players ? `<i></i><b>${esc(g.players)}</b>` : ""}</li>`).join("");
      $("sheetBody").scrollTop = 0;
      fitSheet();
      sheet.hidden = false;
      document.documentElement.classList.add("locked");
      void sheet.offsetHeight; // чтобы сработала анимация выезда
      sheet.classList.add("open");
    });
    // высота — по видимой части экрана (на iPhone панели Safari могут быть развёрнуты)
    const fitSheet = () => { sheet.firstElementChild.style.maxHeight = Math.round((window.visualViewport ? visualViewport.height : innerHeight) * 0.8) + "px"; };
    (window.visualViewport || window).addEventListener("resize", () => { if (!sheet.hidden) fitSheet(); });
    // страница под шторкой не прокручивается (иначе Safari прячет/показывает свои панели и всё съезжает)
    sheet.addEventListener("touchmove", (e) => { if (!e.target.closest(".sheet-body")) e.preventDefault(); }, { passive: false });
    // шторку можно потянуть вниз: за шапку или за список, когда он прокручен до самого верха
    const box = sheet.firstElementChild, body = $("sheetBody");
    let pull = null;
    box.addEventListener("touchstart", (e) => {
      if (e.target.closest(".sheet-close")) return;
      pull = { y: e.touches[0].clientY, t: Date.now(), dy: 0, inList: !!e.target.closest(".sheet-body"), on: false };
    }, { passive: true });
    box.addEventListener("touchmove", (e) => {
      if (!pull) return;
      const dy = e.touches[0].clientY - pull.y;
      if (!pull.on) {
        // в списке тянем шторку, только если список уже наверху и палец идёт вниз; иначе — обычная прокрутка
        if (pull.inList && (body.scrollTop > 0 || dy <= 0)) { pull = null; return; }
        pull.on = true; box.style.transition = "none";
      }
      e.preventDefault();
      pull.dy = Math.max(0, dy);
      box.style.transform = `translateY(${pull.dy}px)`;
      sheet.style.background = `rgba(10,10,10,${(.6 * (1 - Math.min(1, pull.dy / box.offsetHeight))).toFixed(3)})`;
    }, { passive: false });
    const endDrag = () => {
      if (!pull) return;
      const d = pull; pull = null;
      if (!d.on) return;
      box.style.transition = ""; sheet.style.background = "";
      const fast = d.dy / Math.max(1, Date.now() - d.t) > 0.6;           // быстрый взмах вниз
      if (d.dy > Math.min(120, box.offsetHeight * 0.25) || (fast && d.dy > 30)) closeSheet();
      box.style.transform = "";                                           // доедет вниз (закрытие) или вернётся на место
    };
    box.addEventListener("touchend", endDrag);
    box.addEventListener("touchcancel", endDrag);
    sheet.addEventListener("click", (e) => { if (e.target === sheet || e.target.closest(".sheet-close")) closeSheet(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) closeSheet(); });

    // «Описание» у позиции: карточка плавно вытягивается вниз и показывает описание
    $("content").addEventListener("click", (e) => {
      const b = e.target.closest(".desc-toggle");
      if (!b) return;
      const open = b.closest(".item").classList.toggle("open");
      b.setAttribute("aria-expanded", open);
    });

    // просмотр фото
    $("content").addEventListener("click", (e) => {
      const p = e.target.closest("button.photo");
      if (!p) return;
      $("viewerImg").src = p.dataset.photo;
      $("viewerCaption").textContent = p.dataset.caption;
      $("viewer").hidden = false;
    });
    const closeViewer = () => { $("viewer").hidden = true; $("viewerImg").src = ""; };
    $("viewer").addEventListener("click", closeViewer);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeViewer(); });
  }

  // ---------------- загрузка ----------------
  async function load(name) {
    const r = await fetch(`data/${name}.json`, { cache: "no-cache" });
    if (!r.ok) throw new Error(name);
    return r.json();
  }

  async function init() {
    // site.json — техническое (вкладки, языки, валюта), settings.json — то, что правят в админке
    const [site, edit] = await Promise.all([load("site"), load("settings")]);
    settings = { ...site, ...edit };
    const [uiData, ...tabData] = await Promise.all([load("ui"), ...settings.tabs.map(load)]);
    ui = uiData;
    tabData.forEach((tb) => { tabs[tb.id] = tb; });
    lang = pickLang();
    // мероприятие — не вкладка внизу, а отдельная страница #event.
    // data/events.json — список включённых (собирается при публикации), сами ивенты — data/events/<имя>.json.
    // Подходят по датам несколько — показываем тот, что начался позже.
    try {
      const d = today();
      const list = ((await load("events")).events || [])
        .filter((x) => (!x.dateFrom || d >= x.dateFrom) && (!x.dateTo || d <= x.dateTo))
        .sort((a, b) => (b.dateFrom || "").localeCompare(a.dateFrom || ""));
      for (const x of list) {
        const ev = await load("events/" + x.file).catch(() => null);
        if (!eventActive(ev)) continue;
        tabs.event = { ...ev, id: "event", layout: "event", file: x.file };
        if (ev.color) document.documentElement.style.setProperty("--ev", ev.color);
        break;
      }
    } catch (e) { /* мероприятий нет */ }
    const fromHash = location.hash.slice(1);
    currentTab = tabs[fromHash] ? fromHash : settings.tabs[0];
    // настоящее преломление стекла — только там, где браузер это умеет (Chrome, не iPhone)
    const ua = navigator.userAgent;
    if (/Chrome\//.test(ua) && !/iPhone|iPad|iPod/.test(ua) && window.CSS && CSS.supports("backdrop-filter", "url(#liquid)")) {
      document.documentElement.classList.add("refract");
    }
    renderAll();
    bind();
    bindBubble();
    applyEventMode();
    $("loading").classList.add("done");
  }

  init().catch((e) => {
    console.error(e);
    $("loading").textContent = "Menu is temporarily unavailable";
  });
})();
