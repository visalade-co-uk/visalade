/* =========================================================
   VISALADE — Interactions & Lead Capture
   ========================================================= */
(function () {
  /* Optional: set this to your Formspree / Web3Forms / Make / custom endpoint
     to send leads straight to your inbox or CRM. Leave empty to store leads
     locally in this browser (view & export at leads.html). */
  const LEAD_ENDPOINT = '';
  const WHATSAPP_NUMBER = '447853641567';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const toast = $('#toast');
  let toastTimer;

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

  function initCookieBanner() {
    const banner = $('#cookieBanner');
    if (!banner) return;
    const key = 'visalade_cookie_choice';
    if (!localStorage.getItem(key)) setTimeout(() => banner.classList.add('is-visible'), 1400);
    const set = choice => {
      localStorage.setItem(key, choice);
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

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      const open = navbar.classList.toggle('menu-open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }));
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
      $$('.chip', group).forEach(c => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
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
    regionTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeRegion = tab.dataset.region;
    filterCountries();
  }));

  if (destSearch) {
    destSearch.addEventListener('input', filterCountries);
    const resetBtn = $('#resetSearch');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      destSearch.value = '';
      activeRegion = 'all';
      regionTabs.forEach(t => t.classList.toggle('is-active', t.dataset.region === 'all'));
      filterCountries();
    });
  }

  /* ---------- Document checklist profile tabs ---------- */
  const profileTabs = $$('.profile-tab');
  const profilePanels = $$('.profile-panel');
  profileTabs.forEach(tab => tab.addEventListener('click', () => {
    profileTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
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
    modalFormView.hidden = false;
    modalSuccess.hidden = true;
    $$('.chip', modalForm).forEach((c, i) => c.classList.toggle('is-selected', i === 0));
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
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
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

  /* ---------- Lead capture ---------- */
  function validate(form) {
    let valid = true;
    let firstInvalid = null;
    $$('input[required], select[required]', form).forEach(field => {
      const bad = field.type === 'checkbox' ? !field.checked : !field.value.trim();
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
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function saveLead(lead) {
    try {
      const key = 'visalade_leads';
      const leads = JSON.parse(localStorage.getItem(key) || '[]');
      leads.unshift(lead);
      localStorage.setItem(key, JSON.stringify(leads.slice(0, 500)));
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
    $$('input, select', form).forEach(f => f.addEventListener('input', () => {
      f.classList.remove('is-invalid');
      const consent = f.closest('.consent');
      if (consent) consent.classList.remove('is-invalid');
    }));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validate(form)) {
        showToast('Please complete the highlighted fields.');
        return;
      }

      const fd = new FormData(form);
      const lead = {
        ref: 'VSL-' + Math.floor(1000 + Math.random() * 9000),
        timestamp: new Date().toISOString(),
        destination: fd.get('destination') || '',
        purpose: fd.get('purpose') || '',
        package: fd.get('package') || '',
        name: (fd.get('name') || '').trim(),
        email: (fd.get('email') || '').trim(),
        phone: (fd.get('phone') || '').trim(),
        source: fd.get('source') || 'Website',
        consent: fd.get('consent') === 'on' ? 'Yes' : 'No'
      };

      const btn = $('button[type="submit"]', form);
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<svg class="ico spin" aria-hidden="true"><use href="assets/icons.svg#spinner"/></svg> Checking your route…';

      try {
        if (LEAD_ENDPOINT) {
          await fetch(LEAD_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(lead)
          });
        }
      } catch (err) {
        console.warn('Remote lead endpoint unavailable — saved locally.', err);
      }

      saveLead(lead);
      btn.disabled = false;
      btn.innerHTML = original;
      form.reset();
      $$('.chip', form).forEach((c, i) => c.classList.toggle('is-selected', i === 0));
      $('input[name="purpose"]', form).value = 'Tourism / Holiday';

      if (form === modalForm) {
        showSuccess(lead);
      } else {
        showToast(`Enquiry logged — Ref #${lead.ref}. A specialist will contact you shortly.`);
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
