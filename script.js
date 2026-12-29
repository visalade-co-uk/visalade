/* =========================================================
   VISALADE — Interactions & Lead Capture
   ========================================================= */
(function () {
  /* Enquiries are emailed via FormSubmit to info@visalade.co.uk
     (which forwards to visalade.co.uk@gmail.com). */
  const LEAD_ENDPOINT = 'https://formsubmit.co/ajax/info@visalade.co.uk';
  const WHATSAPP_NUMBER = '447853641567';
  const MAX_LEADS = 500;
  const MIN_FILL_MS = 1500; // Anti-bot: ignore instant automated submissions

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const toast = $('#toast');
  let toastTimer;

  /* Safe storage — works even when cookies/localStorage are blocked */
  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { localStorage.setItem(key, val); return true; } catch (e) { return false; }
  }
  function storageRemove(key) {
    try { localStorage.removeItem(key); } catch (e) { /* no-op */ }
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4200);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function makeRef() {
    let n;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      n = 1000 + (buf[0] % 9000);
    } else {
      n = Math.floor(1000 + Math.random() * 9000);
    }
    return 'VSL-' + n;
  }

  function initCookieBanner() {
    const banner = $('#cookieBanner');
    if (!banner) return;
    const key = 'visalade_cookie_choice';
    if (!storageGet(key)) setTimeout(() => banner.classList.add('is-visible'), 1400);
    const set = choice => {
      storageSet(key, choice);
      banner.classList.remove('is-visible');
      showToast(choice === 'accepted' ? 'Preferences saved.' : 'Essential cookies only — preferences saved.');
    };
    const accept = $('#cookieAccept'), essential = $('#cookieEssential'), settings = $('#cookieSettings');
    if (accept) accept.addEventListener('click', () => set('accepted'));
    if (essential) essential.addEventListener('click', () => set('essential'));
    if (settings) settings.addEventListener('click', () => banner.classList.add('is-visible'));
  }

  /* ---------- Navbar & mobile menu ---------- */
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  function closeMenu() {
    if (!navbar || !hamburger) return;
    navbar.classList.remove('menu-open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      const open = navbar.classList.toggle('menu-open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-links a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Chip groups (visa purpose) ---------- */
  $$('[data-chip-group]').forEach(group => {
    const hidden = $('input[type="hidden"]', group.parentElement);
    $$('.chip', group).forEach(chip => chip.addEventListener('click', () => {
      $$('.chip', group).forEach(c => {
        c.classList.remove('is-selected');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('is-selected');
      chip.setAttribute('aria-pressed', 'true');
      if (hidden) hidden.value = chip.dataset.value;
    }));
  });

  /* ---------- Destination filter & search ---------- */
  const regionTabs = $$('.region-tab');
  const countrySlots = $$('.country-slot');
  const destSearch = $('#destSearch');
  const noMatch = $('#noMatch');
  let activeRegion = 'all';

  function filterCountries() {
    if (!destSearch) return;
    const q = (destSearch.value || '').trim().toLowerCase();
    let shown = 0;
    countrySlots.forEach(slot => {
      const matchesRegion = activeRegion === 'all' || slot.dataset.region === activeRegion;
      const matchesQuery = !q || slot.dataset.country.toLowerCase().includes(q);
      const visible = matchesRegion && matchesQuery;
      slot.hidden = !visible;
      if (visible) shown++;
    });
    if (noMatch) noMatch.hidden = shown > 0;
  }

  regionTabs.forEach(tab => tab.addEventListener('click', () => {
    regionTabs.forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    activeRegion = tab.dataset.region;
    filterCountries();
  }));

  if (destSearch) {
    destSearch.addEventListener('input', filterCountries);
    const resetBtn = $('#resetSearch');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      destSearch.value = '';
      activeRegion = 'all';
      regionTabs.forEach(t => {
        t.classList.toggle('is-active', t.dataset.region === 'all');
        t.setAttribute('aria-selected', String(t.dataset.region === 'all'));
      });
      filterCountries();
      destSearch.focus();
    });
  }

  /* ---------- Document checklist profile tabs ---------- */
  const profileTabs = $$('.profile-tab');
  const profilePanels = $$('.profile-panel');
  profileTabs.forEach(tab => tab.addEventListener('click', () => {
    profileTabs.forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    profilePanels.forEach(p => p.hidden = p.dataset.panel !== tab.dataset.profile);
  }));

  initCookieBanner();

  /* ---------- Quick form modal (present on home page) ---------- */
  const modal = $('#quickModal');
  const modalForm = $('#modalLeadForm');
  const modalDest = $('#modalDestination');
  const modalPackageField = $('#modalPackageField');
  const modalPackage = $('#modalPackage');
  const modalTitle = $('#modalTitle');
  const modalSub = $('#modalSub');
  const modalFormView = $('.modal-form-view');
  const modalSuccess = $('.modal-success');
  let lastFocused = null;

  function setSelectValue(select, value) {
    if (!select || !value) return;
    const match = [...select.options].find(o => o.value === value || o.textContent.trim() === value) ||
      [...select.options].find(o => o.textContent.trim().startsWith(value));
    if (match) select.value = match.value;
  }

  function openModal({ country = '', pkg = '', source = 'Country Card', title = '', sub = '' } = {}) {
    if (!modal || !modalForm) return;
    lastFocused = document.activeElement;
    modalForm.reset();
    modalForm.elements.source.value = source;
    modalForm.dataset.loaded = String(Date.now());
    modalFormView.hidden = false;
    modalSuccess.hidden = true;
    $$('.chip', modalForm).forEach((c, i) => {
      c.classList.toggle('is-selected', i === 0);
      c.setAttribute('aria-pressed', String(i === 0));
    });
    $('input[name="purpose"]', modalForm).value = 'Tourism / Holiday';

    if (country) setSelectValue(modalDest, country);
    if (pkg) {
      setSelectValue(modalPackage, pkg);
      modalPackageField.hidden = false;
    } else {
      modalPackage.value = '';
      modalPackageField.hidden = true;
    }

    modalTitle.textContent = title || (country ? `${country} Visa — Free Route Check` : 'Start Your Application');
    modalSub.textContent = sub || 'We’ll confirm your route, appointment slots and document checklist — nothing charged today.';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => (country ? $('#modalName') : modalDest).focus(), 180);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  $$('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMenu();
      if (modal && modal.classList.contains('is-open')) closeModal();
    }
    /* Focus trap inside open modal */
    if (e.key === 'Tab' && modal && modal.classList.contains('is-open')) {
      const focusables = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled])', $('.modal-panel'))
        .filter(el => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Any element with data-country or [data-open-form] opens the form */
  $$('[data-country]').forEach(el => el.addEventListener('click', () => {
    openModal({
      country: el.dataset.country,
      source: el.dataset.source || (el.classList.contains('country-slot') ? 'Schengen Flag Grid' : 'Country Card'),
      title: el.dataset.title || ''
    });
  }));

  $$('[data-open-form]').forEach(el => el.addEventListener('click', () => {
    openModal({
      country: el.dataset.country || '',
      pkg: el.dataset.package || '',
      source: el.dataset.package ? 'Package Selector' : 'CTA Button'
    });
  }));

  /* ---------- Lead capture & validation ---------- */
  function validate(form) {
    let valid = true;
    let firstInvalid = null;
    const flag = (field, bad) => {
      if (field.type === 'checkbox') {
        const consent = field.closest('.consent');
        if (consent) consent.classList.toggle('is-invalid', bad);
      } else {
        field.classList.toggle('is-invalid', bad);
      }
      if (bad) {
        valid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    };

    $$('input[required], select[required]', form).forEach(field => {
      const val = field.type === 'checkbox' ? '' : field.value.trim();
      let bad = field.type === 'checkbox' ? !field.checked : !val;
      if (!bad && field.type === 'email') {
        bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      }
      if (!bad && field.type === 'tel') {
        const digits = val.replace(/\D/g, '');
        bad = digits.length < 7 || digits.length > 16 || /[^0-9+\s()\-]/.test(val);
      }
      if (!bad && field.name === 'name') {
        bad = val.length < 2 || val.length > 100;
      }
      if (!bad && val.length > 180) bad = true;
      flag(field, bad);
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function saveLead(lead) {
    try {
      const key = 'visalade_leads';
      const leads = JSON.parse(storageGet(key) || '[]');
      if (!Array.isArray(leads)) throw new Error('Corrupt lead store');
      leads.unshift(lead);
      storageSet(key, JSON.stringify(leads.slice(0, MAX_LEADS)));
    } catch (e) {
      console.warn('Local lead storage unavailable.', e);
    }
  }

  function showSuccess(lead) {
    if (!modal) return;
    $('#successRef').textContent = '#' + lead.ref;
    $('#successName').textContent = lead.name.split(' ')[0] || 'Applicant';
    $('#successBody').textContent = `A dedicated Visalade specialist is checking current appointment slots for ${lead.destination} and will contact you via WhatsApp or email shortly with your tailored document checklist.`;

    const rows = [
      ['Destination', lead.destination],
      ['Visa Purpose', lead.purpose],
      ['Contact', `${lead.email} / ${lead.phone}`]
    ];
    if (lead.package) rows.splice(2, 0, ['Selected Package', lead.package]);
    $('#successSummary').innerHTML = rows
      .map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
      .join('');

    const msg = `Hello Visalade, I just submitted enquiry ${lead.ref} for ${lead.destination}. My name is ${lead.name}.`;
    $('#successWhatsApp').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    modalFormView.hidden = true;
    modalSuccess.hidden = false;
    $('.modal-panel').scrollTop = 0;
  }

  $$('.lead-form').forEach(form => {
    if (!form.dataset.loaded) form.dataset.loaded = String(Date.now());
    let submitting = false;
    $$('input, select', form).forEach(f => f.addEventListener('input', () => {
      f.classList.remove('is-invalid');
      const consent = f.closest('.consent');
      if (consent) consent.classList.remove('is-invalid');
    }));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (submitting) return;

      /* Honeypot & instant-bot gate: discard silently */
      const honeypot = $('input[name="website"]', form);
      if ((honeypot && honeypot.value.trim()) || Date.now() - Number(form.dataset.loaded || 0) < MIN_FILL_MS) {
        return;
      }
      if (!validate(form)) {
        showToast('Please complete the highlighted fields.');
        return;
      }

      const fd = new FormData(form);
      const lead = {
        ref: makeRef(),
        timestamp: new Date().toISOString(),
        destination: String(fd.get('destination') || '').trim().slice(0, 80),
        purpose: String(fd.get('purpose') || '').trim().slice(0, 80),
        package: String(fd.get('package') || '').trim().slice(0, 120),
        name: String(fd.get('name') || '').trim().slice(0, 100),
        email: String(fd.get('email') || '').trim().slice(0, 150),
        phone: String(fd.get('phone') || '').trim().slice(0, 30),
        source: String(fd.get('source') || 'Website').trim().slice(0, 80),
        consent: fd.get('consent') === 'on' ? 'Yes' : 'No'
      };

      const btn = $('button[type="submit"]', form);
      const original = btn.innerHTML;
      submitting = true;
      btn.disabled = true;
      btn.innerHTML = '<svg class="ico spin" aria-hidden="true"><use href="assets/icons.svg#spinner"/></svg> Checking your route…';

      let remoteFailed = false;
      try {
        if (LEAD_ENDPOINT) {
          const payload = {
            name: lead.name,
            email: lead.email,
            _replyto: lead.email,
            'Phone / WhatsApp': lead.phone,
            'Destination': lead.destination,
            'Visa purpose': lead.purpose,
            'Package': lead.package || 'Not specified',
            'Enquiry reference': lead.ref,
            'Source': lead.source,
            'Page URL': window.location.href,
            'Consent to contact': lead.consent,
            'Submitted (UK time)': new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' }),
            _subject: `New visa enquiry: ${lead.destination} (${lead.ref})`,
            _template: 'table',
            _captcha: 'false',
            _url: window.location.href
          };
          const res = await fetch(LEAD_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => null);
          const msg = (data && data.message) ? String(data.message) : '';
          /* FormSubmit holds submissions until one-time activation — don't treat that hold as a failure */
          const awaitingActivation = res.ok && /needs Activation/i.test(msg);
          if (!res.ok || (!awaitingActivation && data && String(data.success) === 'false')) {
            throw new Error('Endpoint returned ' + res.status + (msg ? ': ' + msg : ''));
          }
        }
      } catch (err) {
        remoteFailed = true;
        console.warn('Remote lead delivery failed.', err);
      }

      btn.disabled = false;
      btn.innerHTML = original;
      submitting = false;

      if (remoteFailed) {
        /* Keep the visitor's typed details so they can retry or use WhatsApp */
        showToast('Could not send right now — please try again, or tap our WhatsApp button to reach us directly.');
        return;
      }

      saveLead(lead);
      form.reset();
      form.dataset.loaded = String(Date.now());
      $$('.chip', form).forEach((c, i) => {
        c.classList.toggle('is-selected', i === 0);
        c.setAttribute('aria-pressed', String(i === 0));
      });
      $('input[name="purpose"]', form).value = 'Tourism / Holiday';

      if (form === modalForm) {
        showSuccess(lead);
      } else {
        showToast(`Thank you — your enquiry (Ref #${lead.ref}) has been sent. A specialist will contact you shortly.`);
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
