// ==========================================
// 1. PASEK STEROWANIA NA DOLE EKRANU + TRYB CIEMNY
// ==========================================
function pobierzLubUtworzDolnyPasek() {
  let pasek = document.getElementById('mobi-bottom-toolbar');
  if (!pasek) {
    pasek = document.createElement('div');
    pasek.id = 'mobi-bottom-toolbar';
    pasek.style.position = 'fixed';
    pasek.style.bottom = '12px';
    pasek.style.right = '12px';
    pasek.style.zIndex = '999999';
    pasek.style.display = 'flex';
    pasek.style.flexWrap = 'wrap';
    pasek.style.alignItems = 'center';
    pasek.style.justifyContent = 'flex-end';
    pasek.style.gap = '6px';
    pasek.style.pointerEvents = 'auto';
    document.body.appendChild(pasek);
  }
  return pasek;
}

function wstrzyknijStyleCiemnegoMotywu() {
  if (document.getElementById('mobidziennik-dark-css')) return;

  const style = document.createElement('style');
  style.id = 'mobidziennik-dark-css';
  style.textContent = `
    html.mobi-dark-mode,
    html.mobi-dark-mode body {
      background-color: #101010 !important;
      color: #e4e4e4 !important;
    }

    html.mobi-dark-mode * {
      text-shadow: none !important;
    }

    /* Nagłówki strony */
    html.mobi-dark-mode h1,
    html.mobi-dark-mode h2,
    html.mobi-dark-mode h3,
    html.mobi-dark-mode h4 {
      color: #90caf9 !important;
      background-color: transparent !important;
    }

    html.mobi-dark-mode div:not([style*="background-color"]):not(.mojasrednia-badge):not(.mobi-sim-panel):not(.mobi-frekwencja-box):not(#mobi-dzwonek-widget):not(#mobi-settings-modal):not(#mobi-bottom-toolbar):not(.mobi-lekcja-odwolana):not(.mobi-lekcja-teraz):not(.mobi-lekcja-przyszla):not(.mobi-lekcja-zakonczona):not(.mobi-godzina-tekst),
    html.mobi-dark-mode table,
    html.mobi-dark-mode tbody,
    html.mobi-dark-mode tr,
    html.mobi-dark-mode td,
    html.mobi-dark-mode th,
    html.mobi-dark-mode form,
    html.mobi-dark-mode fieldset {
      background-color: #161616 !important;
      color: #e4e4e4 !important;
      border-color: #2c2c2c !important;
    }

    /* Białe inline tła */
    html.mobi-dark-mode [style*="background-color: #fff"],
    html.mobi-dark-mode [style*="background-color:#fff"],
    html.mobi-dark-mode [style*="background-color: #ffffff"],
    html.mobi-dark-mode [style*="background-color:#ffffff"],
    html.mobi-dark-mode [style*="background-color: white"],
    html.mobi-dark-mode [style*="background-color:white"],
    html.mobi-dark-mode [style*="background-color: rgb(255, 255, 255)"],
    html.mobi-dark-mode [style*="background-color:rgb(255, 255, 255)"],
    html.mobi-dark-mode [style*="background: #fff"],
    html.mobi-dark-mode [style*="background:#fff"],
    html.mobi-dark-mode [style*="background: #ffffff"],
    html.mobi-dark-mode [style*="background:#ffffff"],
    html.mobi-dark-mode [style*="background: white"] {
      background: #1b1f26 !important;
      background-color: #1b1f26 !important;
      color: #e2e8f0 !important;
      border-color: #2c2c2c !important;
    }

    /* Znaczniki godzin i numerów po lewej - bez białych prostokątów */
    html.mobi-dark-mode .mobi-godzina-tekst {
      background: transparent !important;
      background-color: transparent !important;
      color: #94a3b8 !important;
      border: none !important;
      box-shadow: none !important;
    }

    html.mobi-dark-mode .mobi-godzina-rodzic,
    html.mobi-dark-mode td.mobi-godzina-rodzic,
    html.mobi-dark-mode table td.mobi-godzina-rodzic:first-child {
      background: #161616 !important;
      background-color: #161616 !important;
      background-image: none !important;
      border-color: #2c2c2c !important;
    }

    html.mobi-dark-mode tr.komorka_biala td,
    html.mobi-dark-mode tr:nth-child(even) td {
      background-color: #1c1c1c !important;
    }
    html.mobi-dark-mode tr.komorka_kolor td,
    html.mobi-dark-mode tr:nth-child(odd) td {
      background-color: #141414 !important;
    }

    /* Plan lekcji i terminarz: kolumna z godzinami, numerami lekcji i siatka */
    html.mobi-dark-mode table td:first-child,
    html.mobi-dark-mode table th:first-child,
    html.mobi-dark-mode .dzwonek,
    html.mobi-dark-mode .godzina,
    html.mobi-dark-mode .fc-axis,
    html.mobi-dark-mode .fc-agenda-axis,
    html.mobi-dark-mode .fc-time,
    html.mobi-dark-mode .fc-time-grid .fc-slats td,
    html.mobi-dark-mode .fc-agenda-slots td,
    html.mobi-dark-mode .fc-agenda-slots th,
    html.mobi-dark-mode .fc-agenda-divider,
    html.mobi-dark-mode .fc-bg td,
    html.mobi-dark-mode .fc-content-skeleton td {
      background: #161616 !important;
      background-color: #161616 !important;
      background-image: none !important;
      color: #e4e4e4 !important;
      border-color: #2c2c2c !important;
    }

    html.mobi-dark-mode table td:first-child,
    html.mobi-dark-mode table th:first-child,
    html.mobi-dark-mode .dzwonek,
    html.mobi-dark-mode .godzina,
    html.mobi-dark-mode .fc-axis,
    html.mobi-dark-mode .fc-agenda-axis,
    html.mobi-dark-mode td.fc-axis,
    html.mobi-dark-mode th.fc-axis {
      background-color: #1b1f26 !important;
      color: #e2e8f0 !important;
    }

    /* Wyróżnienie lekcji odwołanych w planie lekcji */
    html.mobi-dark-mode .mobi-lekcja-odwolana {
      background-color: #4a1216 !important;
      border: 1px solid #ef5350 !important;
      color: #ffcdd2 !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
    }
    html.mobi-dark-mode .mobi-lekcja-odwolana * {
      color: #ffcdd2 !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }
    html.mobi-dark-mode .mobi-lekcja-odwolana-ukryj-pasek {
      border-right: none !important;
      border-left: none !important;
      box-shadow: none !important;
    }

    /* Statusy dzisiejszych lekcji w trybie ciemnym */
    html.mobi-dark-mode .mobi-dzis-naglowek {
      background-color: #17324d !important;
      color: #90caf9 !important;
      border-bottom: 2px solid #3b82f6 !important;
    }
    html.mobi-dark-mode .mobi-lekcja-zakonczona {
      background-color: #191b20 !important;
      border: 1px solid #2a2e37 !important;
      color: #6b7280 !important;
      opacity: 0.72 !important;
    }
    html.mobi-dark-mode .mobi-lekcja-zakonczona * {
      color: #6b7280 !important;
      background-color: transparent !important;
    }
    html.mobi-dark-mode .mobi-lekcja-teraz {
      background-color: #14452b !important;
      border: 2px solid #22c55e !important;
      color: #ffffff !important;
    }
    html.mobi-dark-mode .mobi-lekcja-teraz * {
      color: #ffffff !important;
      background-color: transparent !important;
    }
    html.mobi-dark-mode .mobi-lekcja-przyszla {
      background-color: #173554 !important;
      border: 1px solid #3b82f6 !important;
      color: #e2e8f0 !important;
    }
    html.mobi-dark-mode .mobi-lekcja-przyszla * {
      color: #e2e8f0 !important;
      background-color: transparent !important;
    }

    /* Kalendarz (FullCalendar / jQuery UI) */
    html.mobi-dark-mode .fc-header,
    html.mobi-dark-mode .fc-header td,
    html.mobi-dark-mode .fc-widget-header,
    html.mobi-dark-mode .fc-day-header,
    html.mobi-dark-mode .ui-widget-header,
    html.mobi-dark-mode .fc-button,
    html.mobi-dark-mode .ui-state-default,
    html.mobi-dark-mode .ui-widget-content {
      background: #1e222a !important;
      background-color: #1e222a !important;
      background-image: none !important;
      color: #e4e4e4 !important;
      border-color: #333945 !important;
    }

    html.mobi-dark-mode .fc-state-active,
    html.mobi-dark-mode .ui-state-active {
      background-color: #102a43 !important;
      color: #64b5f6 !important;
    }

    /* Menu główne i rozwijane menu przy "Uczeń" */
    html.mobi-dark-mode ul,
    html.mobi-dark-mode li,
    html.mobi-dark-mode nav {
      background-color: #1b1b1b !important;
      background-image: none !important;
      border-color: #2c2c2c !important;
    }

    html.mobi-dark-mode li a,
    html.mobi-dark-mode li span {
      background-color: transparent !important;
      color: #e0e0e0 !important;
    }

    html.mobi-dark-mode li.active,
    html.mobi-dark-mode li.selected,
    html.mobi-dark-mode li.current,
    html.mobi-dark-mode li[class*="active"],
    html.mobi-dark-mode li[class*="selected"],
    html.mobi-dark-mode li a.active,
    html.mobi-dark-mode li a.selected {
      background: #102a43 !important;
      background-color: #102a43 !important;
      color: #64b5f6 !important;
      border-color: #1e4d78 !important;
    }

    html.mobi-dark-mode a {
      color: #64b5f6 !important;
    }

    /* Przyciski i pola formularzy */
    html.mobi-dark-mode button:not(.mobi-sim-reset-btn):not(.mobi-btn-save):not(.mobi-toolbar-btn),
    html.mobi-dark-mode input,
    html.mobi-dark-mode select,
    html.mobi-dark-mode textarea,
    html.mobi-dark-mode .button,
    html.mobi-dark-mode .btn,
    html.mobi-dark-mode a[class*="btn"],
    html.mobi-dark-mode a[class*="button"],
    html.mobi-dark-mode input[type="button"],
    html.mobi-dark-mode input[type="submit"] {
      background: #242424 !important;
      background-color: #242424 !important;
      background-image: none !important;
      color: #e0e0e0 !important;
      border: 1px solid #3d3d3d !important;
      border-radius: 6px !important;
    }

    html.mobi-dark-mode button:not(.mobi-sim-reset-btn):not(.mobi-btn-save):not(.mobi-toolbar-btn):hover,
    html.mobi-dark-mode .button:hover,
    html.mobi-dark-mode .btn:hover,
    html.mobi-dark-mode input[type="button"]:hover {
      background-color: #323232 !important;
      color: #ffffff !important;
    }

    /* Kafelki ocen (tylko w widoku ocen) */
    html.mobi-dark-mode.mobi-strona-ocen a.info {
      display: inline-block !important;
      background-color: #23272e !important;
      color: #90caf9 !important;
      border: 1px solid #374151 !important;
      border-radius: 6px !important;
      padding: 3px 8px !important;
      margin: 2px 3px !important;
      font-size: 13px !important;
      font-weight: bold !important;
      text-decoration: none !important;
    }

    html.mobi-dark-mode.mobi-strona-ocen a.info:hover {
      background-color: #2f3640 !important;
      border-color: #64b5f6 !important;
    }

    /* Kolorowe etykiety kategorii ocen */
    html.mobi-dark-mode span[style*="background-color"]:not(.mojasrednia-badge):not(.mobi-sim-chip) {
      color: #111111 !important;
      font-weight: bold !important;
    }

    /* Panel symulatora w trybie ciemnym */
    html.mobi-dark-mode .mobi-sim-panel {
      background-color: #20242c !important;
      border: 1px solid #374151 !important;
    }

    html.mobi-dark-mode .mobi-next-grade-hint {
      color: #94a3b8 !important;
    }
  `;
  document.head.appendChild(style);
}

function przyciemnijGorneElementy() {
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
  const kandydaci = document.querySelectorAll('div, header, nav, table, tr, td');

  kandydaci.forEach(function(el) {
    if (
      el.closest('#mobi-bottom-toolbar') ||
      el.closest('#mobi-settings-overlay')
    ) return;
    if (el.classList.contains('fc-axis') || el.classList.contains('fc-agenda-axis')) return;

    const rect = el.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < 55 && rect.height > 15 && rect.height <= 65 && rect.width > 300) {
      if (czyCiemny) {
        el.style.setProperty('background', '#0d1117', 'important');
        el.style.setProperty('background-color', '#0d1117', 'important');
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('border-bottom', '1px solid #21262d', 'important');
      } else {
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('background-image');
        el.style.removeProperty('border-bottom');
      }
    }
  });
}

function zaktualizujWygladPrzycisku(przycisk) {
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
  przycisk.textContent = czyCiemny ? '☀️ Jasny' : '🌙 Ciemny';
}

function dodajPrzyciskMotywu() {
  if (document.getElementById('mobi-dark-toggle-btn')) return;

  const pasek = pobierzLubUtworzDolnyPasek();
  const przycisk = document.createElement('button');
  przycisk.id = 'mobi-dark-toggle-btn';
  przycisk.className = 'mobi-toolbar-btn';
  przycisk.type = 'button';
  przycisk.style.padding = '6px 12px';
  przycisk.style.borderRadius = '20px';
  przycisk.style.border = '1px solid rgba(255,255,255,0.3)';
  przycisk.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
  przycisk.style.color = '#ffffff';
  przycisk.style.fontSize = '12px';
  przycisk.style.fontWeight = 'bold';
  przycisk.style.cursor = 'pointer';
  przycisk.style.boxShadow = '0 3px 10px rgba(0,0,0,0.45)';

  zaktualizujWygladPrzycisku(przycisk);

  przycisk.addEventListener('click', function() {
    const html = document.documentElement;
    html.classList.toggle('mobi-dark-mode');
    const czyCiemny = html.classList.contains('mobi-dark-mode');
    localStorage.setItem('mobidziennik_dark_mode', czyCiemny ? '1' : '0');
    zaktualizujWygladPrzycisku(przycisk);
    przyciemnijGorneElementy();
    obsluzPlanLekcji();
  });

  pasek.appendChild(przycisk);
}

if (localStorage.getItem('mobidziennik_dark_mode') === '1') {
  document.documentElement.classList.add('mobi-dark-mode');
}
wstrzyknijStyleCiemnegoMotywu();
dodajPrzyciskMotywu();
przyciemnijGorneElementy();


// ==========================================
// 2. MODUŁ PLANU LEKCJI: DZWONKI, LEKCJE ODWOŁANE, STATUSY I EKSPORT .ICS
// ==========================================
function czyToStronaPlanuLekcji() {
  const url = window.location.href.toLowerCase();
  const bodyTxt = document.body.innerText;
  if (url.includes('kalendarz') || bodyTxt.includes('kalendarz klasowy')) {
    return false;
  }
  return url.includes('planlekcji') || url.includes('plan_lekcji') || bodyTxt.includes('Drukuj plan ucznia');
}

// Odczytuje godziny lekcyjne bezpośrednio z lewej osi planu lekcji (bez wpisywania godzin na sztywno)
function pobierzPrzedzialyGodzinZPlanu() {
  const czasyNaOsi = [];
  const numeryNaOsi = [];
  const elementy = document.querySelectorAll('div, span, td, th, b, strong, p');

  elementy.forEach(function(el) {
    if (el.children.length > 0) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.width > 120 || rect.top < 110) return;

    const txt = el.textContent ? el.textContent.trim() : '';
    const srodekY = rect.top + rect.height / 2;

    const m = txt.match(/^(\d{1,2})[:.](\d{2})$/);
    if (m) {
      const minuty = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
      const str = m[1].padStart(2, '0') + ':' + m[2];
      if (!czasyNaOsi.some(function(c) { return Math.abs(c.y - srodekY) < 4 && c.min === minuty; })) {
        czasyNaOsi.push({ min: minuty, str: str, y: srodekY });
      }
      return;
    }

    if (/^\d{1,2}$/.test(txt)) {
      const nr = parseInt(txt, 10);
      if (nr >= 1 && nr <= 16 && !numeryNaOsi.some(function(n) { return n.nr === nr; })) {
        numeryNaOsi.push({ nr: nr, numer: String(nr), y: srodekY });
      }
    }
  });

  czasyNaOsi.sort(function(a, b) { return a.y - b.y; });
  numeryNaOsi.sort(function(a, b) { return a.y - b.y; });

  const przedzialy = [];
  for (let i = 0; i < czasyNaOsi.length - 1; i++) {
    const t1 = czasyNaOsi[i];
    const t2 = czasyNaOsi[i + 1];
    const roznicaMin = t2.min - t1.min;
    if (roznicaMin >= 30 && roznicaMin <= 65) {
      const srodekLekcjiY = (t1.y + t2.y) / 2;
      let numerLekcji = String(przedzialy.length + 1);
      let minDyst = Infinity;
      numeryNaOsi.forEach(function(n) {
        const d = Math.abs(n.y - srodekLekcjiY);
        if (d < minDyst && d < 40) {
          minDyst = d;
          numerLekcji = n.numer;
        }
      });

      przedzialy.push({
        numer: numerLekcji,
        startMin: t1.min,
        endMin: t2.min,
        startStr: t1.str,
        endStr: t2.str,
        topY: t1.y,
        bottomY: t2.y,
        centerY: srodekLekcjiY
      });
    }
  }

  return przedzialy;
}

// Zmienia tło kwadratów na lewej osi na takie jak tło (#161616), a liczby i godziny na białe/jasne w trybie ciemnym (działa i na kompie, i na telefonie)
function naprawLewaKolumnePlanu() {
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
  const kolumny = znajdzKolumnyDniPoPozycji();
  const granicaLewejOsi = kolumny.length > 0 ? (kolumny[0].left + 10) : 140;

  const elementy = document.querySelectorAll('div, span, td, th, b, strong, font, p, a');

  elementy.forEach(function(el) {
    if (el.closest('#mobi-bottom-toolbar') || el.closest('#mobi-settings-overlay')) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0 || rect.top < 100) return;
    // Element musi leżeć na lewo od kolumny "Poniedziałek" i być wąskim elementem osi
    if (rect.left > granicaLewejOsi || rect.width > 110) return;

    const txt = el.textContent ? el.textContent.trim() : '';
    if (!txt || txt.length > 20) return;

    const czyNumer = /^\d{1,2}$/.test(txt) && parseInt(txt, 10) >= 1 && parseInt(txt, 10) <= 16;
    const czyGodzina = /^\d{1,2}[:.]\d{2}$/.test(txt);

    if (czyNumer || czyGodzina) {
      if (czyCiemny) {
        if (czyGodzina) el.classList.add('mobi-godzina-tekst');
        el.style.setProperty('background', '#161616', 'important');
        el.style.setProperty('background-color', '#161616', 'important');
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('box-shadow', 'none', 'important');
        el.style.setProperty('color', czyNumer ? '#ffffff' : '#cbd5e1', 'important');
        el.style.setProperty('border', 'none', 'important');

        // Wszystkie białe prostokąty-rodzice wokół numeru/godziny zmieniamy na kolor tła (#161616)
        let rodzic = el.parentElement;
        while (rodzic && rodzic !== document.body && !/^(TABLE|TBODY|THEAD|TR)$/.test(rodzic.tagName)) {
          const rr = rodzic.getBoundingClientRect();
          if (rr.width > 120) break;
          rodzic.classList.add('mobi-godzina-rodzic');
          rodzic.style.setProperty('background', '#161616', 'important');
          rodzic.style.setProperty('background-color', '#161616', 'important');
          rodzic.style.setProperty('background-image', 'none', 'important');
          rodzic.style.setProperty('box-shadow', 'none', 'important');
          rodzic.style.setProperty('border-color', '#2c2c2c', 'important');
          rodzic = rodzic.parentElement;
        }
      } else {
        el.classList.remove('mobi-godzina-tekst');
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('background-image');
        el.style.removeProperty('box-shadow');
        el.style.removeProperty('color');
        el.style.removeProperty('border');

        let rodzic = el.parentElement;
        while (rodzic && rodzic !== document.body && !/^(TABLE|TBODY|THEAD|TR)$/.test(rodzic.tagName)) {
          const rr = rodzic.getBoundingClientRect();
          if (rr.width > 120) break;
          rodzic.classList.remove('mobi-godzina-rodzic');
          rodzic.style.removeProperty('background');
          rodzic.style.removeProperty('background-color');
          rodzic.style.removeProperty('background-image');
          rodzic.style.removeProperty('box-shadow');
          rodzic.style.removeProperty('border-color');
          rodzic = rodzic.parentElement;
        }
      }
    }
  });
}

function oznaczLekcjeOdwolane() {
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
  const kolumny = znajdzKolumnyDniPoPozycji();
  const maxSzerokoscKolumny = kolumny.length > 0
    ? Math.max.apply(null, kolumny.map(function(k) { return k.right - k.left; })) + 35
    : 320;

  const kafelki = document.querySelectorAll('div, td');

  kafelki.forEach(function(el) {
    if (el.id && el.id.startsWith('mobi-')) return;
    if (el.children.length > 5) return;

    const txt = el.innerText ? el.innerText.trim().toLowerCase() : '';
    if (!txt || txt.length > 200) return;

    const rect = el.getBoundingClientRect();
    if (rect.width < 40 || rect.width > maxSzerokoscKolumny || rect.height < 18 || rect.height > 160) return;

    if (txt.startsWith('odwołana') || txt.includes('\nodwołana')) {
      if (el.parentElement && el.parentElement.classList.contains('mobi-lekcja-odwolana')) {
        return;
      }
      el.classList.add('mobi-lekcja-odwolana');
      if (czyCiemny) {
        el.style.setProperty('background-color', '#4a1216', 'important');
        el.style.setProperty('border', '1px solid #ef5350', 'important');
        el.style.setProperty('color', '#ffcdd2', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
      } else {
        el.style.removeProperty('background-color');
        el.style.removeProperty('border');
        el.style.removeProperty('color');
        el.style.removeProperty('box-sizing');
      }
    }
  });

  // Usuwa wystające czerwone paski na prawej krawędzi siatki, które MobiDziennik dokleja do wierszy z odwołaną lekcją
  document.querySelectorAll('div, td, span').forEach(function(el) {
    if (el.classList.contains('mobi-lekcja-odwolana')) return;
    const rect = el.getBoundingClientRect();
    const inlineStyle = (el.getAttribute('style') || '').toLowerCase();
    const cs = window.getComputedStyle(el);

    // 1. Wąski czerwony pasek na prawej krawędzi wiersza (np. width <= 10px lub border-right czerwony)
    const maCzerwonyBorderRight = cs.borderRightWidth !== '0px' && (
      cs.borderRightColor.includes('255') ||
      cs.borderRightColor.includes('239') ||
      cs.borderRightColor.includes('220') ||
      cs.borderRightColor.includes('200') ||
      inlineStyle.includes('border-right')
    );

    if (czyCiemny && maCzerwonyBorderRight && rect.height >= 18 && rect.height <= 160) {
      el.classList.add('mobi-lekcja-odwolana-ukryj-pasek');
      el.style.setProperty('border-right', 'none', 'important');
    }

    if (czyCiemny && rect.width > 0 && rect.width <= 12 && rect.height >= 18 && rect.height <= 160 && rect.left > 400) {
      const bg = cs.backgroundColor;
      if (bg.includes('255,') || bg.includes('239,') || bg.includes('220,') || bg.includes('217,') || bg.includes('244,')) {
        el.style.setProperty('display', 'none', 'important');
      }
    }
  });
}

function znajdzKolumnyDniPoPozycji() {
  const mapaDni = {
    'poniedziałek': 1,
    'wtorek': 2,
    'środa': 3,
    'czwartek': 4,
    'piątek': 5
  };
  const kolumny = [];
  const kandydaci = document.querySelectorAll('div, th, td, span, b, strong');

  kandydaci.forEach(function(el) {
    if (el.children.length > 3) return;
    const txt = el.textContent.trim().toLowerCase();
    Object.keys(mapaDni).forEach(function(nazwa) {
      if (txt === nazwa || (txt.startsWith(nazwa) && txt.length < 25)) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 30 && rect.height > 8) {
          if (!kolumny.some(function(k) { return k.dzienTyg === mapaDni[nazwa]; })) {
            kolumny.push({
              nazwa: nazwa,
              dzienTyg: mapaDni[nazwa],
              el: el,
              left: rect.left,
              right: rect.right,
              centerX: rect.left + rect.width / 2,
              headerBottom: rect.bottom
            });
          }
        }
      }
    });
  });

  kolumny.sort(function(a, b) { return a.left - b.left; });
  return kolumny;
}

function znajdzPrzedzialDlaKafelka(rect, przedzialy) {
  const srodekY = rect.top + rect.height / 2;
  let najlepszy = null;
  let minDystans = Infinity;

  przedzialy.forEach(function(p) {
    if (srodekY >= p.topY - 6 && srodekY <= p.bottomY + 6) {
      const dystans = Math.abs(srodekY - p.centerY);
      if (dystans < minDystans) {
        minDystans = dystans;
        najlepszy = p;
      }
    }
  });

  return najlepszy;
}

function podswietlStatusyLekcjiDzisiaj(przedzialy) {
  const kolumny = znajdzKolumnyDniPoPozycji();
  if (kolumny.length < 3 || przedzialy.length === 0) return;

  const teraz = new Date();
  const dzienTygodnia = teraz.getDay();
  const minutyTeraz = teraz.getHours() * 60 + teraz.getMinutes();
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');

  const dzisKol = kolumny.find(function(k) { return k.dzienTyg === dzienTygodnia; });
  if (!dzisKol) return;

  dzisKol.el.classList.add('mobi-dzis-naglowek');
  if (!czyCiemny) {
    dzisKol.el.style.setProperty('background-color', '#dbeafe', 'important');
    dzisKol.el.style.setProperty('border-bottom', '2px solid #2563eb', 'important');
  } else {
    dzisKol.el.style.setProperty('background-color', '#17324d', 'important');
    dzisKol.el.style.setProperty('color', '#90caf9', 'important');
    dzisKol.el.style.setProperty('border-bottom', '2px solid #64b5f6', 'important');
  }
  if (!czyCiemny) dzisKol.el.style.removeProperty('color');

  const dzisiejszeKafelki = [];
  document.querySelectorAll('div, td').forEach(function(el) {
    if (el.id && el.id.startsWith('mobi-')) return;
    if (el.classList.contains('mobi-lekcja-odwolana')) return;
    if (el.children.length > 5) return;

    const txt = el.innerText ? el.innerText.trim() : '';
    if (txt.length < 3 || txt.length > 200) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < dzisKol.headerBottom - 2) return;
    if (rect.width < 35 || rect.height < 18 || rect.height > 160) return;

    const srodekX = rect.left + rect.width / 2;
    if (srodekX >= dzisKol.left - 8 && srodekX <= dzisKol.right + 8 && rect.width <= (dzisKol.right - dzisKol.left) + 30) {
      const przedzial = znajdzPrzedzialDlaKafelka(rect, przedzialy);
      if (przedzial) {
        dzisiejszeKafelki.push({
          el: el,
          startMin: przedzial.startMin,
          endMin: przedzial.endMin
        });
      }
    }
  });

  dzisiejszeKafelki.sort(function(a, b) { return a.startMin - b.startMin; });

  let kafelekTeraz = dzisiejszeKafelki.find(function(k) {
    return minutyTeraz >= k.startMin && minutyTeraz < k.endMin;
  });
  if (!kafelekTeraz) {
    kafelekTeraz = dzisiejszeKafelki.find(function(k) {
      return minutyTeraz < k.startMin;
    });
  }

  dzisiejszeKafelki.forEach(function(k) {
    const el = k.el;
    el.classList.remove('mobi-lekcja-zakonczona', 'mobi-lekcja-teraz', 'mobi-lekcja-przyszla');

    if (k === kafelekTeraz) {
      el.classList.add('mobi-lekcja-teraz');
      if (!czyCiemny) {
        el.style.setProperty('background-color', '#bbf7d0', 'important');
        el.style.setProperty('border', '2px solid #16a34a', 'important');
        el.style.setProperty('color', '#052e16', 'important');
      } else {
        el.style.removeProperty('background-color');
        el.style.removeProperty('border');
        el.style.removeProperty('color');
      }
    } else if (minutyTeraz >= k.endMin) {
      el.classList.add('mobi-lekcja-zakonczona');
      if (!czyCiemny) {
        el.style.setProperty('background-color', '#ffffff', 'important');
        el.style.setProperty('border', '1px solid #cbd5e1', 'important');
        el.style.setProperty('color', '#64748b', 'important');
      } else {
        el.style.removeProperty('background-color');
        el.style.removeProperty('border');
        el.style.removeProperty('color');
      }
    } else {
      el.classList.add('mobi-lekcja-przyszla');
      if (!czyCiemny) {
        el.style.setProperty('background-color', '#93c5fd', 'important');
        el.style.setProperty('border', '1px solid #3b82f6', 'important');
        el.style.setProperty('color', '#0f172a', 'important');
      } else {
        el.style.removeProperty('background-color');
        el.style.removeProperty('border');
        el.style.removeProperty('color');
      }
    }
  });
}

function eksportujPlanDoICSDiv() {
  const kolumny = znajdzKolumnyDniPoPozycji();
  const przedzialy = pobierzPrzedzialyGodzinZPlanu();
  if (kolumny.length === 0 || przedzialy.length === 0) {
    alert('Nie udało się odczytać kolumn dni tygodnia lub godzin z planu lekcji.');
    return;
  }

  const minHeaderBottom = Math.min.apply(null, kolumny.map(function(k) { return k.headerBottom; }));

  const dzis = new Date();
  const przesunieciePon = (dzis.getDay() + 6) % 7;
  const poniedzialek = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate() - przesunieciePon);

  function formatujDateICS(dataObj, godzStr) {
    const czesci = godzStr.split(':');
    const y = dataObj.getFullYear();
    const m = String(dataObj.getMonth() + 1).padStart(2, '0');
    const d = String(dataObj.getDate()).padStart(2, '0');
    return y + m + d + 'T' + czesci[0].padStart(2, '0') + czesci[1].padStart(2, '0') + '00';
  }

  const linieICS = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MobiDziennik Plus//Plan Lekcji//PL',
    'CALSCALE:GREGORIAN'
  ];

  let licznikWydarzen = 0;

  document.querySelectorAll('div, td').forEach(function(el) {
    if (el.id && el.id.startsWith('mobi-')) return;
    const tekst = el.innerText ? el.innerText.trim().replace(/\s+/g, ' ') : '';
    if (tekst.length < 4 || tekst.length > 180) return;
    if (el.querySelectorAll('div').length > 5) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < minHeaderBottom || rect.width < 35 || rect.height < 18) return;

    const srodekX = rect.left + rect.width / 2;
    const kol = kolumny.find(function(k) {
      return srodekX >= k.left - 8 && srodekX <= k.right + 8 && rect.width <= (k.right - k.left) + 30;
    });
    if (!kol) return;

    const przedzial = znajdzPrzedzialDlaKafelka(rect, przedzialy);
    if (!przedzial) return;

    const dataLekcji = new Date(poniedzialek.getFullYear(), poniedzialek.getMonth(), poniedzialek.getDate() + (kol.dzienTyg - 1));
    const dtStart = formatujDateICS(dataLekcji, przedzial.startStr);
    const dtEnd = formatujDateICS(dataLekcji, przedzial.endStr);

    licznikWydarzen++;
    linieICS.push('BEGIN:VEVENT');
    linieICS.push('UID:mobi-' + licznikWydarzen + '-' + kol.dzienTyg + '-' + Date.now() + '@mobidziennik');
    linieICS.push('DTSTAMP:' + formatujDateICS(new Date(), '08:00'));
    linieICS.push('DTSTART:' + dtStart);
    linieICS.push('DTEND:' + dtEnd);
    linieICS.push('RRULE:FREQ=WEEKLY;COUNT=20');
    linieICS.push('SUMMARY:' + tekst.replace(/[,;]/g, ' '));
    linieICS.push('END:VEVENT');
  });

  linieICS.push('END:VCALENDAR');

  const blob = new Blob([linieICS.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'plan_lekcji_mobidziennik.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function obsluzPlanLekcji() {
  if (!czyToStronaPlanuLekcji()) return;

  const przedzialy = pobierzPrzedzialyGodzinZPlanu();
  naprawLewaKolumnePlanu();
  oznaczLekcjeOdwolane();
  podswietlStatusyLekcjiDzisiaj(przedzialy);

  if (!document.getElementById('mobi-export-ics-btn')) {
    const kotwica = Array.from(document.querySelectorAll('div, h1, h2, h3, span, b, strong')).find(function(el) {
      const t = el.textContent.trim();
      return t === 'Plan lekcji' || t.includes('Drukuj plan ucznia');
    });

    const btnICS = document.createElement('button');
    btnICS.id = 'mobi-export-ics-btn';
    btnICS.type = 'button';
    btnICS.textContent = '📅 Pobierz plan do kalendarza (.ics)';
    btnICS.style.margin = '6px 10px';
    btnICS.style.padding = '5px 12px';
    btnICS.style.fontSize = '12px';
    btnICS.style.fontWeight = 'bold';
    btnICS.style.cursor = 'pointer';
    btnICS.style.borderRadius = '6px';
    btnICS.style.backgroundColor = '#1565c0';
    btnICS.style.color = '#ffffff';
    btnICS.style.border = 'none';
    btnICS.addEventListener('click', eksportujPlanDoICSDiv);

    if (kotwica && kotwica.parentNode) {
      kotwica.parentNode.insertBefore(btnICS, kotwica.nextSibling);
    } else {
      document.body.insertBefore(btnICS, document.body.firstChild);
    }
  }
}



// ==========================================
// 3. MODUŁ FREKWENCJI (PROCENTY + ZAPAS + NIEUSPRAWIEDLIWIONE)
// ==========================================
function odmienLekcje(liczba) {
  const n = Math.abs(liczba);
  if (n === 1) return '1 lekcja';
  const ostatniaCyfra = n % 10;
  const dwieOstatnie = n % 100;
  if (ostatniaCyfra >= 2 && ostatniaCyfra <= 4 && (dwieOstatnie < 12 || dwieOstatnie > 14)) {
    return n + ' lekcje';
  }
  return n + ' lekcji';
}

function obliczZapasNieobecnosci(obecnosci, razem, progProcent) {
  const prog = progProcent / 100;
  const aktualna = obecnosci / razem;

  if (aktualna > prog) {
    const maxDoOpuszczenia = Math.floor((obecnosci - prog * razem - 0.0001) / prog);
    return { typ: 'zapas', ile: Math.max(0, maxDoOpuszczenia) };
  } else {
    const ileTrzebaByc = Math.ceil((prog * razem - obecnosci + 0.0001) / (1 - prog));
    return { typ: 'brakuje', ile: Math.max(1, ileTrzebaByc) };
  }
}

function obsluzNieusprawiedliwione() {
  const tekstStrony = document.body.innerText.toLowerCase();
  if (!tekstStrony.includes('frekwencja') && !tekstStrony.includes('nieobecność')) return;

  const tabele = document.querySelectorAll('table');
  tabele.forEach(function(tabela) {
    if (tabela.dataset.mobiNieusprInit === '1') return;

    const wiersze = tabela.querySelectorAll('tr');
    const wierszeNieuspr = [];
    const pozostaleWiersze = [];

    wiersze.forEach(function(tr, idx) {
      if (idx === 0) return;
      const txt = tr.innerText.toLowerCase();
      if (txt.includes('nieusprawiedliwiona') || txt.includes('nieobecność nieusprawiedliwiona')) {
        wierszeNieuspr.push(tr);
        tr.style.outline = '1px solid #ef4444';
      } else if (txt.includes('obecność') || txt.includes('usprawiedliwiona') || txt.includes('spóźnienie')) {
        pozostaleWiersze.push(tr);
      }
    });

    if (wierszeNieuspr.length > 0 && pozostaleWiersze.length > 0) {
      tabela.dataset.mobiNieusprInit = '1';

      const panel = document.createElement('div');
      panel.className = 'mobi-frekwencja-box';
      panel.style.setProperty('display', 'inline-flex', 'important');
      panel.style.setProperty('align-items', 'center', 'important');
      panel.style.setProperty('gap', '10px', 'important');
      panel.style.setProperty('margin', '8px 0', 'important');
      panel.style.setProperty('padding', '6px 12px', 'important');
      panel.style.setProperty('border-radius', '8px', 'important');
      panel.style.setProperty('background-color', '#991b1b', 'important');
      panel.style.setProperty('color', '#ffffff', 'important');
      panel.style.setProperty('font-size', '12px', 'important');
      panel.style.setProperty('font-weight', 'bold', 'important');

      const info = document.createElement('span');
      info.textContent = '⚠️ Nieusprawiedliwione na liście: ' + odmienLekcje(wierszeNieuspr.length);

      const label = document.createElement('label');
      label.style.cursor = 'pointer';
      label.style.display = 'inline-flex';
      label.style.alignItems = 'center';
      label.style.gap = '5px';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.addEventListener('change', function() {
        pozostaleWiersze.forEach(function(tr) {
          tr.style.display = checkbox.checked ? 'none' : '';
        });
      });

      label.appendChild(checkbox);
      label.appendChild(document.createTextNode('Pokaż tylko nieusprawiedliwione'));

      panel.appendChild(info);
      panel.appendChild(label);
      tabela.parentNode.insertBefore(panel, tabela);
    }
  });
}

function obsluzFrekwencje() {
  const tekstStrony = document.body.innerText;

  // 1. Widok główny frekwencji ("Statystyka obecności")
  if (tekstStrony.includes('Statystyka obecności') && !document.querySelector('.mobi-frekwencja-box')) {
    const dopasowaniaObecnosci = tekstStrony.match(/obecność:\s*(\d+)\s*razy/i);

    if (dopasowaniaObecnosci) {
      const obecnosci = parseInt(dopasowaniaObecnosci.item ? dopasowaniaObecnosci.item(1) : dopasowaniaObecnosci.pop(), 10);
      let nieobecnosci = 0;

      const bloki = document.querySelectorAll('div, td');
      bloki.forEach(function(blok) {
        if (blok.innerText.includes('I okres') && blok.innerText.includes('obecność:')) {
          const linie = blok.innerText.split('\n');
          linie.forEach(function(linia) {
            if (linia.toLowerCase().includes('nieobecność')) {
              const m = linia.match(/(\d+)\s*razy/i);
              if (m) nieobecnosci += parseInt(m.pop(), 10);
            }
          });
        }
      });

      const razem = obecnosci + nieobecnosci;
      if (razem > 0) {
        const procent = ((obecnosci / razem) * 100).toFixed(2);
        const zapas50 = obliczZapasNieobecnosci(obecnosci, razem, 50);
        const zapas75 = obliczZapasNieobecnosci(obecnosci, razem, 75);
        const czyBezpieczna = parseFloat(procent) >= 75;
        const czyZagrozenie = parseFloat(procent) < 55;
        const kolor = czyZagrozenie ? '#c62828' : (czyBezpieczna ? '#1b8a2e' : '#ef6c00');

        const tekst50 = zapas50.typ === 'zapas'
          ? 'możesz opuścić: ' + odmienLekcje(zapas50.ile) + ' (do 50%)'
          : 'musisz być: ' + odmienLekcje(zapas50.ile) + ' (do 50%)';
        const tekst75 = zapas75.typ === 'zapas'
          ? odmienLekcje(zapas75.ile) + ' (do 75%)'
          : 'brakuje ' + odmienLekcje(zapas75.ile) + ' do 75%';

        const naglowekStat = Array.from(document.querySelectorAll('h2, h3, div, b, strong')).find(function(el) {
          return el.textContent.trim() === 'Statystyka obecności';
        });

        if (naglowekStat) {
          const box = document.createElement('div');
          box.className = 'mobi-frekwencja-box';
          box.style.setProperty('display', 'inline-block', 'important');
          box.style.setProperty('margin-left', '14px', 'important');
          box.style.setProperty('padding', '6px 14px', 'important');
          box.style.setProperty('border-radius', '8px', 'important');
          box.style.setProperty('background-color', kolor, 'important');
          box.style.setProperty('color', '#ffffff', 'important');
          box.style.setProperty('font-weight', 'bold', 'important');
          box.style.setProperty('font-size', '13px', 'important');
          box.textContent = 'Frekwencja: ' + procent + '% (' + obecnosci + '/' + razem + ') | ' + tekst50 + ' • ' + tekst75;
          naglowekStat.appendChild(box);
        }
      }
    }
  }

  // 2. Widok "Statystyka frekwencji" (tabela zestawienia przedmiotowego)
  if (tekstStrony.includes('zestawienie frekwencji')) {
    const wiersze = document.querySelectorAll('table tr');
    const indeksyKolumnF = new Array(7, 14, 21);

    wiersze.forEach(function(wiersz) {
      const komorki = wiersz.querySelectorAll('td');
      indeksyKolumnF.forEach(function(indeksF) {
        const komorkaF = komorki.item(indeksF);
        if (!komorkaF || komorkaF.dataset.pokolorowane === '1') return;

        const komorkaOg = komorki.item(indeksF - 1);
        const komorkaOb = komorki.item(indeksF - 6);
        const komorkaSp = komorki.item(indeksF - 5);

        const razem = komorkaOg ? parseInt(komorkaOg.textContent.trim(), 10) : 0;
        const ob = komorkaOb ? (parseInt(komorkaOb.textContent.trim(), 10) || 0) : 0;
        const sp = komorkaSp ? (parseInt(komorkaSp.textContent.trim(), 10) || 0) : 0;
        const obecneRazem = ob + sp;
        const wartosc = parseFloat(komorkaF.textContent.trim().replace(',', '.'));

        if (!isNaN(wartosc) && razem > 0) {
          komorkaF.dataset.pokolorowane = '1';
          const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
          let kolorTekstu = czyCiemny ? '#66bb6a' : '#1b8a2e';
          if (wartosc < 50) {
            kolorTekstu = czyCiemny ? '#ef5350' : '#c62828';
          } else if (wartosc < 75) {
            kolorTekstu = czyCiemny ? '#ffa726' : '#ef6c00';
          }

          const zapas50 = obliczZapasNieobecnosci(obecneRazem, razem, 50);
          const podpowiedz = zapas50.typ === 'zapas'
            ? 'zapas: ' + odmienLekcje(zapas50.ile)
            : 'brak: +' + odmienLekcje(zapas50.ile);

          komorkaF.innerHTML = '';
          const liniaProcent = document.createElement('div');
          liniaProcent.style.setProperty('font-weight', 'bold', 'important');
          liniaProcent.style.setProperty('font-size', '13px', 'important');
          liniaProcent.style.setProperty('color', kolorTekstu, 'important');
          liniaProcent.style.setProperty('margin-bottom', '3px', 'important');
          liniaProcent.textContent = wartosc + '%';

          const liniaZapas = document.createElement('div');
          liniaZapas.style.setProperty('font-size', '11px', 'important');
          liniaZapas.style.setProperty('font-weight', 'normal', 'important');
          liniaZapas.style.setProperty('color', czyCiemny ? '#94a3b8' : '#475569', 'important');
          liniaZapas.style.setProperty('line-height', '1.2', 'important');
          liniaZapas.textContent = podpowiedz;

          komorkaF.appendChild(liniaProcent);
          komorkaF.appendChild(liniaZapas);
        }
      });
    });
  }

  // 3. Wykrywanie i filtrowanie nieobecności nieusprawiedliwionych
  obsluzNieusprawiedliwione();
}


// ==========================================
// 4. MODUŁ KALKULATORA, SYMULATORA OCEN I USTAWIEŃ SZKOŁY
// ==========================================
const symulowaneOceny = {};

const DOMYSLNE_USTAWIENIA_OCEN = {
  uzywajWag: true,
  maxWaga: 4,
  uzywajPlusMinus: false,
  wartoscPlusa: 0.5,
  wartoscMinusa: 0.25,
  prog6: 5.55,
  prog5: 4.75,
  prog4: 3.75,
  prog3: 2.75,
  prog2: 1.75
};

function pobierzUstawieniaOcen() {
  try {
    const zapisane = JSON.parse(localStorage.getItem('mobidziennik_ustawienia_ocen') || '{}');
    return Object.assign({}, DOMYSLNE_USTAWIENIA_OCEN, zapisane);
  } catch (e) {
    return Object.assign({}, DOMYSLNE_USTAWIENIA_OCEN);
  }
}

function zapiszUstawieniaOcen(nowe) {
  localStorage.setItem('mobidziennik_ustawienia_ocen', JSON.stringify(nowe));
}

function dodajPrzyciskUstawien() {
  if (document.getElementById('mobi-settings-toggle-btn')) return;

  const pasek = pobierzLubUtworzDolnyPasek();
  const btn = document.createElement('button');
  btn.id = 'mobi-settings-toggle-btn';
  btn.className = 'mobi-toolbar-btn';
  btn.type = 'button';
  btn.textContent = '⚙️ Ustawienia';
  btn.style.padding = '6px 12px';
  btn.style.borderRadius = '20px';
  btn.style.border = '1px solid rgba(255,255,255,0.3)';
  btn.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
  btn.style.color = '#ffffff';
  btn.style.fontSize = '12px';
  btn.style.fontWeight = 'bold';
  btn.style.cursor = 'pointer';
  btn.style.boxShadow = '0 3px 10px rgba(0,0,0,0.45)';

  btn.addEventListener('click', otworzModalUstawien);
  pasek.appendChild(btn);
}

function otworzModalUstawien() {
  const stary = document.getElementById('mobi-settings-overlay');
  if (stary) {
    stary.remove();
    return;
  }

  const ust = pobierzUstawieniaOcen();
  const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');

  const overlay = document.createElement('div');
  overlay.id = 'mobi-settings-overlay';
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.65)';
  overlay.style.zIndex = '1000000';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';

  const modal = document.createElement('div');
  modal.id = 'mobi-settings-modal';
  modal.style.width = '380px';
  modal.style.maxWidth = '92vw';
  modal.style.maxHeight = '90vh';
  modal.style.overflowY = 'auto';
  modal.style.padding = '18px';
  modal.style.borderRadius = '12px';
  modal.style.backgroundColor = czyCiemny ? '#1e222a' : '#ffffff';
  modal.style.color = czyCiemny ? '#f1f5f9' : '#0f172a';
  modal.style.border = czyCiemny ? '1px solid #334155' : '1px solid #cbd5e1';
  modal.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  modal.style.fontFamily = 'sans-serif';
  modal.style.fontSize = '13px';

  modal.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="font-size:16px;">⚙️ Ustawienia ocen i wag</strong>
      <button type="button" id="mobi-set-close" style="cursor:pointer; border:none; background:transparent; font-size:18px; color:inherit;">✕</button>
    </div>

    <div style="margin-bottom:12px; padding:10px; border-radius:8px; border:1px solid ${czyCiemny ? '#334155' : '#e2e8f0'};">
      <label style="display:flex; align-items:center; gap:8px; font-weight:bold; cursor:pointer;">
        <input type="checkbox" id="mobi-set-uzywajWag" ${ust.uzywajWag ? 'checked' : ''}>
        Szkoła używa wag ocen (średnia ważona)
      </label>
      <div id="mobi-set-wagi-opcje" style="margin-top:8px; display:${ust.uzywajWag ? 'flex' : 'none'}; align-items:center; justify-content:space-between;">
        <span>Maksymalna waga w symulatorze:</span>
        <input type="number" id="mobi-set-maxWaga" min="1" max="20" value="${ust.maxWaga}" style="width:65px; padding:4px; border-radius:5px;">
      </div>
    </div>

    <div style="margin-bottom:12px; padding:10px; border-radius:8px; border:1px solid ${czyCiemny ? '#334155' : '#e2e8f0'};">
      <label style="display:flex; align-items:center; gap:8px; font-weight:bold; cursor:pointer;">
        <input type="checkbox" id="mobi-set-uzywajPlusMinus" ${ust.uzywajPlusMinus ? 'checked' : ''}>
        Obsługuj oceny z + oraz - (np. 4+, 5-)
      </label>
      <div id="mobi-set-pm-opcje" style="margin-top:8px; display:${ust.uzywajPlusMinus ? 'grid' : 'none'}; grid-template-columns:1fr 75px; gap:6px; align-items:center;">
        <span>Wartość plusa (+), np. 0.5 lub 0.33:</span>
        <input type="number" step="0.01" min="0" max="0.9" id="mobi-set-wartoscPlusa" value="${ust.wartoscPlusa}" style="padding:4px; border-radius:5px;">
        <span>Wartość minusa (-), np. 0.25 lub 0.33:</span>
        <input type="number" step="0.01" min="0" max="0.9" id="mobi-set-wartoscMinusa" value="${ust.wartoscMinusa}" style="padding:4px; border-radius:5px;">
      </div>
    </div>

    <div style="margin-bottom:14px; padding:10px; border-radius:8px; border:1px solid ${czyCiemny ? '#334155' : '#e2e8f0'};">
      <div style="font-weight:bold; margin-bottom:6px;">Progi średniej na oceny końcowe:</div>
      <div style="display:grid; grid-template-columns:1fr 75px; gap:6px; align-items:center;">
        <span>Próg na 6 (celujący):</span>
        <input type="number" step="0.01" id="mobi-set-prog6" value="${ust.prog6}" style="padding:4px; border-radius:5px;">
        <span>Próg na 5 (bardzo dobry / pasek):</span>
        <input type="number" step="0.01" id="mobi-set-prog5" value="${ust.prog5}" style="padding:4px; border-radius:5px;">
        <span>Próg na 4 (dobry):</span>
        <input type="number" step="0.01" id="mobi-set-prog4" value="${ust.prog4}" style="padding:4px; border-radius:5px;">
        <span>Próg na 3 (dostateczny):</span>
        <input type="number" step="0.01" id="mobi-set-prog3" value="${ust.prog3}" style="padding:4px; border-radius:5px;">
        <span>Próg na 2 (dopuszczający):</span>
        <input type="number" step="0.01" id="mobi-set-prog2" value="${ust.prog2}" style="padding:4px; border-radius:5px;">
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; gap:8px;">
      <button type="button" id="mobi-set-reset" style="padding:7px 10px; border-radius:6px; cursor:pointer;">Przywróć domyślne</button>
      <button type="button" id="mobi-set-save" class="mobi-btn-save" style="padding:7px 14px; border-radius:6px; cursor:pointer; background:#1565c0; color:#fff; border:none; font-weight:bold;">Zapisz ustawienia</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  const cbWagi = modal.querySelector('#mobi-set-uzywajWag');
  const boxWagi = modal.querySelector('#mobi-set-wagi-opcje');
  cbWagi.addEventListener('change', function() {
    boxWagi.style.display = cbWagi.checked ? 'flex' : 'none';
  });

  const cbPM = modal.querySelector('#mobi-set-uzywajPlusMinus');
  const boxPM = modal.querySelector('#mobi-set-pm-opcje');
  cbPM.addEventListener('change', function() {
    boxPM.style.display = cbPM.checked ? 'grid' : 'none';
  });

  modal.querySelector('#mobi-set-close').addEventListener('click', function() {
    overlay.remove();
  });

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.remove();
  });

  modal.querySelector('#mobi-set-reset').addEventListener('click', function() {
    zapiszUstawieniaOcen(DOMYSLNE_USTAWIENIA_OCEN);
    overlay.remove();
    odswiezPanelSymulatorow();
    uruchomWszystko();
  });

  modal.querySelector('#mobi-set-save').addEventListener('click', function() {
    const nowe = {
      uzywajWag: cbWagi.checked,
      maxWaga: Math.max(1, Math.min(20, parseInt(modal.querySelector('#mobi-set-maxWaga').value, 10) || 4)),
      uzywajPlusMinus: cbPM.checked,
      wartoscPlusa: parseFloat(modal.querySelector('#mobi-set-wartoscPlusa').value) || 0.5,
      wartoscMinusa: parseFloat(modal.querySelector('#mobi-set-wartoscMinusa').value) || 0.25,
      prog6: parseFloat(modal.querySelector('#mobi-set-prog6').value) || 5.55,
      prog5: parseFloat(modal.querySelector('#mobi-set-prog5').value) || 4.75,
      prog4: parseFloat(modal.querySelector('#mobi-set-prog4').value) || 3.75,
      prog3: parseFloat(modal.querySelector('#mobi-set-prog3').value) || 2.75,
      prog2: parseFloat(modal.querySelector('#mobi-set-prog2').value) || 1.75
    };
    zapiszUstawieniaOcen(nowe);
    overlay.remove();
    odswiezPanelSymulatorow();
    uruchomWszystko();
  });
}

function odswiezPanelSymulatorow() {
  document.querySelectorAll('.mobi-sim-panel').forEach(function(p) {
    p.remove();
  });
}

function czyToStronaOcen() {
  const tekst = document.body.innerText;
  return tekst.includes('oceny cząstkowe') || tekst.includes('Przełącz na inny widok ocen');
}

function parsujWartoscOceny(tekst, ust) {
  if (!tekst) return null;
  let wyczyszczony = tekst.trim().replace(',', '.');
  if (wyczyszczony === '') return null;

  let modyfikator = 0;
  if (wyczyszczony.endsWith('+')) {
    if (!ust.uzywajPlusMinus) return null;
    modyfikator = ust.wartoscPlusa;
    wyczyszczony = wyczyszczony.slice(0, -1).trim();
  } else if (wyczyszczony.endsWith('-')) {
    if (!ust.uzywajPlusMinus) return null;
    modyfikator = -ust.wartoscMinusa;
    wyczyszczony = wyczyszczony.slice(0, -1).trim();
  }

  const baza = Number(wyczyszczony);
  if (isNaN(baza) || wyczyszczony === '') return null;
  if (baza > 6 || baza < 1) return null;

  const wynik = baza + modyfikator;
  if (wynik < 1 || wynik > 6.5) return null;
  return wynik;
}

function wyciagnijOceneIWage(linkOceny, ust) {
  const spanElement = linkOceny.querySelector('span');
  const calyTekst = spanElement ? spanElement.textContent : linkOceny.textContent;
  const tekst = calyTekst.replace(/\s+/g, ' ');

  if (tekst.includes('Liczona do średniej:')) {
    const poLiczona = tekst.split('Liczona do średniej:').pop().trim().toLowerCase();
    if (!poLiczona.startsWith('tak')) {
      return null;
    }
  }

  let surowaWartosc = '';
  if (tekst.includes('Wartość oceny:')) {
    const poWartosci = tekst.split('Wartość oceny:').pop().trim();
    surowaWartosc = poWartosci.split(' ').shift();
  } else {
    const pierwszyStrong = linkOceny.querySelector('strong');
    if (pierwszyStrong) {
      surowaWartosc = pierwszyStrong.textContent.trim();
    } else if (linkOceny.firstChild) {
      surowaWartosc = linkOceny.firstChild.textContent.trim();
    }
  }

  const wartosc = parsujWartoscOceny(surowaWartosc, ust);
  if (wartosc === null) return null;

  if (!ust.uzywajWag) {
    return { wartosc: wartosc, waga: 1, maPrawdziwaWage: false };
  }

  let waga = null;
  let maPrawdziwaWage = false;
  const sup = linkOceny.querySelector('sup');
  if (sup) {
    const wagaZSup = parseFloat(sup.textContent.trim().replace(',', '.'));
    if (!isNaN(wagaZSup)) {
      waga = wagaZSup;
      maPrawdziwaWage = true;
    }
  }

  if (waga === null && tekst.includes('Waga:')) {
    const poWadze = tekst.split('Waga:').pop().trim();
    const dopasowanieNawiasu = poWadze.match(/\(([0-9.,]+)\)/);
    if (dopasowanieNawiasu) {
      waga = parseFloat(dopasowanieNawiasu.pop().replace(',', '.'));
      maPrawdziwaWage = true;
    } else {
      const bezSlowa = poWadze.replace(/[^0-9.,]/g, ' ').trim();
      const pierwszaLiczba = parseFloat(bezSlowa.replace(',', '.'));
      if (!isNaN(pierwszaLiczba)) {
        waga = pierwszaLiczba;
        maPrawdziwaWage = true;
      }
    }
  }

  if (waga === null) {
    waga = 1;
  }
  if (isNaN(waga) || waga <= 0) return null;

  return { wartosc: wartosc, waga: waga, maPrawdziwaWage: maPrawdziwaWage };
}

function pobierzStylIOceneZProgu(srednia, ust) {
  const s = Number(srednia.toFixed(2));
  if (s >= ust.prog6) return { kolor: '#00897b', ocena: '6', nastepnyProg: null, nastepnaOcena: null };
  if (s >= ust.prog5) return { kolor: '#1b8a2e', ocena: '5', nastepnyProg: ust.prog6, nastepnaOcena: '6' };
  if (s >= ust.prog4) return { kolor: '#1565c0', ocena: '4', nastepnyProg: ust.prog5, nastepnaOcena: '5' };
  if (s >= ust.prog3) return { kolor: '#ef6c00', ocena: '3', nastepnyProg: ust.prog4, nastepnaOcena: '4' };
  if (s >= ust.prog2) return { kolor: '#d84315', ocena: '2', nastepnyProg: ust.prog3, nastepnaOcena: '3' };
  return { kolor: '#b71c1c', ocena: '1', nastepnyProg: ust.prog2, nastepnaOcena: '2' };
}

function obliczPodpowiedzDoWyzszej(sumaWazona, sumaWag, progObj, ust) {
  if (!progObj.nastepnyProg) {
    return 'Maksymalna ocena (6)';
  }
  const cel = progObj.nastepnyProg;
  const doOceny = progObj.nastepnaOcena;
  const kandydaciOcen = [
    { nazwa: '2', val: 2 },
    { nazwa: '3', val: 3 },
    { nazwa: '4', val: 4 },
    { nazwa: '5', val: 5 },
    { nazwa: '6', val: 6 }
  ];

  if (!ust.uzywajWag) {
    for (let i = 0; i < kandydaciOcen.length; i++) {
      const oc = kandydaciOcen[i];
      if (oc.val <= cel) continue;
      const ileOcen = Math.ceil((cel * sumaWag - sumaWazona - 0.0001) / (oc.val - cel));
      if (ileOcen >= 1 && ileOcen <= 5) {
        return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): brakuje ' + ileOcen + '× ocena ' + oc.nazwa;
      }
    }
    return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): potrzeba więcej ocen';
  }

  for (let i = 0; i < kandydaciOcen.length; i++) {
    const oc = kandydaciOcen[i];
    if (oc.val <= cel) continue;
    const potrzebnaWaga = Math.ceil((cel * sumaWag - sumaWazona - 0.0001) / (oc.val - cel));
    if (potrzebnaWaga >= 1 && potrzebnaWaga <= ust.maxWaga) {
      return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): brakuje ' + oc.nazwa + ' (waga ' + potrzebnaWaga + ')';
    }
  }

  const brakPunktow = (cel * sumaWag - sumaWazona).toFixed(1);
  return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): brakuje +' + brakPunktow + ' pkt waż. (powyżej wagi ' + ust.maxWaga + ')';
}

function pobierzZapamietaneWazone() {
  try {
    return JSON.parse(sessionStorage.getItem('mobidziennik_wazone_dane') || '{}');
  } catch (e) {
    return {};
  }
}

function zapiszZapamietaneWazone(mapa) {
  try {
    sessionStorage.setItem('mobidziennik_wazone_dane', JSON.stringify(mapa));
  } catch (e) {}
}

function zbudujListeOcenDoSymulatora(ust) {
  if (!ust.uzywajPlusMinus) {
    return ['6', '5', '4', '3', '2', '1'];
  }
  return [
    '6', '6-',
    '5+', '5', '5-',
    '4+', '4', '4-',
    '3+', '3', '3-',
    '2+', '2', '2-',
    '1+', '1'
  ];
}

function zbudujFormularzSymulatora(nazwaPrzedmiotu, kontenerNadrzedny) {
  let panel = kontenerNadrzedny.querySelector('.mobi-sim-panel');
  if (panel) {
    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    return;
  }

  const ust = pobierzUstawieniaOcen();

  panel = document.createElement('div');
  panel.className = 'mobi-sim-panel';
  panel.style.display = 'flex';
  panel.style.flexWrap = 'wrap';
  panel.style.alignItems = 'center';
  panel.style.gap = '4px';
  panel.style.marginTop = '5px';
  panel.style.padding = '5px';
  panel.style.borderRadius = '6px';
  panel.style.backgroundColor = '#f1f5f9';
  panel.style.border = '1px solid #cbd5e1';

  const selectOcena = document.createElement('select');
  selectOcena.title = 'Wybierz ocenę';
  selectOcena.style.padding = '2px 4px';
  selectOcena.style.fontSize = '11px';

  const dostepneOceny = zbudujListeOcenDoSymulatora(ust);
  dostepneOceny.forEach(function(oc) {
    const opt = document.createElement('option');
    opt.value = oc;
    opt.textContent = 'Ocena: ' + oc;
    if (oc === '5') opt.selected = true;
    selectOcena.appendChild(opt);
  });

  panel.appendChild(selectOcena);

  let selectWaga = null;
  if (ust.uzywajWag) {
    selectWaga = document.createElement('select');
    selectWaga.title = 'Wybierz wagę';
    selectWaga.style.padding = '2px 4px';
    selectWaga.style.fontSize = '11px';

    for (let wg = 1; wg <= ust.maxWaga; wg++) {
      const opt = document.createElement('option');
      opt.value = String(wg);
      opt.textContent = 'Waga: ' + wg;
      if (wg === Math.min(2, ust.maxWaga)) opt.selected = true;
      selectWaga.appendChild(opt);
    }
    panel.appendChild(selectWaga);
  }

  const btnDodaj = document.createElement('button');
  btnDodaj.type = 'button';
  btnDodaj.textContent = 'Dodaj';
  btnDodaj.style.padding = '2px 7px';
  btnDodaj.style.fontSize = '11px';
  btnDodaj.style.fontWeight = 'bold';
  btnDodaj.style.cursor = 'pointer';
  btnDodaj.addEventListener('click', function() {
    const aktualneUst = pobierzUstawieniaOcen();
    const etykieta = selectOcena.value;
    const wartosc = parsujWartoscOceny(etykieta, aktualneUst);
    const waga = aktualneUst.uzywajWag && selectWaga ? Number(selectWaga.value) : 1;
    if (wartosc !== null && waga >= 1) {
      if (!symulowaneOceny[nazwaPrzedmiotu]) {
        symulowaneOceny[nazwaPrzedmiotu] = [];
      }
      symulowaneOceny[nazwaPrzedmiotu].push({
        etykieta: etykieta,
        wartosc: wartosc,
        waga: waga
      });
      uruchomWszystko();
    }
  });

  const btnResetPrzedmiotu = document.createElement('button');
  btnResetPrzedmiotu.type = 'button';
  btnResetPrzedmiotu.className = 'mobi-sim-reset-btn';
  btnResetPrzedmiotu.textContent = 'Reset';
  btnResetPrzedmiotu.title = 'Usuń dodane próbne oceny dla tego przedmiotu';
  btnResetPrzedmiotu.style.setProperty('padding', '2px 7px', 'important');
  btnResetPrzedmiotu.style.setProperty('font-size', '11px', 'important');
  btnResetPrzedmiotu.style.setProperty('font-weight', 'bold', 'important');
  btnResetPrzedmiotu.style.setProperty('cursor', 'pointer', 'important');
  btnResetPrzedmiotu.style.setProperty('background-color', '#c62828', 'important');
  btnResetPrzedmiotu.style.setProperty('color', '#ffffff', 'important');
  btnResetPrzedmiotu.style.setProperty('border', '1px solid #b71c1c', 'important');
  btnResetPrzedmiotu.style.setProperty('border-radius', '4px', 'important');
  btnResetPrzedmiotu.addEventListener('click', function() {
    delete symulowaneOceny[nazwaPrzedmiotu];
    uruchomWszystko();
  });

  panel.appendChild(btnDodaj);
  panel.appendChild(btnResetPrzedmiotu);
  kontenerNadrzedny.appendChild(panel);
}

function dodajFiltrPustychPrzedmiotow(tabelaGlowna) {
  if (!tabelaGlowna || document.getElementById('mobi-filtr-puste-box')) return;

  const pasek = document.createElement('div');
  pasek.id = 'mobi-filtr-puste-box';
  pasek.style.margin = '8px 0';
  pasek.style.display = 'flex';
  pasek.style.alignItems = 'center';
  pasek.style.gap = '8px';
  pasek.style.fontSize = '13px';
  pasek.style.fontWeight = 'bold';

  const label = document.createElement('label');
  label.style.cursor = 'pointer';
  label.style.display = 'inline-flex';
  label.style.alignItems = 'center';
  label.style.gap = '6px';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = 'mobi-ukryj-puste-cb';
  checkbox.checked = localStorage.getItem('mobidziennik_ukryj_puste') === '1';

  function zastosujFiltr() {
    const ukryj = checkbox.checked;
    localStorage.setItem('mobidziennik_ukryj_puste', ukryj ? '1' : '0');
    const wiersze = tabelaGlowna.querySelectorAll('tr');
    wiersze.forEach(function(tr, idx) {
      if (idx === 0) return;
      if (tr.classList.contains('wiersz-srednia-ogolna')) return;
      if (tr.querySelector('table')) return;
      const maOceny = tr.querySelectorAll('a.info').length > 0;
      if (!maOceny) {
        tr.style.display = ukryj ? 'none' : '';
      }
    });
  }

  checkbox.addEventListener('change', zastosujFiltr);

  label.appendChild(checkbox);
  label.appendChild(document.createTextNode('Ukryj przedmioty bez ocen'));
  pasek.appendChild(label);
  tabelaGlowna.parentNode.insertBefore(pasek, tabelaGlowna);

  zastosujFiltr();
}

function uruchomWszystko() {
  dodajPrzyciskMotywu();
  dodajPrzyciskUstawien();
  przyciemnijGorneElementy();
  obsluzPlanLekcji();
  obsluzFrekwencje();

  if (!czyToStronaOcen()) {
    document.documentElement.classList.remove('mobi-strona-ocen');
    return;
  }

  const ust = pobierzUstawieniaOcen();
  document.documentElement.classList.add('mobi-strona-ocen');
  pokazWagiNadOcenami();
  const wiersze = document.querySelectorAll('table tr');
  if (wiersze.length === 0) return;

  let sumaSrednich = 0;
  let iloscPrzedmiotow = 0;
  let tabelaGlowna = null;
  const zapamietaneDane = pobierzZapamietaneWazone();
  let zaktualizowanoMape = false;

  wiersze.forEach(function(wiersz) {
    if (wiersz.querySelector('table')) return;
    if (wiersz.classList.contains('wiersz-srednia-ogolna')) return;

    const linkiOcen = wiersz.querySelectorAll('a.info');
    if (linkiOcen.length === 0) return;

    if (!tabelaGlowna) tabelaGlowna = wiersz.closest('table');

    const pierwszaKomorka = wiersz.querySelector('td, th');
    if (!pierwszaKomorka) return;

    const klonKomorki = pierwszaKomorka.cloneNode(true);
    klonKomorki.querySelectorAll('.mojasrednia-plakietka, .mobi-sim-panel, .mobi-sim-chips, .mobi-next-grade-hint').forEach(function(el) {
      el.remove();
    });
    const nazwaPrzedmiotu = klonKomorki.textContent.trim().toLowerCase();

    let sumaWazona = 0;
    let sumaWag = 0;
    let wykrytoWagi = false;

    linkiOcen.forEach(function(link) {
      const dane = wyciagnijOceneIWage(link, ust);
      if (dane) {
        sumaWazona += dane.wartosc * dane.waga;
        sumaWag += dane.waga;
        if (dane.maPrawdziwaWage) wykrytoWagi = true;
      }
    });

    if (sumaWag > 0) {
      if (ust.uzywajWag) {
        if (wykrytoWagi) {
          zapamietaneDane[nazwaPrzedmiotu] = { sumaWazona: sumaWazona, sumaWag: sumaWag };
          zaktualizowanoMape = true;
        } else if (zapamietaneDane[nazwaPrzedmiotu]) {
          sumaWazona = zapamietaneDane[nazwaPrzedmiotu].sumaWazona;
          sumaWag = zapamietaneDane[nazwaPrzedmiotu].sumaWag;
          wykrytoWagi = true;
        }
      }

      const listaProbnych = symulowaneOceny[nazwaPrzedmiotu] || [];
      listaProbnych.forEach(function(probna) {
        const w = ust.uzywajWag ? probna.waga : 1;
        sumaWazona += probna.wartosc * w;
        sumaWag += w;
      });

      const srednia = sumaWazona / sumaWag;
      const etykieta = (ust.uzywajWag && wykrytoWagi) ? 'Średnia ważona: ' : 'Średnia: ';
      sumaSrednich += srednia;
      iloscPrzedmiotow++;

      const prog = pobierzStylIOceneZProgu(srednia, ust);

      let kontener = pierwszaKomorka.querySelector('.mojasrednia-plakietka');
      if (!kontener) {
        kontener = document.createElement('div');
        kontener.className = 'mojasrednia-plakietka';
        kontener.style.marginTop = '5px';
        kontener.style.display = 'flex';
        kontener.style.flexWrap = 'wrap';
        kontener.style.alignItems = 'center';
        kontener.style.gap = '5px';
        pierwszaKomorka.appendChild(kontener);
      }

      const plakietka = document.createElement('span');
      plakietka.className = 'mojasrednia-badge';
      plakietka.style.setProperty('display', 'inline-block', 'important');
      plakietka.style.setProperty('padding', '3px 9px', 'important');
      plakietka.style.setProperty('border-radius', '6px', 'important');
      plakietka.style.setProperty('background-color', prog.kolor, 'important');
      plakietka.style.setProperty('color', '#ffffff', 'important');
      plakietka.style.setProperty('font-weight', 'bold', 'important');
      plakietka.style.setProperty('font-size', '12px', 'important');
      plakietka.textContent = etykieta + srednia.toFixed(2) + ' (' + prog.ocena + ')';

      const btnSymuluj = document.createElement('button');
      btnSymuluj.type = 'button';
      btnSymuluj.textContent = '+ Symuluj';
      btnSymuluj.style.padding = '2px 7px';
      btnSymuluj.style.fontSize = '11px';
      btnSymuluj.style.borderRadius = '5px';
      btnSymuluj.style.cursor = 'pointer';
      btnSymuluj.style.border = '1px solid #94a3b8';
      btnSymuluj.style.backgroundColor = 'transparent';
      btnSymuluj.addEventListener('click', function() {
        zbudujFormularzSymulatora(nazwaPrzedmiotu, pierwszaKomorka);
      });

      kontener.innerHTML = '';
      kontener.appendChild(plakietka);
      kontener.appendChild(btnSymuluj);

      let podpowiedzEl = pierwszaKomorka.querySelector('.mobi-next-grade-hint');
      if (!podpowiedzEl) {
        podpowiedzEl = document.createElement('div');
        podpowiedzEl.className = 'mobi-next-grade-hint';
        podpowiedzEl.style.fontSize = '11px';
        podpowiedzEl.style.marginTop = '3px';
        podpowiedzEl.style.color = '#64748b';
        pierwszaKomorka.appendChild(podpowiedzEl);
      }
      podpowiedzEl.textContent = obliczPodpowiedzDoWyzszej(sumaWazona, sumaWag, prog, ust);

      let kontenerChipow = pierwszaKomorka.querySelector('.mobi-sim-chips');
      if (listaProbnych.length > 0) {
        if (!kontenerChipow) {
          kontenerChipow = document.createElement('div');
          kontenerChipow.className = 'mobi-sim-chips';
          kontenerChipow.style.marginTop = '4px';
          kontenerChipow.style.display = 'flex';
          kontenerChipow.style.flexWrap = 'wrap';
          kontenerChipow.style.gap = '4px';
          pierwszaKomorka.appendChild(kontenerChipow);
        }
        kontenerChipow.innerHTML = '';
        listaProbnych.forEach(function(probna, idx) {
          const chip = document.createElement('span');
          chip.className = 'mobi-sim-chip';
          chip.title = 'Kliknij, aby usunąć próbną ocenę';
          chip.style.setProperty('display', 'inline-block', 'important');
          chip.style.setProperty('padding', '1px 6px', 'important');
          chip.style.setProperty('border-radius', '4px', 'important');
          chip.style.setProperty('background-color', '#7c3aed', 'important');
          chip.style.setProperty('color', '#ffffff', 'important');
          chip.style.setProperty('font-size', '11px', 'important');
          chip.style.setProperty('font-weight', 'bold', 'important');
          chip.style.setProperty('cursor', 'pointer', 'important');
          chip.textContent = ust.uzywajWag
            ? '+' + probna.etykieta + ' (w.' + probna.waga + ') ×'
            : '+' + probna.etykieta + ' ×';
          chip.addEventListener('click', function() {
            symulowaneOceny[nazwaPrzedmiotu].splice(idx, 1);
            uruchomWszystko();
          });
          kontenerChipow.appendChild(chip);
        });
      } else if (kontenerChipow) {
        kontenerChipow.remove();
      }
    }
  });

  if (zaktualizowanoMape) {
    zapiszZapamietaneWazone(zapamietaneDane);
  }

  if (tabelaGlowna) {
    dodajFiltrPustychPrzedmiotow(tabelaGlowna);
  }

  if (tabelaGlowna && iloscPrzedmiotow > 0) {
    const sredniaOgolnaLiczba = sumaSrednich / iloscPrzedmiotow;
    const sredniaOgolna = sredniaOgolnaLiczba.toFixed(2);
    const czyJestPasek = Number(sredniaOgolna) >= ust.prog5;

    const tbody = tabelaGlowna.querySelector('tbody') || tabelaGlowna;
    const pierwszyWiersz = tabelaGlowna.querySelector('tr');
    const liczbaKolumn = pierwszyWiersz ? pierwszyWiersz.children.length : 2;

    let trPodsumowanie = tabelaGlowna.querySelector('.wiersz-srednia-ogolna');
    if (!trPodsumowanie) {
      trPodsumowanie = document.createElement('tr');
      trPodsumowanie.className = 'wiersz-srednia-ogolna';
      tbody.appendChild(trPodsumowanie);
    }

    const komorkaPodsumowania = document.createElement('td');
    komorkaPodsumowania.colSpan = liczbaKolumn;
    komorkaPodsumowania.style.setProperty('text-align', 'center', 'important');
    komorkaPodsumowania.style.setProperty('padding', '14px', 'important');
    komorkaPodsumowania.style.setProperty('font-size', '15px', 'important');
    komorkaPodsumowania.style.setProperty('font-weight', 'bold', 'important');
    komorkaPodsumowania.style.setProperty('color', '#ffffff', 'important');

    if (czyJestPasek) {
      komorkaPodsumowania.style.setProperty('background-color', '#1b8a2e', 'important');
      komorkaPodsumowania.textContent = 'Średnia ogólna: ' + sredniaOgolna + ' (jest pasek!) ';
    } else {
      const brakujeDoPaska = (ust.prog5 - Number(sredniaOgolna)).toFixed(2);
      komorkaPodsumowania.style.setProperty('background-color', '#c62828', 'important');
      komorkaPodsumowania.textContent = 'Średnia ogólna: ' + sredniaOgolna + ' (brakuje ' + brakujeDoPaska + ' do paska) ';
    }

    const czySaProbne = Object.keys(symulowaneOceny).some(function(k) {
      return symulowaneOceny[k] && symulowaneOceny[k].length > 0;
    });

    if (czySaProbne) {
      const btnReset = document.createElement('button');
      btnReset.type = 'button';
      btnReset.textContent = 'Wyczyść symulację';
      btnReset.style.setProperty('margin-left', '12px', 'important');
      btnReset.style.setProperty('padding', '4px 10px', 'important');
      btnReset.style.setProperty('font-size', '12px', 'important');
      btnReset.style.setProperty('cursor', 'pointer', 'important');
      btnReset.style.setProperty('background-color', 'rgba(0,0,0,0.35)', 'important');
      btnReset.style.setProperty('color', '#ffffff', 'important');
      btnReset.style.setProperty('border', '1px solid rgba(255,255,255,0.5)', 'important');
      btnReset.addEventListener('click', function() {
        Object.keys(symulowaneOceny).forEach(function(k) {
          delete symulowaneOceny[k];
        });
        uruchomWszystko();
      });
      komorkaPodsumowania.appendChild(btnReset);
    }

    trPodsumowanie.innerHTML = '';
    trPodsumowanie.appendChild(komorkaPodsumowania);
  }
}

uruchomWszystko();
let timerOdswiezania = null;
const obserwator = new MutationObserver(function() {
  clearTimeout(timerOdswiezania);
  timerOdswiezania = setTimeout(uruchomWszystko, 250);
});
obserwator.observe(document.body, { childList: true, subtree: true });


// ==========================================
// 5. MODUŁ WAG NAD OCENAMI (W WIDOKU OCEN)
// ==========================================
function wstrzyknijStyleWagNadOcenami() {
  if (document.getElementById('mobi-wagi-nad-ocenami-css')) return;

  const st = document.createElement('style');
  st.id = 'mobi-wagi-nad-ocenami-css';
  st.textContent = `
    html.mobi-strona-ocen a.info {
      position: relative !important;
      margin-top: 14px !important;
    }

    html.mobi-strona-ocen .mobi-waga-nad-ocena {
      position: absolute !important;
      top: -12px !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      background-color: #1e293b !important;
      color: #f8fafc !important;
      border: 1px solid #475569 !important;
      border-radius: 4px !important;
      padding: 0 3px !important;
      font-size: 9px !important;
      line-height: 11px !important;
      font-weight: bold !important;
      white-space: nowrap !important;
      pointer-events: none !important;
      z-index: 5 !important;
    }

    html.mobi-dark-mode.mobi-strona-ocen .mobi-waga-nad-ocena {
      background-color: #334155 !important;
      color: #93c5fd !important;
      border-color: #64748b !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);
}

function pobierzWageZLinku(link) {
  const spanElement = link.querySelector('span');
  const calyTekst = spanElement ? spanElement.textContent : link.textContent;
  const tekst = (calyTekst || '').replace(/\s+/g, ' ');

  const sup = link.querySelector('sup');
  if (sup) {
    const w = parseFloat(sup.textContent.trim().replace(',', '.'));
    if (!isNaN(w) && w > 0) return w;
  }

  if (tekst.includes('Waga:')) {
    const poWadze = tekst.split('Waga:').pop().trim();
    const nawias = poWadze.match(/\(([0-9.,]+)\)/);
    if (nawias) {
      const w = parseFloat(nawias.pop().replace(',', '.'));
      if (!isNaN(w) && w > 0) return w;
    } else {
      const bezSlowa = poWadze.replace(/[^0-9.,]/g, ' ').trim();
      const w = parseFloat(bezSlowa.replace(',', '.'));
      if (!isNaN(w) && w > 0) return w;
    }
  }

  // Gdy w tekście lub tytule brak jawnej wagi, w MobiDzienniku domyślnie to waga 1
  return 1;
}

function pokazWagiNadOcenami() {
  if (!czyToStronaOcen()) return;
  const ust = pobierzUstawieniaOcen();
  wstrzyknijStyleWagNadOcenami();

  document.querySelectorAll('a.info').forEach(function(link) {
    let etykieta = link.querySelector('.mobi-waga-nad-ocena');

    if (!ust.uzywajWag) {
      if (etykieta) etykieta.remove();
      return;
    }

    const waga = pobierzWageZLinku(link);
    if (!etykieta) {
      etykieta = document.createElement('span');
      etykieta.className = 'mobi-waga-nad-ocena';
      link.appendChild(etykieta);
    }
    etykieta.textContent = 'w.' + waga;
  });
}
