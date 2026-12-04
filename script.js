(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const body = document.body;

  /* ---------- mobile menu ---------- */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuToggle?.addEventListener('click', () => setMenu(mobileMenu.hidden));
  $$('.mobile-menu a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu && !mobileMenu.hidden) setMenu(false);
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  /* ---------- active navigation ---------- */
  const navLinks = $$('.primary-nav a');
  const navTargets = [
    ['services', '#services'],
    ['automate', '#automate'],
    ['custom', '#custom'],
    ['process', '#process'],
    ['community', '#community']
  ].map(([id, href]) => ({ el: document.getElementById(id), href })).filter((item) => item.el);

  if (navTargets.length) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${visible.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-22% 0px -55% 0px', threshold: [0, .1, .45, 1] });
    navTargets.forEach(({ el }) => navObserver.observe(el));

    const clearNav = () => {
      navLinks.forEach((link) => {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      });
    };

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) clearNav();
      }, { rootMargin: '-10% 0px -45% 0px' }).observe(heroSection);
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) clearNav();
      }, { rootMargin: '-20% 0px -55% 0px' }).observe(contactSection);
    }
  }

  /* ---------- automation picker ---------- */
  const taskData = {
    invoices: ['Invoice generated', 'Sent to the customer with a reminder queued.'],
    contracts: ['Contract prepared', 'The right details, sent for signature.'],
    followups: ['Follow-up scheduled', 'A friendly nudge goes out at the right time.'],
    scheduling: ['Appointment booked', 'Confirmation and reminder sent automatically.'],
    delivery: ['Pickup coordinated', 'The customer knows when to expect you.'],
    reviews: ['Review requested', 'Asked after every completed job, not just when remembered.'],
    support: ['Question answered', 'Routine enquiries handled, the rest passed to a person.'],
    inventory: ['Stock checked', 'Availability and returns visible in one place.'],
    reporting: ['Report prepared', 'A clear weekly view without the spreadsheet shuffle.'],
    tools: ['Tools connected', 'Your existing apps share the same customer record.'],
    custom: ['Custom workflow built', 'Shaped around how your business actually works.']
  };

  const chips = $$('.chip');
  const workflowList = $('#workflow-list');
  const workflowEmpty = $('#workflow-empty');
  const taskCount = $('#task-count');

  function selectedTasks() {
    return chips.filter((chip) => chip.classList.contains('is-on')).map((chip) => chip.dataset.task);
  }

  function updateWorkflow() {
    if (!workflowList || !workflowEmpty || !taskCount) return;
    const selected = selectedTasks();
    taskCount.textContent = String(selected.length).padStart(2, '0');
    const label = taskCount.nextElementSibling;
    if (label) label.textContent = selected.length === 1 ? 'task off your plate' : 'tasks off your plate';

    workflowList.innerHTML = selected.slice(0, 5).map((key) => {
      const task = taskData[key];
      if (!task) return '';
      return `<li><span class="check" aria-hidden="true"></span><span><strong>${task[0]}</strong>${task[1]}</span></li>`;
    }).join('');

    if (selected.length > 5) {
      workflowList.insertAdjacentHTML('beforeend', `<li><span class="check" aria-hidden="true"></span><span>Plus ${selected.length - 5} more connected workflows.</span></li>`);
    }
    workflowEmpty.hidden = selected.length !== 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const on = chip.classList.toggle('is-on');
      chip.setAttribute('aria-pressed', String(on));
      updateWorkflow();
    });
  });
  if (chips.length) updateWorkflow();

  /* ---------- FAQ ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const button = $('button', item);
    button?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        $('button', other)?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- contact form ---------- */
  const contactForm = $('#contact-form');
  const formSuccess = $('#form-success');
  const interestMap = {
    automation: 'AI systems',
    content: 'Content & social',
    community: 'Not sure yet',
    both: 'Both',
    notsure: 'Not sure yet'
  };
  const communityMessage = 'I would like to join the next community session.';

  function resetFormView() {
    if (!contactForm || !formSuccess) return;
    contactForm.hidden = false;
    formSuccess.hidden = true;
    contactForm.reset();
  }

  function applyIntent(intent) {
    if (!contactForm || !intent) return;
    const interest = interestMap[intent];
    if (interest) {
      const radio = contactForm.querySelector(`input[name="interest"][value="${interest}"]`);
      if (radio) radio.checked = true;
    }
    if (intent === 'automation') {
      const message = contactForm.elements.message;
      if (message && !message.value.trim()) message.value = 'I would like to talk about automating part of my business.';
    }
    if (intent === 'community') {
      const message = contactForm.elements.message;
      if (message && !message.value.trim()) message.value = communityMessage;
    }
    if (intent === 'notsure') {
      const message = contactForm.elements.message;
      if (message && !message.value.trim()) message.value = 'I would like to book a free initial consultation.';
    }
  }
  $$('[data-intent]').forEach((trigger) => {
    trigger.addEventListener('click', () => applyIntent(trigger.dataset.intent));
  });
  const incomingIntent = new URLSearchParams(window.location.search).get('intent');
  if (incomingIntent) applyIntent(incomingIntent);

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    contactForm.hidden = true;
    formSuccess.hidden = false;
    formSuccess.setAttribute('tabindex', '-1');
    formSuccess.focus({ preventScroll: true });
  });
  $('[data-reset-form]')?.addEventListener('click', resetFormView);

  /* ---------- session alerts ---------- */
  const alertsForm = $('#alerts-form');
  const alertsSuccess = $('#alerts-success');
  alertsForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!alertsForm.reportValidity()) return;
    alertsForm.hidden = true;
    alertsSuccess.hidden = false;
    alertsSuccess.setAttribute('tabindex', '-1');
    alertsSuccess.focus({ preventScroll: true });
  });
  $('[data-reset-alerts]')?.addEventListener('click', () => {
    if (!alertsForm || !alertsSuccess) return;
    alertsForm.hidden = false;
    alertsSuccess.hidden = true;
    alertsForm.reset();
    $('input', alertsForm)?.focus({ preventScroll: true });
  });

  /* ---------- work filters ---------- */
  const filterButtons = $$('.filter');
  const workCards = $$('.work-card');
  const workEmpty = $('#work-empty');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let visible = 0;
      workCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (workEmpty) workEmpty.hidden = visible !== 0;
    });
  });

  /* ---------- toast ---------- */
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }
  $$('[data-placeholder-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showToast('This case study is a placeholder. Client details will be added when supplied.');
    });
  });
})();
