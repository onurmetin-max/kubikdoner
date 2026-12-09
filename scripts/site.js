(function () {
  'use strict';

  // Active language detection
  const pageLang = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  const isTr = pageLang === 'tr';

  const I18N = {
    tr: {
      locale: 'tr-TR',
      dayUnit: ' kg / gün',
      yearUnit: ' kg / yıl',
      fixedPct: '%0.5',
      notSpecified: 'Belirtilmedi',
      title: 'Kübik Teknik Ön Görüşme ve Teklif Talebi',
      linesLabel: 'İlgilenilen hatlar: ',
      nameLabel: 'Ad soyad: ',
      companyLabel: 'Firma: ',
      brandLabel: 'Marka: ',
      webLabel: 'Web adresi: ',
      contactLabel: 'Telefon veya e-posta: ',
      cityLabel: 'Şehir / Ülke: ',
      capLabel: 'Mevcut kapasite (kg/gün): ',
      staffLabel: 'Üretimde çalışan sayısı: ',
      currentLabel: 'Mevcut üretim özeti: ',
      subjectPrefix: 'Teknik Ön Görüşme Talebi: ',
      readyTitle: 'Talebiniz hazırlandı.',
      readyDesc: 'Doğrudan e-posta veya WhatsApp üzerinden tek tıkla iletebilirsiniz:',
      sendEmailBtn: 'E-posta ile gönder'
    },
    en: {
      locale: 'en-US',
      dayUnit: ' kg / day',
      yearUnit: ' kg / year',
      fixedPct: '0.5%',
      notSpecified: 'Not specified',
      title: 'Kübik Technical Consultation & Quote Request',
      linesLabel: 'Lines of interest: ',
      nameLabel: 'Full name: ',
      companyLabel: 'Company: ',
      brandLabel: 'Brand: ',
      webLabel: 'Website: ',
      contactLabel: 'Phone or email: ',
      cityLabel: 'City / Country: ',
      capLabel: 'Current capacity (kg/day): ',
      staffLabel: 'Production staff: ',
      currentLabel: 'Current production summary: ',
      subjectPrefix: 'Technical Consultation Request: ',
      readyTitle: 'Your request is ready.',
      readyDesc: 'You can send it with one click via email or WhatsApp:',
      sendEmailBtn: 'Send via email'
    },
    de: {
      locale: 'de-DE',
      dayUnit: ' kg / Tag',
      yearUnit: ' kg / Jahr',
      fixedPct: '0,5 %',
      notSpecified: 'Nicht angegeben',
      title: 'Kübik Technisches Erstgespräch & Angebotsanfrage',
      linesLabel: 'Gewählte Linien: ',
      nameLabel: 'Vor- und Nachname: ',
      companyLabel: 'Unternehmen: ',
      brandLabel: 'Marke: ',
      webLabel: 'Website: ',
      contactLabel: 'Telefon oder E-Mail: ',
      cityLabel: 'Stadt / Land: ',
      capLabel: 'Aktuelle Kapazität (kg/Tag): ',
      staffLabel: 'Produktionsmitarbeiter: ',
      currentLabel: 'Aktuelle Produktion: ',
      subjectPrefix: 'Technisches Erstgespräch: ',
      readyTitle: 'Ihre Anfrage ist bereit.',
      readyDesc: 'Sie können sie mit einem Klick per E-Mail oder WhatsApp senden:',
      sendEmailBtn: 'Per E-Mail senden'
    },
    es: {
      locale: 'es-ES',
      dayUnit: ' kg / día',
      yearUnit: ' kg / año',
      fixedPct: '0,5 %',
      notSpecified: 'No especificado',
      title: 'Kübik Solicitud de Consulta Técnica y Presupuesto',
      linesLabel: 'Líneas de interés: ',
      nameLabel: 'Nombre completo: ',
      companyLabel: 'Empresa: ',
      brandLabel: 'Marca: ',
      webLabel: 'Sitio web: ',
      contactLabel: 'Teléfono o correo electrónico: ',
      cityLabel: 'Ciudad / País: ',
      capLabel: 'Capacidad actual (kg/día): ',
      staffLabel: 'Personal de producción: ',
      currentLabel: 'Resumen de producción actual: ',
      subjectPrefix: 'Solicitud de Consulta Técnica: ',
      readyTitle: 'Su solicitud está lista.',
      readyDesc: 'Puede enviarla con un clic por correo electrónico o WhatsApp:',
      sendEmailBtn: 'Enviar por correo'
    }
  };
  const t = I18N[pageLang] || I18N.tr;

  // Active contact config (updated automatically from data/site-content.json)
  let activeContact = {
    eposta: 'bulentyergin@kubikdoner.com',
    whatsapp: '905322329162'
  };

  function cleanDigits(str) {
    return (str || '').toString().replace(/[^\d]/g, '');
  }

  function cleanTelHref(str) {
    const cleaned = (str || '').toString().replace(/[^\d+]/g, '');
    return cleaned ? 'tel:' + cleaned : '#';
  }

  function escapeHtml(str) {
    return (str || '')
      .toString()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 1. Mobile navigation drawer
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  function closeDrawer() {
    if (!menuBtn || !drawer) return;
    drawer.setAttribute('data-open', 'false');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const open = drawer.getAttribute('data-open') === 'true';
      drawer.setAttribute('data-open', open ? 'false' : 'true');
      menuBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      document.body.style.overflow = open ? '' : 'hidden';
    });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  // 2. Accessible accordions & clickable service cards
  document.querySelectorAll('[data-toggle-panel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.hidden = expanded;
      const sign = btn.querySelector('[data-sign]');
      if (sign) sign.textContent = expanded ? '+' : '-';
    });
  });

  // 2b. FAQ category filter tabs (sss.html)
  const faqFilterBtns = document.querySelectorAll('[data-faq-filter]');
  const faqGroups = document.querySelectorAll('[data-faq-group]');
  if (faqFilterBtns.length && faqGroups.length) {
    function applyFaqFilter(cat) {
      faqFilterBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-faq-filter') === cat ? 'true' : 'false');
      });
      faqGroups.forEach(function (grp) {
        grp.hidden = cat !== 'all' && grp.getAttribute('data-faq-group') !== cat;
      });
    }

    faqFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFaqFilter(btn.getAttribute('data-faq-filter') || 'all');
      });
    });

    const hashCat = (window.location.hash || '').replace(/^#/, '');
    if (hashCat && document.querySelector('[data-faq-filter="' + hashCat + '"]')) {
      applyFaqFilter(hashCat);
    }
  }

  // 3. KVKK Dialog modal
  const kvkkDialog = document.getElementById('kvkk-dialog');
  document.querySelectorAll('[data-open-kvkk]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (kvkkDialog && typeof kvkkDialog.showModal === 'function') {
        kvkkDialog.showModal();
      }
    });
  });
  document.querySelectorAll('[data-close-kvkk]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (kvkkDialog && kvkkDialog.open) kvkkDialog.close();
    });
  });

  // 4. Hypothetical fire & yield comparison simulator (Lineer Hat page)
  let recalcFire = null;
  const calcRoot = document.querySelector('[data-fire-calc]');
  if (calcRoot) {
    const dailyKg = calcRoot.querySelector('#calc-daily-kg');
    const unitPrice = calcRoot.querySelector('#calc-unit-price');
    const currentLoss = calcRoot.querySelector('#calc-current-loss');
    const targetLoss = calcRoot.querySelector('#calc-target-loss');
    const workDays = calcRoot.querySelector('#calc-work-days');

    const outDailyGain = calcRoot.querySelector('[data-out-daily-gain]');
    const outAnnualKg = calcRoot.querySelector('[data-out-annual-kg]');
    const outAnnualEur = calcRoot.querySelector('[data-out-annual-eur]');

    const fmtNum = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 0 });
    const FIXED_LINEAR_LOSS = 0.5;

    recalcFire = function () {
      const kg = Math.max(0, Number(dailyKg.value) || 0);
      const eur = Math.max(0, Number(unitPrice.value) || 0);
      const cur = Math.max(0, Number(currentLoss.value) || 0);
      const tgt = FIXED_LINEAR_LOSS;
      const days = Math.max(0, Number(workDays.value) || 0);

      if (targetLoss) targetLoss.value = t.fixedPct;

      const diffPct = Math.max(0, cur - tgt);
      const gainDaily = (kg * diffPct) / 100;
      const gainAnnualKg = gainDaily * days;
      const gainAnnualEur = gainAnnualKg * eur;

      if (outDailyGain) outDailyGain.textContent = fmtNum.format(Math.round(gainDaily)) + t.dayUnit;
      if (outAnnualKg) outAnnualKg.textContent = fmtNum.format(Math.round(gainAnnualKg)) + t.yearUnit;
      if (outAnnualEur) outAnnualEur.textContent = '€' + fmtNum.format(Math.round(gainAnnualEur));
    };

    [dailyKg, unitPrice, currentLoss, workDays].forEach(function (el) {
      if (el) el.addEventListener('input', recalcFire);
    });
    recalcFire();
  }

  // 5. Demo & Quote Request Form (iletisim.html)
  const demoForm = document.getElementById('demo-request-form');
  const formStatus = document.getElementById('demo-form-status');

  if (demoForm) {
    const params = new URLSearchParams(window.location.search);
    const hat = params.get('hat');
    if (hat) {
      demoForm.querySelectorAll('input[name="hat"]').forEach(function (el) {
        el.checked = el.getAttribute('data-key') === hat;
      });
    }

    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!demoForm.checkValidity()) {
        demoForm.reportValidity();
        return;
      }

      const data = new FormData(demoForm);
      const hatVals = data.getAll('hat');
      const hatVal = hatVals.length ? hatVals.join(', ') : t.notSpecified;
      const adSoyad = (data.get('ad_soyad') || '').toString().trim();
      const firma = (data.get('firma') || '').toString().trim();
      const marka = (data.get('marka') || '').toString().trim();
      const web = (data.get('web') || '').toString().trim();
      const iletisim = (data.get('iletisim') || '').toString().trim();
      const sehir = (data.get('sehir') || '').toString().trim();
      const kapasite = (data.get('kapasite') || '').toString().trim();
      const calisan = (data.get('calisan') || '').toString().trim();
      const mevcut = (data.get('mevcut_uretim') || '').toString().trim();

      const lines = [
        t.title,
        '----------------------------------------',
        t.linesLabel + hatVal,
        t.nameLabel + adSoyad,
        t.companyLabel + firma,
        marka ? t.brandLabel + marka : '',
        web ? t.webLabel + web : '',
        t.contactLabel + iletisim,
        sehir ? t.cityLabel + sehir : '',
        kapasite ? t.capLabel + kapasite : '',
        calisan ? t.staffLabel + calisan : '',
        mevcut ? t.currentLabel + mevcut : ''
      ].filter(Boolean);

      const summaryText = lines.join('\n');
      const mailtoHref =
        'mailto:' + activeContact.eposta + '?subject=' +
        encodeURIComponent(t.subjectPrefix + firma + ' (' + hatVal + ')') +
        '&body=' +
        encodeURIComponent(summaryText);

      const waDigits = cleanDigits(activeContact.whatsapp) || '905322329162';
      const waHref =
        'https://wa.me/' + waDigits + '?text=' + encodeURIComponent(summaryText);

      if (formStatus) {
        formStatus.hidden = false;
        formStatus.innerHTML =
          '<strong>' + t.readyTitle + '</strong> ' + t.readyDesc +
          '<div style="margin-top:0.75rem;display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;">' +
          '<a class="btn btn-primary btn-sm" href="' + mailtoHref + '">' + t.sendEmailBtn + '</a>' +
          '<a class="btn-wa-icon btn-wa-icon-sm" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp" href="' + waHref + '">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>' +
          '</a>' +
          '</div>';
      }
    });
  }

  // 6. Central Content Loader (syncs edits from data/site-content.json across all 7 pages)
  function applySiteContent(cfg) {
    if (!cfg || !cfg.genel) return;
    const g = cfg.genel;
    const m = g.merkez || {};
    const ofisler = Array.isArray(g.ofisler) ? g.ofisler : [];

    if (m.eposta) activeContact.eposta = m.eposta;
    if (m.whatsapp) activeContact.whatsapp = cleanDigits(m.whatsapp) || activeContact.whatsapp;

    // Update all WhatsApp links with current number
    const waDigits = activeContact.whatsapp;
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
      a.href = a.href.replace(/https:\/\/wa\.me\/\d+/, 'https://wa.me/' + waDigits);
    });

    if (!isTr) return;

    // Shared Footer sync
    const footerDesc = document.querySelector('.footer-desc');
    if (footerDesc && g.footerOzet) footerDesc.textContent = g.footerOzet;

    const footerCopy = document.querySelector('.footer-bottom > span');
    if (footerCopy && g.sirketUnvani) {
      footerCopy.textContent = g.sirketUnvani + ' Tüm hakları saklıdır.';
    }

    const footerCols = document.querySelectorAll('.site-footer .footer-col');
    if (footerCols.length >= 3) {
      const contactList = footerCols[footerCols.length - 1].querySelector('.footer-links');
      if (contactList) {
        let html = '';
        if (m.yetkili || m.gorev) {
          html += '<li>' + escapeHtml([m.yetkili, m.gorev].filter(Boolean).join(', ')) + '</li>';
        }
        if (m.adres) html += '<li>' + escapeHtml(m.adres) + '</li>';
        if (m.telefon) html += '<li><a href="' + cleanTelHref(m.telefon) + '">' + escapeHtml(m.telefon) + '</a></li>';
        if (m.eposta) html += '<li><a href="mailto:' + escapeHtml(m.eposta) + '">' + escapeHtml(m.eposta) + '</a></li>';

        ofisler.forEach(function (ofis) {
          if (!ofis || (!ofis.yetkili && !ofis.sirket && !ofis.bolge)) return;
          if (ofis.bolge || ofis.baslik) {
            html += '<li style="margin-top: var(--space-3); color: var(--color-on-dark); font-weight: 600;">' + escapeHtml(ofis.bolge || ofis.baslik) + '</li>';
          }
          if (ofis.yetkili || ofis.gorev) {
            html += '<li>' + escapeHtml([ofis.yetkili, ofis.gorev].filter(Boolean).join(', ')) + '</li>';
          }
          const addrParts = [ofis.sirket, ofis.adres].filter(Boolean).join(', ');
          if (addrParts) html += '<li>' + escapeHtml(addrParts) + '</li>';
          if (ofis.telefon) html += '<li><a href="' + cleanTelHref(ofis.telefon) + '">' + escapeHtml(ofis.telefon) + '</a></li>';
          if (ofis.eposta) html += '<li><a href="mailto:' + escapeHtml(ofis.eposta) + '">' + escapeHtml(ofis.eposta) + '</a></li>';
        });
        contactList.innerHTML = html;
      }
    }

    // Shared KVKK modal sync
    const kvkkBody = document.querySelector('#kvkk-dialog .modal-body');
    if (kvkkBody && (g.kvkkParagraf1 || g.kvkkParagraf2)) {
      const p2Safe = escapeHtml(g.kvkkParagraf2 || '').replace(
        /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
        '<a href="mailto:$1">$1</a>'
      );
      kvkkBody.innerHTML =
        '<p>' + escapeHtml(g.kvkkParagraf1 || '') + '</p>' +
        '<p>' + p2Safe + '</p>';
    }

    // Page-specific bindings
    const pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    if (pageName === '' || pageName === 'index.html') {
      const a = cfg.anasayfa || {};
      const setTxt = function (sel, val) {
        const el = document.querySelector(sel);
        if (el && typeof val === 'string' && val.trim()) el.textContent = val;
      };
      setTxt('.home-hero-title', a.heroBaslik);
      setTxt('.home-hero-lead', a.heroAltBaslik);
      setTxt('#cozumler .section-title', a.cozumlerBaslik);
      setTxt('#cozumler .section-lead', a.cozumlerAciklama);
      setTxt('.cta-copy h2', a.ctaBaslik);
      setTxt('.cta-copy p', a.ctaAciklama);
    }

    if (pageName === 'danismanlik.html' && cfg.danismanlik) {
      const d = cfg.danismanlik;
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      if (h1 && d.heroBaslik) h1.textContent = d.heroBaslik;
      if (lead && d.heroAciklama) lead.textContent = d.heroAciklama;

      if (Array.isArray(d.hizmetler)) {
        d.hizmetler.forEach(function (svc) {
          const panel = document.getElementById(svc.id);
          if (!panel) return;
          const item = panel.closest('.service-item');
          const btnSpan = item ? item.querySelector('.service-trigger > span:first-child') : null;
          if (btnSpan && svc.baslik) btnSpan.textContent = svc.baslik;
          if (svc.aciklama) panel.textContent = svc.aciklama;
          if (item) item.hidden = svc.aktif === false;
        });

        document.querySelectorAll('.cluster-card').forEach(function (card) {
          const visibleItems = card.querySelectorAll('.service-item:not([hidden])');
          card.hidden = visibleItems.length === 0;
        });
      }
    }

    if (pageName === 'lineer-hat.html' && cfg.lineerHat) {
      const l = cfg.lineerHat;
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      if (h1 && l.heroBaslik) h1.textContent = l.heroBaslik;
      if (lead && l.heroAciklama) lead.textContent = l.heroAciklama;

      if (l.hesaplayici && calcRoot) {
        const h = l.hesaplayici;
        const setVal = function (id, v) {
          const el = document.getElementById(id);
          if (el && v !== undefined && v !== null && v !== '') el.value = v;
        };
        setVal('calc-daily-kg', h.gunlukKg);
        setVal('calc-unit-price', h.birimFiyatEur);
        setVal('calc-work-days', h.yillikGun);
        setVal('calc-current-loss', h.mevcutFire);
        if (recalcFire) recalcFire();
      }

      const pilotBox = document.querySelector('.notice-box');
      if (pilotBox && l.pilotNotu) {
        pilotBox.innerHTML = '<strong>Pilot doğrulama notu:</strong> ' + escapeHtml(l.pilotNotu);
      }
    }

    if (pageName === 'robotik-baton.html' && cfg.robotikHat) {
      const r = cfg.robotikHat;
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      const cmTitle = document.querySelector('#cozum-mimarisi .section-title');
      const cmNote = document.querySelector('#cozum-mimarisi .notice-box');
      if (h1 && r.heroBaslik) h1.textContent = r.heroBaslik;
      if (lead && r.heroAciklama) lead.textContent = r.heroAciklama;
      if (cmTitle && r.cozumBaslik) cmTitle.textContent = r.cozumBaslik;
      if (cmNote && r.olcumNotu) {
        cmNote.innerHTML = '<strong>Ölçüm odaklı devreye alma:</strong> ' + escapeHtml(r.olcumNotu);
      }
    }

    if (pageName === 'kubik-robot.html' && cfg.kubikRobot) {
      const k = cfg.kubikRobot;
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      if (h1 && k.heroBaslik) h1.textContent = k.heroBaslik;
      if (lead && k.heroAciklama) lead.textContent = k.heroAciklama;

      const specLists = document.querySelectorAll('#teknik-ozellikler .spec-list');
      if (specLists.length === 2) {
        const solItems = Array.isArray(k.ozelliklerSol) ? k.ozelliklerSol.filter(function (s) { return String(s || '').trim(); }) : null;
        const sagItems = Array.isArray(k.ozelliklerSag) ? k.ozelliklerSag.filter(function (s) { return String(s || '').trim(); }) : null;
        if (solItems) {
          specLists[0].innerHTML = solItems.map(function (txt, idx) {
            const num = String(idx + 1).padStart(2, '0');
            return '<li><span class="spec-idx">' + num + '</span><span>' + escapeHtml(txt) + '</span></li>';
          }).join('');
        }
        if (sagItems) {
          const offset = solItems ? solItems.length : 11;
          specLists[1].innerHTML = sagItems.map(function (txt, idx) {
            const num = String(offset + idx + 1).padStart(2, '0');
            return '<li><span class="spec-idx">' + num + '</span><span>' + escapeHtml(txt) + '</span></li>';
          }).join('');
        }
        if (solItems && sagItems) {
          const total = solItems.length + sagItems.length;
          const secTitle = document.querySelector('#teknik-ozellikler .section-title');
          if (secTitle && total > 0) {
            secTitle.textContent = total + ' maddede Kübik Döner Robotu teknik özellikleri';
          }
          const heads = document.querySelectorAll('#teknik-ozellikler .spec-group-head');
          if (heads.length === 2) {
            const solEnd = String(solItems.length).padStart(2, '0');
            const sagStart = String(solItems.length + 1).padStart(2, '0');
            const sagEnd = String(total).padStart(2, '0');
            heads[0].textContent = 'Hijyen, pişirme ve dijital kontrol (01 - ' + solEnd + ')';
            heads[1].textContent = 'Dilimleme, verimlilik ve esneklik (' + sagStart + ' - ' + sagEnd + ')';
          }
        }
      }

      const notice = document.querySelector('#teknik-ozellikler .notice-box');
      if (notice && k.dogrulamaNotu) {
        notice.innerHTML = '<strong>Doğrulama notu:</strong> ' + escapeHtml(k.dogrulamaNotu);
      }

      const patent = document.querySelector('.patent-callout');
      if (patent) {
        patent.hidden = k.patentNotuAktif === false;
        const pEl = patent.querySelector('p');
        if (pEl && k.patentNotuMetin) {
          pEl.innerHTML = '<strong>' + escapeHtml(k.patentNotuBaslik || 'Üretim ve yatırım iş birliği:') + '</strong> ' + escapeHtml(k.patentNotuMetin);
        }
      }
    }

    if (pageName === 'hakkimizda.html' && cfg.hakkimizda) {
      const hk = cfg.hakkimizda;
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      if (h1 && hk.heroBaslik) h1.textContent = hk.heroBaslik;
      if (lead && hk.heroAciklama) lead.textContent = hk.heroAciklama;

      const storyPs = document.querySelectorAll('.split > div:first-child > p');
      if (storyPs.length >= 3) {
        if (hk.paragraf1) storyPs[0].textContent = hk.paragraf1;
        if (hk.paragraf2) storyPs[1].textContent = hk.paragraf2;
        if (hk.paragraf3) storyPs[2].textContent = hk.paragraf3;
      }
    }

    if (pageName === 'iletisim.html') {
      const il = cfg.iletisim || {};
      const h1 = document.querySelector('.page-hero h1');
      const lead = document.querySelector('.page-hero-lead');
      const figCap = document.querySelector('.contact-sidebar .figure-caption');
      if (h1 && il.heroBaslik) h1.textContent = il.heroBaslik;
      if (lead && il.heroAciklama) lead.textContent = il.heroAciklama;
      if (figCap && il.fotoAlti) figCap.textContent = il.fotoAlti;

      const mainCardList = document.querySelector('#merkez-iletisim-kart .contact-meta-list');
      if (mainCardList) {
        mainCardList.innerHTML =
          '<li><strong>Şirket Unvanı</strong>' + escapeHtml(g.sirketUnvani || '') + '</li>' +
          '<li><strong>' + escapeHtml(m.gorev || 'Kurucu / Danışman') + '</strong>' + escapeHtml(m.yetkili || '') + '</li>' +
          '<li><strong>Telefon ve WhatsApp</strong><a href="' + cleanTelHref(m.telefon) + '">' + escapeHtml(m.telefon || '') + '</a></li>' +
          '<li><strong>E-posta</strong><a href="mailto:' + escapeHtml(m.eposta || '') + '">' + escapeHtml(m.eposta || '') + '</a></li>' +
          '<li><strong>Merkez Adres</strong>' + escapeHtml(m.adres || '') + '</li>' +
          '<li><strong>Web</strong>' + escapeHtml(m.web || '') + '</li>';
      }

      const officesMount = document.getElementById('bolge-ofisleri-listesi');
      if (officesMount) {
        officesMount.innerHTML = ofisler.map(function (ofis) {
          return (
            '<div class="info-panel">' +
            '<h3>' + escapeHtml(ofis.baslik || ofis.bolge || 'Bölge Ofisi') + '</h3>' +
            '<ul class="contact-meta-list">' +
            (ofis.yetkili ? '<li><strong>' + escapeHtml(ofis.gorev || 'Yetkili') + '</strong>' + escapeHtml(ofis.yetkili) + '</li>' : '') +
            (ofis.sirket ? '<li><strong>Temsilcilik</strong>' + escapeHtml(ofis.sirket) + '</li>' : '') +
            (ofis.telefon ? '<li><strong>Telefon</strong><a href="' + cleanTelHref(ofis.telefon) + '">' + escapeHtml(ofis.telefon) + '</a></li>' : '') +
            (ofis.eposta ? '<li><strong>E-posta</strong><a href="mailto:' + escapeHtml(ofis.eposta) + '">' + escapeHtml(ofis.eposta) + '</a></li>' : '') +
            (ofis.adres ? '<li><strong>Adres</strong>' + escapeHtml(ofis.adres) + '</li>' : '') +
            '</ul></div>'
          );
        }).join('');
      }

      const demoScopeP = document.querySelector('#demo-kapsami-kart p');
      if (demoScopeP && il.demoKapsamiMetin) demoScopeP.textContent = il.demoKapsamiMetin;
    }
  }

  // Load central JSON content cleanly (silent fallback to static HTML if opened over file://)
  if (window.location.protocol !== 'file:') {
    const contentUrl = (isTr ? 'data/site-content.json' : '../data/site-content.json') + '?v=' + Date.now();
    fetch(contentUrl, { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (cfg) { if (cfg) applySiteContent(cfg); })
      .catch(function () { /* keep static HTML defaults */ });
  }
})();
