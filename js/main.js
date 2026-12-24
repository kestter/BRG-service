/* Shared behaviour. Every init function does nothing on pages without its section. */

const find = (selector, parent = document) => parent.querySelector(selector);
const findAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const clamp = (value, max) => Math.min(Math.max(value, 0), max);

/* ==========================================================================
   Language
   Georgian is the text in the page; English comes from js/translations.js.
   The choice is remembered between pages. A link ending in ?lang=en opens in English.
   ========================================================================== */

const LANGUAGE_KEY = 'brg-language';

/** Pairs every marked text and attribute with its original Georgian value. */
function collectTexts() {
  const texts = findAll('[data-i18n]').map((element) => ({
    key: element.dataset.i18n,
    georgian: element.textContent,
    write: (text) => {
      element.textContent = text;
    },
  }));
  const attributes = ['aria-label', 'content'].flatMap((attribute) =>
    findAll(`[data-i18n-${attribute}]`).map((element) => ({
      key: element.getAttribute(`data-i18n-${attribute}`),
      georgian: element.getAttribute(attribute),
      write: (text) => element.setAttribute(attribute, text),
    })),
  );
  return [...texts, ...attributes];
}

function initLanguage() {
  const texts = collectTexts();
  const buttons = findAll('[data-language]');

  const setLanguage = (language) => {
    document.documentElement.lang = language;
    texts.forEach(({ key, georgian, write }) => {
      write(language === 'en' ? (englishTexts[key] ?? georgian) : georgian);
    });
    buttons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.language === language));
    localStorage.setItem(LANGUAGE_KEY, language);
  };

  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));

  const requested = new URLSearchParams(window.location.search).get('lang');
  setLanguage((requested ?? localStorage.getItem(LANGUAGE_KEY)) === 'en' ? 'en' : 'ka');
}

/* ==========================================================================
   Header and mobile menu
   ========================================================================== */

function initHeader() {
  const header = find('.header');
  const menu = find('.header__menu');
  const toggle = find('.header__toggle');
  const hasHero = Boolean(find('.hero'));
  let isMenuOpen = false;

  /** The header is see-through only at the top of the homepage. */
  const updateBackground = () => {
    header.classList.toggle('header--transparent', hasHero && window.scrollY <= 40 && !isMenuOpen);
  };
  const setMenu = (isOpen) => {
    isMenuOpen = isOpen;
    toggle.setAttribute('aria-expanded', isOpen);
    menu.classList.toggle('header__menu--open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    updateBackground();
  };

  find(`.header__link[data-section="${document.body.dataset.section}"]`)?.setAttribute('aria-current', 'page');
  toggle.addEventListener('click', () => setMenu(!isMenuOpen));
  menu.addEventListener('click', (event) => event.target.closest('a, button') && setMenu(false));
  window.addEventListener('keydown', (event) => event.key === 'Escape' && setMenu(false));
  window.addEventListener('scroll', updateBackground, { passive: true });
  updateBackground();
}

/* ==========================================================================
   Homepage services: the photo follows the hovered or focused row
   ========================================================================== */

function initServiceIndex() {
  const rows = findAll('.service-index > li');
  rows.forEach((row) => {
    const activate = () =>
      rows.forEach((other) => other.classList.toggle('service-index__item--active', other === row));
    const link = find('.service-index__link', row);
    link.addEventListener('mouseenter', activate);
    link.addEventListener('focus', activate);
  });
}

/* ==========================================================================
   BRG Process
   Desktop: the section is taller than the screen and its content is sticky, so
   ordinary scrolling turns the wheel. Mobile: a native swipeable row of slides.
   In both cases the scroll position decides which stage is active.
   ========================================================================== */

// Must match the media query of the wheel in styles.css.
const wheelQuery = window.matchMedia('(min-width: 72rem) and (min-height: 40rem)');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function initProcess() {
  const processSection = find('.process');
  if (!processSection) return;

  const wheel = find('.wheel');
  const stages = findAll('.wheel__stage');
  const progressButtons = findAll('.process__progress button');
  const slider = find('.process__slides');
  const slides = findAll('.process__slide');
  const [previousStage, nextStage] = findAll('.process__controls button');
  const lastStage = stages.length - 1;
  let activeStage = 0;

  function updateProcess() {
    const position = wheelQuery.matches
      ? (-processSection.getBoundingClientRect().top / (processSection.offsetHeight - window.innerHeight)) * lastStage
      : slider.scrollLeft / slider.clientWidth;
    activeStage = clamp(Math.round(position), lastStage);

    wheel.style.setProperty('--active', activeStage);
    [stages, progressButtons, slides].forEach((elements) =>
      elements.forEach((element, index) => {
        if (index === activeStage) element.dataset.state = 'active';
        else element.dataset.state = index < activeStage ? 'visited' : 'upcoming';
      }),
    );
    previousStage.disabled = activeStage === 0;
    nextStage.disabled = activeStage === lastStage;
  }

  function goToStage(index) {
    const target = clamp(index, lastStage);
    const behavior = reducedMotionQuery.matches ? 'auto' : 'smooth';

    if (wheelQuery.matches) {
      const start = processSection.getBoundingClientRect().top + window.scrollY;
      const distance = processSection.offsetHeight - window.innerHeight;
      window.scrollTo({ top: start + (distance * target) / lastStage, behavior });
    } else {
      slider.scrollTo({ left: slider.clientWidth * target, behavior });
    }
  }

  stages.forEach((stage, index) => {
    find('.wheel__button', stage).addEventListener('click', () => goToStage(index));
  });
  progressButtons.forEach((button, index) => button.addEventListener('click', () => goToStage(index)));
  previousStage.addEventListener('click', () => goToStage(activeStage - 1));
  nextStage.addEventListener('click', () => goToStage(activeStage + 1));

  window.addEventListener('scroll', updateProcess, { passive: true });
  slider.addEventListener('scroll', updateProcess, { passive: true });
  window.addEventListener('resize', updateProcess);
  updateProcess();
}

/* ==========================================================================
   Project gallery
   ========================================================================== */

function createVideo(source) {
  const video = document.createElement('video');
  Object.assign(video, { src: source, controls: true, autoplay: true, muted: true, playsInline: true });
  return video;
}

function createLargePhoto(thumbnail) {
  const photo = thumbnail.cloneNode();
  photo.loading = 'eager';
  return photo;
}

function initGallery() {
  const lightbox = find('.lightbox');
  if (!lightbox) return;

  const lightboxStage = find('.lightbox__stage');
  const items = findAll('.gallery__item');
  let activeIndex = 0;

  function showItem(index) {
    activeIndex = (index + items.length) % items.length;
    const item = items[activeIndex];
    const { video } = item.dataset;
    lightboxStage.replaceChildren(video ? createVideo(video) : createLargePhoto(find('img', item)));
    find('.lightbox__caption').textContent = find('.gallery__caption', item).textContent;
  }

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      showItem(index);
      lightbox.showModal();
    });
  });

  findAll('[data-step]', lightbox).forEach((button) => {
    button.addEventListener('click', () => showItem(activeIndex + Number(button.dataset.step)));
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showItem(activeIndex - 1);
    if (event.key === 'ArrowRight') showItem(activeIndex + 1);
  });
  find('[data-close]', lightbox).addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => lightboxStage.replaceChildren());
}

/* ==========================================================================
   Contact form
   ========================================================================== */

const fieldRules = {
  name: (value) => value.length > 0,
  phone: (value) => /^\+?[\d\s()-]{6,20}$/.test(value),
  email: (value) => value === '' || /^\S+@\S+\.\S+$/.test(value),
  message: (value) => value.length > 0,
};

/** Resolves to 'sent' or 'mail'; throws when the server does not accept the message. */
async function sendInquiry(values) {
  if (!siteConfig.contactEndpoint) {
    const subject = encodeURIComponent(`BRG Service: ${values.name}`);
    const body = encodeURIComponent([values.name, values.phone, values.email, '', values.message].join('\n'));
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    return 'mail';
  }

  const response = await fetch(siteConfig.contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Inquiry failed with status ${response.status}`);
  return 'sent';
}

function initContactForm() {
  const form = find('.contact-form');
  if (!form) return;

  const submitButton = find('[type="submit"]', form);

  const setFieldError = (name, isInvalid) => {
    form.elements[name].setAttribute('aria-invalid', isInvalid);
    find(`#contact-${name}-error`).hidden = !isInvalid;
  };
  const showResult = (result) => {
    findAll('[data-result]', form).forEach((message) => {
      message.hidden = message.dataset.result !== result;
    });
  };

  form.addEventListener('input', (event) => setFieldError(event.target.name, false));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const names = Object.keys(fieldRules);
    const values = Object.fromEntries(names.map((name) => [name, form.elements[name].value.trim()]));
    const invalid = names.filter((name) => !fieldRules[name](values[name]));

    showResult(null);
    names.forEach((name) => setFieldError(name, invalid.includes(name)));
    if (invalid.length > 0) {
      form.elements[invalid[0]].focus();
      return;
    }

    submitButton.disabled = true;
    try {
      const result = await sendInquiry(values);
      showResult(result);
      window.gtag?.('event', 'generate_lead', { method: result });
      if (result === 'sent') form.reset();
    } catch {
      showResult('failed');
    } finally {
      submitButton.disabled = false;
    }
  });
}

/* ==========================================================================
   Analytics
   ========================================================================== */

function initAnalytics() {
  const { analyticsId } = siteConfig;
  if (!analyticsId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', analyticsId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.append(script);
}

/* ==========================================================================
   Start
   ========================================================================== */

initLanguage();
initHeader();
initServiceIndex();
initProcess();
initGallery();
initContactForm();
initAnalytics();
