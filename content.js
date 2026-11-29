// ==========================================
// 1. MODUŁ TRYBU CIEMNEGO (DARK MODE)
// ==========================================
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

    html.mobi-dark-mode div:not([style*="background-color"]):not(.mojasrednia-badge):not(.mobi-sim-panel):not(.mobi-frekwencja-box),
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

    html.mobi-dark-mode tr.komorka_biala td,
    html.mobi-dark-mode tr:nth-child(even) td {
      background-color: #1c1c1c !important;
    }
    html.mobi-dark-mode tr.komorka_kolor td,
    html.mobi-dark-mode tr:nth-child(odd) td {
      background-color: #141414 !important;
    }

    /* Plan lekcji: kolumna z numerem lekcji i godzinami po lewej stronie */
    html.mobi-dark-mode table td:first-child,
    html.mobi-dark-mode table th:first-child,
    html.mobi-dark-mode .dzwonek,
    html.mobi-dark-mode .godzina,
    html.mobi-dark-mode td[style*="background"] {
      background-color: #1b1f26 !important;
      color: #e2e8f0 !important;
    }

    /* Kalendarz (FullCalendar / jQuery UI): nagłówki dni tygodnia i przyciski */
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
    html.mobi-dark-mode button:not(.mobi-sim-reset-btn),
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

    html.mobi-dark-mode button:not(.mobi-sim-reset-btn):hover,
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
    if (el.id === 'mobi-dark-toggle-btn') return;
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
  przycisk.textContent = czyCiemny ? '☀️ Tryb jasny' : '🌙 Tryb ciemny';
}

function dodajPrzyciskMotywu() {
  if (document.getElementById('mobi-dark-toggle-btn')) return;

  const przycisk = document.createElement('button');
  przycisk.id = 'mobi-dark-toggle-btn';
  przycisk.type = 'button';
  przycisk.style.position = 'fixed';
  przycisk.style.top = '8px';
  przycisk.style.right = '18px';
  przycisk.style.zIndex = '999999';
  przycisk.style.padding = '5px 12px';
  przycisk.style.borderRadius = '20px';
  przycisk.style.border = '1px solid rgba(255,255,255,0.35)';
  przycisk.style.backgroundColor = 'rgba(0, 0, 0, 0.45)';
  przycisk.style.color = '#ffffff';
  przycisk.style.fontSize = '12px';
  przycisk.style.fontWeight = 'bold';
  przycisk.style.cursor = 'pointer';
  przycisk.style.boxShadow = '0 2px 6px rgba(0,0,0,0.4)';

  zaktualizujWygladPrzycisku(przycisk);

  przycisk.addEventListener('click', function() {
    const html = document.documentElement;
    html.classList.toggle('mobi-dark-mode');
    const czyCiemny = html.classList.contains('mobi-dark-mode');
    localStorage.setItem('mobidziennik_dark_mode', czyCiemny ? '1' : '0');
    zaktualizujWygladPrzycisku(przycisk);
    przyciemnijGorneElementy();
  });

  document.body.appendChild(przycisk);
}

if (localStorage.getItem('mobidziennik_dark_mode') === '1') {
  document.documentElement.classList.add('mobi-dark-mode');
}
wstrzyknijStyleCiemnegoMotywu();
dodajPrzyciskMotywu();
przyciemnijGorneElementy();


// ==========================================
// 2. MODUŁ FREKWENCJI (PROCENTY + ZAPAS LEKCJI)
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
}
// ==========================================
// 3. MODUŁ KALKULATORA I SYMULATORA OCEN
// ==========================================
const symulowaneOceny = {};
function czyToStronaOcen() {
const tekst = document.body.innerText;
return tekst.includes('oceny cząstkowe') || tekst.includes('Przełącz na inny widok ocen');
}
function parsujWartoscOceny(tekst) {
if (!tekst) return null;
const wyczyszczony = tekst.trim().replace(',', '.');
const wartosc = Number(wyczyszczony);
if (isNaN(wartosc) || wyczyszczony === '') return null;
if (wartosc > 6 || wartosc < 1) return null;
return wartosc;
}
function wyciagnijOceneIWage(linkOceny) {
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
const wartosc = parsujWartoscOceny(surowaWartosc);
if (wartosc === null) return null;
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
function pobierzStylIOceneZProgu(srednia) {
const s = Number(srednia.toFixed(2));
if (s >= 5.55) return { kolor: '#00897b', ocena: '6', nastepnyProg: null, nastepnaOcena: null };
if (s >= 4.75) return { kolor: '#1b8a2e', ocena: '5', nastepnyProg: 5.55, nastepnaOcena: '6' };
if (s >= 3.75) return { kolor: '#1565c0', ocena: '4', nastepnyProg: 4.75, nastepnaOcena: '5' };
if (s >= 2.75) return { kolor: '#ef6c00', ocena: '3', nastepnyProg: 3.75, nastepnaOcena: '4' };
if (s >= 1.75) return { kolor: '#d84315', ocena: '2', nastepnyProg: 2.75, nastepnaOcena: '3' };
return { kolor: '#b71c1c', ocena: '1', nastepnyProg: 1.75, nastepnaOcena: '2' };
}
// Oblicza, jaka ocena (tylko pełne oceny 1-6) i z jaką wagą (max waga 4) jest potrzebna do wyższego progu
function obliczPodpowiedzDoWyzszej(sumaWazona, sumaWag, progObj) {
if (!progObj.nastepnyProg) {
return 'Maksymalna ocena (6)';
}
const cel = progObj.nastepnyProg;
const doOceny = progObj.nastepnaOcena;
const kandydaciOcen = new Array(
{ nazwa: '2', val: 2 },
{ nazwa: '3', val: 3 },
{ nazwa: '4', val: 4 },
{ nazwa: '5', val: 5 },
{ nazwa: '6', val: 6 }
);
for (let i = 0; i < kandydaciOcen.length; i++) {
const oc = kandydaciOcen.at(i);
if (oc.val <= cel) continue;
const potrzebnaWaga = Math.ceil((cel * sumaWag - sumaWazona - 0.0001) / (oc.val - cel));
if (potrzebnaWaga >= 1 && potrzebnaWaga <= 4) {
return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): brakuje ' + oc.nazwa + ' (waga ' + potrzebnaWaga + ')';
}
}
const brakPunktow = (cel * sumaWag - sumaWazona).toFixed(1);
return 'Do ' + doOceny + ' (' + cel.toFixed(2) + '): brakuje +' + brakPunktow + ' pkt waż. (powyżej wagi 4)';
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
function zbudujFormularzSymulatora(nazwaPrzedmiotu, kontenerNadrzedny) {
let panel = kontenerNadrzedny.querySelector('.mobi-sim-panel');
if (panel) {
panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
return;
}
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
selectOcena.title = 'Wybierz ocenę (1-6)';
selectOcena.style.padding = '2px 4px';
selectOcena.style.fontSize = '11px';
const dostepneOceny = new Array('6', '5', '4', '3', '2', '1');
dostepneOceny.forEach(function(oc) {
const opt = document.createElement('option');
opt.value = oc;
opt.textContent = 'Ocena: ' + oc;
if (oc === '5') opt.selected = true;
selectOcena.appendChild(opt);
});
const selectWaga = document.createElement('select');
selectWaga.title = 'Wybierz wagę (1-4)';
selectWaga.style.padding = '2px 4px';
selectWaga.style.fontSize = '11px';
const dostepneWagi = new Array(1, 2, 3, 4);
dostepneWagi.forEach(function(wg) {
const opt = document.createElement('option');
opt.value = String(wg);
opt.textContent = 'Waga: ' + wg;
if (wg === 2) opt.selected = true;
selectWaga.appendChild(opt);
});
const btnDodaj = document.createElement('button');
btnDodaj.type = 'button';
btnDodaj.textContent = 'Dodaj';
btnDodaj.style.padding = '2px 7px';
btnDodaj.style.fontSize = '11px';
btnDodaj.style.fontWeight = 'bold';
btnDodaj.style.cursor = 'pointer';
btnDodaj.addEventListener('click', function() {
const etykieta = selectOcena.value;
const wartosc = parsujWartoscOceny(etykieta);
const waga = Number(selectWaga.value);
if (wartosc !== null && waga >= 1 && waga <= 4) {
if (!symulowaneOceny[nazwaPrzedmiotu]) {
symulowaneOceny[nazwaPrzedmiotu] = new Array();
}
symulowaneOceny[nazwaPrzedmiotu].push({
etykieta: etykieta,
wartosc: wartosc,
waga: waga
});
uruchomKalkulator();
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
uruchomKalkulator();
});
panel.appendChild(selectOcena);
panel.appendChild(selectWaga);
panel.appendChild(btnDodaj);
panel.appendChild(btnResetPrzedmiotu);
kontenerNadrzedny.appendChild(panel);
}
function uruchomKalkulator() {
dodajPrzyciskMotywu();
przyciemnijGorneElementy();
obsluzFrekwencje();
if (!czyToStronaOcen()) {
document.documentElement.classList.remove('mobi-strona-ocen');
return;
}
document.documentElement.classList.add('mobi-strona-ocen');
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
const dane = wyciagnijOceneIWage(link);
if (dane) {
sumaWazona += dane.wartosc * dane.waga;
sumaWag += dane.waga;
if (dane.maPrawdziwaWage) wykrytoWagi = true;
}
});
if (sumaWag > 0) {
if (wykrytoWagi) {
zapamietaneDane[nazwaPrzedmiotu] = { sumaWazona: sumaWazona, sumaWag: sumaWag };
zaktualizowanoMape = true;
} else if (zapamietaneDane[nazwaPrzedmiotu]) {
sumaWazona = zapamietaneDane[nazwaPrzedmiotu].sumaWazona;
sumaWag = zapamietaneDane[nazwaPrzedmiotu].sumaWag;
wykrytoWagi = true;
}
const listaProbnych = symulowaneOceny[nazwaPrzedmiotu] || new Array();
listaProbnych.forEach(function(probna) {
sumaWazona += probna.wartosc * probna.waga;
sumaWag += probna.waga;
});
const srednia = sumaWazona / sumaWag;
const etykieta = wykrytoWagi ? 'Średnia ważona: ' : 'Średnia: ';
sumaSrednich += srednia;
iloscPrzedmiotow++;
const prog = pobierzStylIOceneZProgu(srednia);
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
podpowiedzEl.textContent = obliczPodpowiedzDoWyzszej(sumaWazona, sumaWag, prog);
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
chip.textContent = '+' + probna.etykieta + ' (w.' + probna.waga + ') ×';
chip.addEventListener('click', function() {
symulowaneOceny[nazwaPrzedmiotu].splice(idx, 1);
uruchomKalkulator();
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
if (tabelaGlowna && iloscPrzedmiotow > 0) {
const sredniaOgolnaLiczba = sumaSrednich / iloscPrzedmiotow;
const sredniaOgolna = sredniaOgolnaLiczba.toFixed(2);
const czyJestPasek = Number(sredniaOgolna) >= 4.75;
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
const brakujeDoPaska = (4.75 - Number(sredniaOgolna)).toFixed(2);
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
uruchomKalkulator();
});
komorkaPodsumowania.appendChild(btnReset);
}
trPodsumowanie.innerHTML = '';
trPodsumowanie.appendChild(komorkaPodsumowania);
}
}
uruchomKalkulator();
let timerOdswiezania = null;
const obserwator = new MutationObserver(function() {
clearTimeout(timerOdswiezania);
timerOdswiezania = setTimeout(uruchomKalkulator, 200);
});
obserwator.observe(document.body, { childList: true, subtree: true });