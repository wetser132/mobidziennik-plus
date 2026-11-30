// Podświetla bieżący dzień w kalendarzu (np. kalendarz sprawdzianów) w trybie jasnym i ciemnym
(function() {
  const MIESIACE = {
    'styczeń': 0, 'stycznia': 0, 'luty': 1, 'lutego': 1, 'marzec': 2, 'marca': 2,
    'kwiecień': 3, 'kwietnia': 3, 'maj': 4, 'maja': 4, 'czerwiec': 5, 'czerwca': 5,
    'lipiec': 6, 'lipca': 6, 'sierpień': 7, 'sierpnia': 7, 'wrzesień': 8, 'września': 8,
    'październik': 9, 'października': 9, 'listopad': 10, 'listopada': 10,
    'grudzień': 11, 'grudnia': 11
  };

  // Natywne klasy używane przez popularne kalendarze (FullCalendar, jQuery UI itp.)
  const NATYWNE_SELEKTORY = '.fc-today, .ui-datepicker-today, td.today, td.dzisiaj, td.dzis, .kalendarz_dzisiaj, .calendar-today';

  function wstrzyknijCss() {
    if (document.getElementById('mobi-dzis-kalendarz-css')) return;
    const st = document.createElement('style');
    st.id = 'mobi-dzis-kalendarz-css';
    st.textContent = `
      .mobi-dzis-kalendarz {
        background-color: #fff3b0 !important;
        outline: 2px solid #f59e0b !important;
        outline-offset: -2px !important;
      }
      html.mobi-dark-mode .mobi-dzis-kalendarz,
      html.mobi-dark-mode td.mobi-dzis-kalendarz {
        background: #3b2f0b !important;
        background-color: #3b2f0b !important;
        background-image: none !important;
        outline: 2px solid #fbbf24 !important;
        outline-offset: -2px !important;
        color: #fde68a !important;
      }
    `;
    (document.head || document.documentElement).appendChild(st);
  }

  function czyStronaZKalendarzem() {
    const url = window.location.href.toLowerCase();
    return url.includes('sprawdzian') || url.includes('kalendarz') || url.includes('terminarz');
  }

  function miesiacRokNaStronie() {
    const kandydaci = document.querySelectorAll('h1, h2, h3, h4, caption, th, td, div, span, b, strong');
    const re = /(styczeń|stycznia|luty|lutego|marzec|marca|kwiecień|kwietnia|maj|maja|czerwiec|czerwca|lipiec|lipca|sierpień|sierpnia|wrzesień|września|październik|października|listopad|listopada|grudzień|grudnia)\s+(\d{4})/i;
    for (let i = 0; i < kandydaci.length; i++) {
      const el = kandydaci[i];
      if (el.children.length > 3) continue;
      const txt = (el.textContent || '').trim();
      if (txt.length > 40) continue;
      const m = txt.match(re);
      if (m) return { miesiac: MIESIACE[m[1].toLowerCase()], rok: parseInt(m[2], 10) };
    }
    return null;
  }

  function numerDniaKomorki(td) {
    const wiersze = (td.innerText || '').split('\n');
    const pierwsza = (wiersze[0] || '').trim();
    let m = pierwsza.match(/^(\d{1,2})\.?$/);
    if (m) return parseInt(m[1], 10);
    const dziecko = td.firstElementChild;
    if (dziecko) {
      m = (dziecko.textContent || '').trim().match(/^(\d{1,2})\.?$/);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  }

  function wyczysc() {
    document.querySelectorAll('.mobi-dzis-kalendarz').forEach(function(el) {
      el.classList.remove('mobi-dzis-kalendarz');
    });
  }

  function podswietlDzisiaj() {
    wstrzyknijCss();
    if (!czyStronaZKalendarzem()) return;

    const teraz = new Date();
    const dzis = teraz.getDate();

    // Jeśli kalendarz pokazuje inny miesiąc niż bieżący, niczego nie zaznaczamy
    const mr = miesiacRokNaStronie();
    if (mr && (mr.miesiac !== teraz.getMonth() || mr.rok !== teraz.getFullYear())) {
      wyczysc();
      return;
    }

    // 1) Natywne oznaczenie "dzisiaj", jeśli kalendarz je ma
    const natywne = document.querySelectorAll(NATYWNE_SELEKTORY);
    if (natywne.length > 0) {
      natywne.forEach(function(el) { el.classList.add('mobi-dzis-kalendarz'); });
      return;
    }

    // 2) Szukanie komórki z numerem dzisiejszego dnia w największej tabeli kalendarza
    let najlepsza = null;
    document.querySelectorAll('table').forEach(function(tabela) {
      if (tabela.querySelector('table')) return;
      const komorki = Array.from(tabela.querySelectorAll('td'))
        .filter(function(td) { return numerDniaKomorki(td) !== null; });
      if (komorki.length >= 20 && (!najlepsza || komorki.length > najlepsza.length)) {
        najlepsza = komorki;
      }
    });
    if (!najlepsza) return;

    const trafienia = najlepsza.filter(function(td) { return numerDniaKomorki(td) === dzis; });
    if (trafienia.length === 0) return;

    // Dni z sąsiednich miesięcy w skrajnych tygodniach: początek miesiąca -> pierwsze trafienie, koniec -> ostatnie
    let wybrana = trafienia[0];
    if (dzis >= 22) wybrana = trafienia[trafienia.length - 1];

    wyczysc();
    wybrana.classList.add('mobi-dzis-kalendarz');
  }

  podswietlDzisiaj();
  setInterval(podswietlDzisiaj, 600);
})();
