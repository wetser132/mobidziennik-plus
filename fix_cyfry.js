// Samodzielny moduł naprawiający białe kwadraty przy numerach lekcji (1-15) i godzinach po lewej (działa na PC i mobile)
(function() {
  function wstrzyknijCssOsi() {
    if (document.getElementById('mobi-fix-cyfry-css')) return;
    const st = document.createElement('style');
    st.id = 'mobi-fix-cyfry-css';
    st.textContent = `
      html.mobi-dark-mode .mobi-lewa-numer,
      html.mobi-dark-mode .mobi-lewa-godzina,
      html.mobi-dark-mode .mobi-lewa-os-kontener {
        background: #161616 !important;
        background-color: #161616 !important;
        background-image: none !important;
        box-shadow: none !important;
        border: none !important;
      }
      html.mobi-dark-mode .mobi-lewa-numer {
        color: #ffffff !important;
        font-weight: bold !important;
      }
      html.mobi-dark-mode .mobi-lewa-godzina {
        color: #cbd5e1 !important;
      }
    `;
    (document.head || document.documentElement).appendChild(st);
  }

  function znajdzLewaKrawedzPoniedzialku() {
    const kandydaci = document.querySelectorAll('div, th, td, span, b, strong');
    for (let i = 0; i < kandydaci.length; i++) {
      const el = kandydaci[i];
      if (el.children.length > 3) continue;
      const txt = (el.textContent || '').trim().toLowerCase();
      if (txt === 'poniedziałek') {
        const r = el.getBoundingClientRect();
        if (r.width > 30 && r.height > 8) return r.left + 10;
      }
    }
    return 140;
  }

  function naprawCyfryPoLewej() {
    wstrzyknijCssOsi();
    const czyCiemny = document.documentElement.classList.contains('mobi-dark-mode');
    const url = window.location.href.toLowerCase();
    const bodyTxt = document.body ? document.body.innerText : '';
    if (!url.includes('planlekcji') && !url.includes('plan_lekcji') && !bodyTxt.includes('Drukuj plan ucznia')) {
      return;
    }

    const granicaX = znajdzLewaKrawedzPoniedzialku();
    const wszystkie = document.querySelectorAll('div, span, td, th, b, strong, p, font, a');

    wszystkie.forEach(function(el) {
      if (el.id && el.id.startsWith('mobi-')) return;
      if (el.closest('#mobi-bottom-toolbar') || el.closest('#mobi-settings-overlay')) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0 || rect.left > granicaX || rect.width > 110 || rect.top < 100) return;

      const txt = el.textContent ? el.textContent.trim() : '';
      if (!txt || txt.length > 15) return;

      const czyNumer = /^\d{1,2}$/.test(txt) && parseInt(txt, 10) >= 1 && parseInt(txt, 10) <= 16;
      const czyGodzina = /^\d{1,2}[:.]\d{2}$/.test(txt);

      if (!czyNumer && !czyGodzina) return;

      if (czyCiemny) {
        el.classList.add(czyNumer ? 'mobi-lewa-numer' : 'mobi-lewa-godzina');
        el.style.setProperty('background', '#161616', 'important');
        el.style.setProperty('background-color', '#161616', 'important');
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('box-shadow', 'none', 'important');
        el.style.setProperty('border', 'none', 'important');
        el.style.setProperty('color', czyNumer ? '#ffffff' : '#cbd5e1', 'important');

        let p = el.parentElement;
        for (let k = 0; k < 3 && p && p !== document.body; k++) {
          const pRect = p.getBoundingClientRect();
          if (pRect.width > 0 && pRect.width < 110 && pRect.height < 80) {
            p.classList.add('mobi-lewa-os-kontener');
            p.style.setProperty('background', '#161616', 'important');
            p.style.setProperty('background-color', '#161616', 'important');
            p.style.setProperty('background-image', 'none', 'important');
            p.style.setProperty('box-shadow', 'none', 'important');
            p.style.setProperty('border', 'none', 'important');
          }
          p = p.parentElement;
        }
      } else {
        el.classList.remove('mobi-lewa-numer', 'mobi-lewa-godzina');
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('background-image');
        el.style.removeProperty('box-shadow');
        el.style.removeProperty('border');
        el.style.removeProperty('color');

        let p = el.parentElement;
        for (let k = 0; k < 3 && p && p !== document.body; k++) {
          p.classList.remove('mobi-lewa-os-kontener');
          p.style.removeProperty('background');
          p.style.removeProperty('background-color');
          p.style.removeProperty('background-image');
          p.style.removeProperty('box-shadow');
          p.style.removeProperty('border');
          p = p.parentElement;
        }
      }
    });
  }

  naprawCyfryPoLewej();
  setInterval(naprawCyfryPoLewej, 350);
})();
