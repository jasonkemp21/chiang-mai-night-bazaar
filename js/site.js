/* Chiang Mai Night Bazaar concept. No build step, no framework.
   Edit the three blocks below (BIZ, HOURS, MENU) to change links, hours and dishes. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. BUSINESS DETAILS AND LINKS  (edit here)
     ------------------------------------------------------------------ */
  var BIZ = {
    name: 'Chiang Mai Night Bazaar',
    phoneDisplay: '(312) 754-0119',
    phoneHref: 'tel:+13127540119',
    timeZone: 'America/Chicago',
    largePartyFrom: 12, // parties this size or larger go to the group request form
    links: {
      // Resy takes ?date=YYYY-MM-DD&seats=N on this URL.
      resy: 'https://resy.com/cities/chicago-il/venues/chiang-mai-night-bazaar',
      order: 'https://order.toasttab.com/online/chiang-mai-night-bazaar-215-west-north-avenue',
      gift: 'https://order.toasttab.com/egiftcards/chiang-mai-night-bazaar-215-west-north-avenue',
      directions: 'https://www.google.com/maps/search/?api=1&query=Chiang%20Mai%20Night%20Bazaar%2C%20215%20W%20North%20Ave%2C%20Chicago%2C%20IL%2060610'
    }
  };

  /* ------------------------------------------------------------------
     2. HOURS  (edit here)  0 = Sunday. Each range is [open, close] in 24h "HH:MM".
     ------------------------------------------------------------------ */
  var HOURS = {
    0: [['11:30', '21:00']],
    1: [['11:30', '15:00'], ['16:30', '22:00']],
    2: [['11:30', '15:00'], ['16:30', '22:00']],
    3: [['11:30', '15:00'], ['16:30', '22:00']],
    4: [['11:30', '15:00'], ['16:30', '22:00']],
    5: [['11:30', '22:30']],
    6: [['11:30', '22:30']]
  };

  /* ------------------------------------------------------------------
     3. HEAT GUIDE AND MENU  (edit here)
     price: a number, or null to hide it. Only confirmed prices are filled in.
     ------------------------------------------------------------------ */
  var HEAT = [
    { name: 'Mild', level: 1, text: 'Turmeric, ginger and garlic with very little chili. For flavor over fire.' },
    { name: 'Medium', level: 2, text: 'A warmth that builds slowly, balanced with lime leaves and galangal.' },
    { name: 'Lanna Hot', level: 3, text: "Direct, high-intensity spice from Thai bird's eye chilies and dried spice pastes." }
  ];

  var MENU = [
    {
      id: 'signatures', title: 'Chiang Mai Signatures', chip: 'Signatures',
      blurb: 'The Northern Thai dishes the restaurant is built around: khao soi, chili dips, sai oua and hung lay.',
      items: [
        { name: 'Khao Soi Kai', price: null, desc: 'Northern Thai coconut curry noodle soup with tender chicken, egg noodles, crispy noodles and aromatic spices. Served with pickled mustard greens, shallots, lime and chili oil.' },
        { name: 'Khao Soi Nuer Toon', price: null, desc: 'Northern Thai coconut curry noodle soup with tender, slow-braised beef, egg noodles and aromatic spices. Topped with crispy noodles. Served with pickled mustard greens, shallots, lime and chili oil.' },
        { name: 'Hung Lay', price: null, desc: 'Northern Thai-style slow-braised pork curry with ginger, garlic, tamarind and aromatic spices.' },
        { name: 'Kanomjeen Nam Ngiao', price: null, desc: 'Traditional Northern Thai rice noodles in a savory, spicy tomato broth with ground pork, pork ribs and aromatic herbs.' },
        { name: 'Larb Muang (Northern Larb)', price: 18, desc: 'Northern Thai-style ground pork salad tossed with aromatic Thai herbs and spices. Served medium spicy.' },
        { name: 'Nam Prik Ong', price: 16, desc: 'A traditional Northern Thai dip made with ground pork, tomatoes, dried chilies, garlic and aromatic spices. Served with fresh vegetables and crispy pork rinds.' },
        { name: 'Nam Prik Noom', price: 16, desc: 'Smashed grilled long green peppers with crispy pork skin.' },
        { name: 'Lanna Combo', price: 28, desc: 'A Northern Thai sharing platter with sai oua sausage, crispy pork belly, crispy pork rinds, soft boiled eggs and fresh vegetables. Choose nam prik noom (green chili dip) or nam prik ong (pork and tomato chili dip).' },
        { name: 'Sai Oua', price: 18, desc: 'House-made Northern Thai herb sausage. Grilled pork with lemongrass, kaffir lime leaves and galangal.' }
      ]
    },
    {
      id: 'table', title: 'For the Table', chip: 'For the Table',
      items: [
        { name: 'Goong Tod Kluer', price: null, desc: 'Crispy fried shrimp seasoned with garlic, butter, sea salt and savory Thai spices.' },
        { name: 'Pla Nueng Manow', price: null, desc: 'Steamed grouper with fresh lime, garlic, chilies and a savory lime sauce.' },
        { name: 'Pla Lui Suan', price: null, desc: 'Crispy whole snapper topped with fresh herbs, lemongrass, lime, chilies and a tangy, spicy dressing.' }
      ]
    },
    {
      id: 'noodles', title: 'Noodles from the Wok', chip: 'Noodles',
      items: [
        { name: 'Pad Thai Chiang Mai', price: null, desc: 'Chiang Mai-style stir-fried rice noodles with tofu, egg, bean sprouts, jumbo shrimp, crispy pork skin and the house pad thai sauce.' },
        { name: 'Original Pad Thai', price: null, desc: 'Stir-fried rice noodles with egg, bean sprouts and house-made pad thai sauce, with your choice of protein.' },
        { name: 'Pad See Eiw', price: null, desc: 'Wok-fried wide rice noodles with egg and Chinese broccoli in a savory sweet soy sauce, with your choice of protein.' },
        { name: 'Pad Kee Mao', price: null, desc: 'Spicy wok-fried wide rice noodles with egg, Thai basil, tomatoes and chilies, with your choice of protein.' }
      ]
    },
    {
      id: 'pot', title: 'From the Pot', chip: 'From the Pot',
      items: [
        { name: 'Tom Kha (Bowl)', price: null, desc: 'Creamy coconut soup with galangal, lemongrass, kaffir lime leaves, mushrooms and fresh lime, with your choice of protein.' },
        { name: 'Tom Kha (Hot Pot)', price: null, desc: 'The same coconut soup, served in a hot pot.' },
        { name: 'Tom Yum (Bowl)', price: null, desc: 'Hot and sour Thai soup with lemongrass, galangal, kaffir lime leaves, mushrooms, Thai chilies and fresh lime, with your choice of protein.' },
        { name: 'Tom Yum (Hot Pot)', price: null, desc: 'The same hot and sour soup, served in a hot pot.' },
        { name: 'Tom Yum Nam Khon (Bowl)', price: null, desc: 'Creamy hot and sour Thai soup with lemongrass, galangal, kaffir lime leaves, mushrooms, Thai chilies and fresh lime, with your choice of protein.' },
        { name: 'Tom Yum Nam Khon (Hot Pot)', price: null, desc: 'The creamy hot and sour soup, served in a hot pot.' },
        { name: 'Kiew Whan (Green Curry)', price: null, desc: 'Thai-style green curry with your choice of protein, Thai eggplant and basil.' },
        { name: 'Kiew Whan Neur Toon', price: null, desc: 'Thai-style green curry with slow-braised beef, Thai eggplant, basil and Thai chilies. Served with rice vermicelli or jasmine rice.' }
      ]
    },
    {
      id: 'rice', title: 'Rice Plates and Fried Rice', chip: 'Rice',
      items: [
        { name: 'Ka Prow Rad Khao', price: null, desc: 'Thai basil stir-fried with garlic and chilies in a savory sauce, served over jasmine rice, with your choice of protein.' },
        { name: 'Ka Prow Sam Chan Tod', price: 18, desc: 'Crispy pork belly stir-fried with basil, garlic and chilies in a savory sauce, served over jasmine rice.' },
        { name: 'Ka Prow Nuer Toon', price: 21, desc: 'Slow-braised beef stir-fried with basil, garlic and chilies in a savory sauce, served over jasmine rice.' },
        { name: 'Sam Chan Kua Prik Kluea', price: 18, desc: 'Crispy pork belly stir-fried with garlic and chili.' },
        { name: 'Khana Mod Tod', price: null, desc: 'Crispy fried pork stir-fried with Chinese broccoli in a savory sauce, served over jasmine rice.' },
        { name: 'Thai Fried Rice', price: null, desc: 'Wok-fried jasmine rice with egg, onions and scallions, with your choice of protein.' },
        { name: 'Basil Fried Rice', price: null, desc: 'Thai-style fried rice with basil, onions, garlic and Thai chilies.' },
        { name: 'Crab Fried Rice', price: null, desc: 'Wok-fried jasmine rice with crab meat, egg, onions and scallions, served with fresh lime.' },
        { name: 'Tom Yum Fried Rice Talay', price: null, desc: 'Thai-style fried rice tossed in tom yum seasoning and fragrant herbs, with shrimp and squid.' }
      ]
    },
    {
      id: 'sides', title: 'Sides', chip: 'Sides', simple: true,
      items: [
        { name: 'Sticky Rice', price: null },
        { name: 'Jasmine Rice', price: null },
        { name: 'Rice Noodles', price: null },
        { name: 'Wide Rice Noodles', price: null },
        { name: 'Rice Vermicelli', price: null },
        { name: 'Assorted Vegetables', price: null },
        { name: 'Crispy Pork Rinds', price: null },
        { name: 'Fried Pork Loaf (Moo Yor Tod)', price: null, desc: 'Fried Thai pork loaf.' },
        { name: 'Jaew Sauce', price: null },
        { name: 'Spicy Sauce', price: null },
        { name: 'Spicy Seafood Sauce', price: null }
      ]
    },
    {
      id: 'sweets', title: 'Thai Sweets and Desserts', chip: 'Sweets',
      items: [
        { name: 'Bua Loy', price: null, desc: 'Taro glutinous rice balls in warm, sweet coconut milk.' },
        { name: 'Coconut Ice Cream', price: null, desc: 'House-made coconut ice cream with toppings and peanuts.' },
        { name: 'Pumpkin Custard', price: null }
      ]
    },
    {
      id: 'drinks', title: 'Drinks and Refreshments', chip: 'Drinks', simple: true,
      items: [
        { name: 'Thai Iced Tea', price: null },
        { name: 'Thai Lime Iced Tea', price: null },
        { name: 'Butterfly Pea Lime Juice', price: null },
        { name: 'Bael Fruit Juice (Ma Toom)', price: null, desc: 'Traditional Thai bael fruit juice with a naturally sweet, earthy flavor and a delicate caramel aroma.' },
        { name: 'Hot Jasmine Tea', price: null },
        { name: 'Hot Ginger Tea', price: null },
        { name: 'Hot Green Tea', price: null },
        { name: 'San Pellegrino', price: null },
        { name: 'Coke', price: null },
        { name: 'Diet Coke', price: null },
        { name: 'Sprite', price: null }
      ]
    }
  ];

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function mins(hhmm) { var p = hhmm.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function clock(hhmm) {
    var m = mins(hhmm), h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap;
  }
  function rangesText(day) {
    var r = HOURS[day] || [];
    if (!r.length) return 'Closed';
    return r.map(function (x) { return clock(x[0]) + ' to ' + clock(x[1]); }).join(', ');
  }

  // localStorage with a memory fallback, so the page still works when storage is blocked.
  var mem = {};
  var store = {
    get: function (key, fallback) {
      try { var v = window.localStorage.getItem(key); return v == null ? (key in mem ? mem[key] : fallback) : JSON.parse(v); }
      catch (e) { return key in mem ? mem[key] : fallback; }
    },
    set: function (key, value) {
      mem[key] = value;
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* memory only */ }
    }
  };
  var K = { table: 'cmnb.table', inbox: 'cmnb.inbox', seeded: 'cmnb.seeded' };

  var toastTimer;
  function toast(text) {
    var el = $('#toast');
    el.textContent = text; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------------
     Links from BIZ (one place to edit)
     ------------------------------------------------------------------ */
  $$('[data-link]').forEach(function (a) {
    var href = BIZ.links[a.getAttribute('data-link')];
    if (href) a.setAttribute('href', href);
  });

  /* ------------------------------------------------------------------
     Hours and open-now status (worked out from HOURS in Chicago time)
     ------------------------------------------------------------------ */
  function chicagoNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: BIZ.timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      return { day: DAYS.indexOf(o.weekday), minutes: (+o.hour % 24) * 60 + (+o.minute), iso: o.year + '-' + o.month + '-' + o.day };
    } catch (e) {
      var d = new Date();
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes(), iso: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
    }
  }

  function openState() {
    var now = chicagoNow(), today = HOURS[now.day] || [], i;
    for (i = 0; i < today.length; i++) {
      if (now.minutes >= mins(today[i][0]) && now.minutes < mins(today[i][1])) {
        return { open: true, text: 'Open now until ' + clock(today[i][1]) };
      }
    }
    for (i = 0; i < today.length; i++) {
      if (now.minutes < mins(today[i][0])) return { open: false, text: 'Closed now. Opens at ' + clock(today[i][0]) + ' today' };
    }
    for (var step = 1; step <= 7; step++) {
      var d = (now.day + step) % 7;
      if ((HOURS[d] || []).length) {
        return { open: false, text: 'Closed now. Opens ' + (step === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + clock(HOURS[d][0][0]) };
      }
    }
    return { open: false, text: 'See posted hours' };
  }

  function renderHours() {
    var now = chicagoNow();
    var order = [1, 2, 3, 4, 5, 6, 0];
    var rows = order.map(function (d) {
      return '<tr' + (d === now.day ? ' class="is-today"' : '') + '><th scope="row">' + DAYS[d] + '</th><td>' + esc(rangesText(d)) + '</td></tr>';
    }).join('');
    $$('[data-hours]').forEach(function (t) { t.innerHTML = '<tbody>' + rows + '</tbody>'; });
  }

  function renderStatus() {
    var s = openState();
    $$('[data-status]').forEach(function (el) {
      el.textContent = s.text;
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
    });
    $$('[data-status-inline]').forEach(function (el) { el.textContent = s.text + '.'; });
  }

  /* ------------------------------------------------------------------
     Heat guide
     ------------------------------------------------------------------ */
  function renderHeat() {
    var html = HEAT.map(function (h) {
      var chilis = '';
      for (var i = 1; i <= 3; i++) {
        chilis += '<svg viewBox="0 0 24 24" aria-hidden="true"' + (i > h.level ? ' class="is-off"' : '') + '><use href="#chili"/></svg>';
      }
      return '<li><div class="heat__chilis" role="img" aria-label="Heat level ' + h.level + ' of 3">' + chilis + '</div><h3>' + esc(h.name) + '</h3><p>' + esc(h.text) + '</p></li>';
    }).join('');
    $$('[data-heat]').forEach(function (el) { el.innerHTML = html; });
  }

  /* ------------------------------------------------------------------
     Menu, search and the table list
     ------------------------------------------------------------------ */
  var table = store.get(K.table, []);
  if (!Array.isArray(table)) table = [];

  function dishCount() { return MENU.reduce(function (n, s) { return n + s.items.length; }, 0); }
  function money(n) { return '$' + (Math.round(n * 100) % 100 === 0 ? n.toFixed(0) : n.toFixed(2)); }

  function renderMenu() {
    var chips = $('#menuChips'), sections = $('#menuSections');
    chips.innerHTML = MENU.map(function (s) {
      return '<button type="button" class="chip" data-jump="' + s.id + '" aria-label="Jump to ' + esc(s.title) + '">' + esc(s.chip || s.title) + '</button>';
    }).join('');
    sections.innerHTML = MENU.map(function (s) {
      var items = s.items.map(function (it) {
        var on = table.indexOf(it.name) !== -1;
        return '<li class="dish" data-name="' + esc(it.name) + '" data-text="' + esc((it.name + ' ' + (it.desc || '') + ' ' + s.title).toLowerCase()) + '">' +
          '<div class="dish__text"><p class="dish__name">' + esc(it.name) + (it.price != null ? '<span class="dish__price">' + money(it.price) + '</span>' : '') + '</p>' +
          (it.desc ? '<p class="dish__desc">' + esc(it.desc) + '</p>' : '') + '</div>' +
          '<button type="button" class="dish__add" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + esc(it.name) + (on ? ' from' : ' to') + ' your table list">' + (on ? '&#10003;' : '+') + '</button>' +
          '</li>';
      }).join('');
      return '<section class="menu-sec" id="sec-' + s.id + '" aria-labelledby="sec-' + s.id + '-h">' +
        '<div class="menu-sec__head"><h2 id="sec-' + s.id + '-h" tabindex="-1">' + esc(s.title) + '</h2><span class="menu-sec__count">' + plural(s.items.length, 'item', 'items') + '</span></div>' +
        (s.blurb ? '<p class="menu-sec__blurb">' + esc(s.blurb) + '</p>' : '') +
        '<ul class="dishes' + (s.simple ? ' dishes--simple' : '') + '">' + items + '</ul></section>';
    }).join('');
    $$('[data-menu-count]').forEach(function (el) { el.textContent = dishCount() + ' dishes and drinks'; });
  }

  function renderTable() {
    var n = table.length, label = plural(n, 'dish', 'dishes');
    $('#tableCount').textContent = label;
    $('#grpAttachCount').textContent = label;
    $('#tableBar').hidden = n === 0 || currentRoute !== 'menu';
    $('#tableList').innerHTML = table.map(function (name) {
      return '<li><span>' + esc(name) + '</span><button type="button" data-remove="' + esc(name) + '" aria-label="Remove ' + esc(name) + '">Remove</button></li>';
    }).join('');
    $('#tableEmpty').hidden = n !== 0;
    $$('.dish').forEach(function (li) {
      var on = table.indexOf(li.getAttribute('data-name')) !== -1, b = $('.dish__add', li), nm = li.getAttribute('data-name');
      b.setAttribute('aria-pressed', on);
      b.innerHTML = on ? '&#10003;' : '+';
      b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + nm + (on ? ' from' : ' to') + ' your table list');
    });
  }

  function toggleDish(name) {
    var i = table.indexOf(name);
    if (i === -1) { table.push(name); toast(name + ' added to your table list'); }
    else { table.splice(i, 1); toast(name + ' removed'); }
    store.set(K.table, table);
    renderTable();
  }

  $('#menuSections').addEventListener('click', function (e) {
    var b = e.target.closest('.dish__add');
    if (b) toggleDish(b.closest('.dish').getAttribute('data-name'));
  });
  $('#menuChips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-jump]');
    if (!b) return;
    var search = $('#menuSearch');
    if (search.value) { search.value = ''; filterMenu(); }
    var sec = document.getElementById('sec-' + b.getAttribute('data-jump'));
    if (!sec) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    var h = $('h2', sec); if (h) h.focus({ preventScroll: true });
  });

  function filterMenu() {
    var q = $('#menuSearch').value.trim().toLowerCase(), shown = 0;
    $$('.menu-sec').forEach(function (sec) {
      var any = false;
      $$('.dish', sec).forEach(function (li) {
        var hit = !q || li.getAttribute('data-text').indexOf(q) !== -1;
        li.hidden = !hit; if (hit) { any = true; shown++; }
      });
      sec.hidden = !any;
    });
    $('#menuEmpty').hidden = shown !== 0;
  }
  $('#menuSearch').addEventListener('input', filterMenu);

  /* ------------------------------------------------------------------
     Dialogs (table list, About this concept)
     ------------------------------------------------------------------ */
  function openDialog(d) {
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); }
    else d.setAttribute('open', '');
  }
  function closeDialog(d) {
    if (typeof d.close === 'function' && d.open) d.close(); else d.removeAttribute('open');
  }
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]') || e.target.closest('[data-close-on-nav]')) closeDialog(d);
    });
  });
  var tableDialog = $('#tableDialog'), conceptDialog = $('#conceptDialog');
  $('#openTable').addEventListener('click', function () { openDialog(tableDialog); });
  $('#openConcept').addEventListener('click', function () { openDialog(conceptDialog); });
  $$('[data-open-concept]').forEach(function (b) { b.addEventListener('click', function () { openDialog(conceptDialog); }); });

  $('#tableList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-remove]');
    if (b) toggleDish(b.getAttribute('data-remove'));
  });
  $('#clearTable').addEventListener('click', function () {
    table = []; store.set(K.table, table); renderTable();
    showMsg($('#tableMsg'), 'List cleared.');
  });
  $('#copyTable').addEventListener('click', function () {
    var msg = $('#tableMsg');
    if (!table.length) { showMsg(msg, 'Nothing to copy yet.'); return; }
    var text = 'My table at ' + BIZ.name + ':\n' + table.map(function (n) { return '- ' + n; }).join('\n');
    var done = function () { showMsg(msg, 'Copied. Paste it into a text to your group.'); };
    var fail = function () { showMsg(msg, 'Copy is blocked here. Press and hold the list above to select it.'); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail);
      else fail();
    } catch (err) { fail(); }
  });
  function showMsg(el, html) { el.innerHTML = html; el.hidden = false; }

  // Tabs in the concept dialog
  var tabs = $$('[role="tab"]', conceptDialog);
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    var body = $('.sheet__body', conceptDialog); if (body) body.scrollTop = 0;
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j == null) return;
      e.preventDefault();
      selectTab(tabs[(j + tabs.length) % tabs.length], true);
    });
  });

  /* ------------------------------------------------------------------
     Staff inbox (demo). Everything lives in this browser.
     ------------------------------------------------------------------ */
  function inbox() { var v = store.get(K.inbox, []); return Array.isArray(v) ? v : []; }
  function saveRequest(kind, fields) {
    var list = inbox();
    list.unshift({ id: 'r' + Date.now() + Math.floor(Math.random() * 1000), kind: kind, at: new Date().toISOString(), status: 'new', fields: fields });
    store.set(K.inbox, list);
    renderInbox();
  }
  function sampleRequests() {
    var now = Date.now();
    return [
      { id: 's' + now, kind: 'Catering', at: new Date(now - 3600000).toISOString(), status: 'new', sample: true,
        fields: { Name: 'Sample guest', Email: 'sample@example.com', Date: 'A Friday next month', Guests: '40', Location: 'An office in River North', Notes: 'Sample request. Shared platters, some vegetarian.' } },
      { id: 's' + (now + 1), kind: 'Group dinner', at: new Date(now - 26 * 3600000).toISOString(), status: 'done', sample: true,
        fields: { Name: 'Sample guest', Contact: '(312) 555-0100', Date: 'A Saturday next month', Time: '7:00 PM', Guests: '14', Notes: 'Sample request. Birthday dinner.' } }
    ];
  }
  var inboxFilter = 'all';
  function renderInbox() {
    var all = inbox();
    var list = all.filter(function (m) { return inboxFilter === 'all' || m.status === inboxFilter; });
    $('#adminEmpty').hidden = list.length !== 0;
    $('#adminList').innerHTML = list.map(function (m) {
      var when = new Date(m.at), whenText = isNaN(when) ? '' : MONTHS[when.getMonth()].slice(0, 3) + ' ' + when.getDate() + ', ' + when.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      var rows = Object.keys(m.fields || {}).filter(function (k) { return m.fields[k]; }).map(function (k) {
        return '<dt>' + esc(k) + '</dt><dd>' + esc(m.fields[k]) + '</dd>';
      }).join('');
      var done = m.status === 'done';
      return '<li class="msg' + (done ? ' is-done' : '') + '">' +
        '<div class="msg__top"><span class="msg__kind">' + esc(m.kind) + '</span>' +
        '<span class="tag ' + (done ? 'tag--done' : 'tag--new') + '">' + (done ? 'Handled' : 'New') + '</span>' +
        (m.sample ? '<span class="tag tag--sample">Sample</span>' : '') +
        '<span class="msg__when">' + esc(whenText) + '</span></div>' +
        '<dl>' + rows + '</dl>' +
        '<div class="msg__actions"><button type="button" class="btn btn--line btn--sm" data-act="toggle" data-id="' + esc(m.id) + '">' + (done ? 'Mark as new' : 'Mark handled') + '</button>' +
        '<button type="button" class="btn btn--line btn--sm" data-act="delete" data-id="' + esc(m.id) + '">Delete</button></div></li>';
    }).join('');
  }
  $('#adminList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var id = b.getAttribute('data-id'), list = inbox();
    if (b.getAttribute('data-act') === 'delete') list = list.filter(function (m) { return m.id !== id; });
    else list.forEach(function (m) { if (m.id === id) m.status = m.status === 'done' ? 'new' : 'done'; });
    store.set(K.inbox, list); renderInbox();
  });
  $('#adminFilter').addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    inboxFilter = b.getAttribute('data-filter');
    $$('[data-filter]').forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
    renderInbox();
  });
  $('#adminSamples').addEventListener('click', function () {
    store.set(K.inbox, sampleRequests().concat(inbox())); renderInbox(); toast('Two sample requests added');
  });
  $('#adminClear').addEventListener('click', function () {
    store.set(K.inbox, []); renderInbox(); toast('Inbox cleared');
  });
  if (!store.get(K.seeded, false)) {
    if (!inbox().length) store.set(K.inbox, sampleRequests());
    store.set(K.seeded, true);
  }

  /* ------------------------------------------------------------------
     Forms
     ------------------------------------------------------------------ */
  function setError(input, bad) {
    input.classList.toggle('is-bad', bad);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    var msg = $('[data-error-for="' + input.id + '"]');
    if (msg) msg.hidden = !bad;
    return bad;
  }
  function prettyDate(iso) {
    var p = (iso || '').split('-'); if (p.length !== 3) return iso || '';
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }
  function prettyTime(t) { return t ? clock(t) : ''; }
  function dayOfIso(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); }

  // Reserve
  var rsv = { form: $('#reserveForm'), party: $('#rsvParty'), date: $('#rsvDate'), resy: $('#rsvResy'), small: $('#rsvSmall'), group: $('#rsvGroup'), done: $('#rsvDone'), dayHours: $('#rsvDayHours') };
  var todayIso = chicagoNow().iso;
  rsv.date.min = todayIso; rsv.date.value = todayIso;
  $('#grpDate').min = todayIso;

  function partySize() {
    var n = parseInt(rsv.party.value, 10);
    if (isNaN(n) || n < 1) n = 1; if (n > 60) n = 60;
    return n;
  }
  function updateReserve() {
    var n = partySize(), iso = rsv.date.value || todayIso, big = n >= BIZ.largePartyFrom;
    rsv.small.hidden = big; rsv.group.hidden = !big;
    rsv.resy.href = BIZ.links.resy + '?date=' + encodeURIComponent(iso) + '&seats=' + n;
    rsv.resy.textContent = 'See open tables on Resy for ' + plural(n, 'guest', 'guests');
    rsv.dayHours.textContent = DAYS[dayOfIso(iso)] + ' hours: ' + rangesText(dayOfIso(iso)) + '.';
  }
  rsv.party.addEventListener('input', updateReserve);
  rsv.party.addEventListener('blur', function () { rsv.party.value = partySize(); updateReserve(); });
  rsv.date.addEventListener('change', updateReserve);
  $$('[data-step]', rsv.form).forEach(function (b) {
    b.addEventListener('click', function () {
      rsv.party.value = Math.max(1, Math.min(60, partySize() + (+b.getAttribute('data-step'))));
      updateReserve();
    });
  });
  rsv.form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (partySize() < BIZ.largePartyFrom) return;
    var name = $('#rsvName'), contact = $('#rsvContact');
    var bad = [setError(name, !name.value.trim()), setError(contact, contact.value.trim().length < 5)];
    if (bad.indexOf(true) !== -1) { (bad[0] ? name : contact).focus(); return; }
    saveRequest('Group dinner', {
      Name: name.value.trim(), Contact: contact.value.trim(), Date: prettyDate(rsv.date.value), Time: prettyTime($('#rsvTime').value),
      Guests: String(partySize()), Notes: $('#rsvNotes').value.trim()
    });
    showMsg(rsv.done, 'Saved to the demo inbox. On the live site this goes to the restaurant, who reply to confirm. <a href="#/admin">See it in the staff inbox</a>.');
    name.value = ''; contact.value = ''; $('#rsvNotes').value = ''; $('#rsvTime').value = '';
    rsv.done.focus && rsv.done.scrollIntoView({ block: 'nearest' });
  });

  // Groups and catering
  var grp = { form: $('#groupForm'), done: $('#grpDone') };
  function updateGroupKind() {
    var cater = $('#grpKindCater').checked;
    $('#grpLocWrap').hidden = !cater;
    $('#grpTimeWrap').hidden = false;
  }
  $$('input[name="kind"]', grp.form).forEach(function (r) { r.addEventListener('change', updateGroupKind); });
  grp.form.addEventListener('submit', function (e) {
    e.preventDefault();
    var cater = $('#grpKindCater').checked;
    var date = $('#grpDate'), guests = $('#grpGuests'), loc = $('#grpLocation'), name = $('#grpName'), email = $('#grpEmail');
    var checks = [
      [date, !date.value],
      [guests, !(parseInt(guests.value, 10) > 0)],
      [loc, cater && !loc.value.trim()],
      [name, !name.value.trim()],
      [email, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())]
    ];
    var first = null;
    checks.forEach(function (c) { if (setError(c[0], c[1]) && !first) first = c[0]; });
    if (first) { first.focus(); return; }
    var fields = {
      Name: name.value.trim(), Email: email.value.trim(), Phone: $('#grpPhone').value.trim(),
      Date: prettyDate(date.value), Time: prettyTime($('#grpTime').value), Guests: String(parseInt(guests.value, 10)),
      Location: cater ? loc.value.trim() : '', Notes: $('#grpNotes').value.trim()
    };
    if ($('#grpAttach').checked && table.length) fields['Table list'] = table.join(', ');
    saveRequest(cater ? 'Catering' : 'Group dinner', fields);
    grp.form.reset(); updateGroupKind();
    showMsg(grp.done, 'Saved to the demo inbox. On the live site this goes to the restaurant, who reply with options. <a href="#/admin">See it in the staff inbox</a>.');
    grp.done.scrollIntoView({ block: 'nearest' });
  });
  $$('input, textarea').forEach(function (el) {
    el.addEventListener('input', function () { if (el.classList.contains('is-bad')) setError(el, false); });
  });

  /* ------------------------------------------------------------------
     Router. Hash routes: #/ #/menu #/reserve #/groups #/story #/visit #/admin
     (a plain #menu works too)
     ------------------------------------------------------------------ */
  var ROUTES = ['home', 'menu', 'reserve', 'groups', 'story', 'visit', 'admin'];
  var currentRoute = 'home', firstLoad = true;
  function parseRoute() {
    var h = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
    if (!h || h === 'top' || h === 'main') return 'home';
    return ROUTES.indexOf(h) !== -1 ? h : 'missing';
  }
  function showRoute() {
    var raw = (window.location.hash || '');
    if (raw === '#main') { var m = $('#main'); m.tabIndex = -1; m.focus(); return; }
    var route = parseRoute();
    currentRoute = route;
    $$('.page').forEach(function (p) { p.hidden = p.getAttribute('data-page') !== route; });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeNav();
    $$('dialog').forEach(function (d) { if (d.open && d !== conceptDialog) closeDialog(d); });
    renderTable();
    if (route === 'admin') renderInbox();
    if (!firstLoad) {
      window.scrollTo(0, 0);
      var h = $('.page:not([hidden]) h1');
      if (h) { if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
    firstLoad = false;
  }
  window.addEventListener('hashchange', showRoute);

  // Mobile nav
  var navToggle = $('#navToggle'), siteNav = $('#siteNav');
  function closeNav() { siteNav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
  navToggle.addEventListener('click', function () {
    var open = !siteNav.classList.contains('is-open');
    siteNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  renderHours();
  renderStatus();
  renderHeat();
  renderMenu();
  updateReserve();
  updateGroupKind();
  showRoute();
  setInterval(function () { renderStatus(); renderHours(); }, 60000);
})();
