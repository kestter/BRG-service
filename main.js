/* ==========================================================================
   Settings
   ========================================================================== */

const CONTACT_EMAIL = 'info@brgservice.ge';

// URL that receives the contact form as a JSON POST: a form service now, an Odoo CRM
// webhook later. While empty, the form opens the visitor's email app instead.
const CONTACT_ENDPOINT = '';

// Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. While empty, nothing is loaded.
const ANALYTICS_ID = '';

/* ==========================================================================
   Helpers
   ========================================================================== */

const find = (selector, parent = document) => parent.querySelector(selector);
const findAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const clamp = (value, max) => Math.min(Math.max(value, 0), max);

/* ==========================================================================
   Language
   Georgian is written in the HTML, English in data-en attributes. The English
   version has its own address: ?lang=en
   ========================================================================== */

const translatedAttributes = ['alt', 'aria-label'];

const translations = [
  ...findAll('[data-en]').map((element) => ({
    ka: element.textContent,
    en: element.dataset.en,
    apply: (text) => {
      element.textContent = text;
    },
  })),
  ...translatedAttributes.flatMap((attribute) =>
    findAll(`[data-en-${attribute}]`).map((element) => ({
      ka: element.getAttribute(attribute),
      en: element.getAttribute(`data-en-${attribute}`),
      apply: (text) => element.setAttribute(attribute, text),
    })),
  ),
];

function setLanguage(language) {
  document.documentElement.lang = language;
  translations.forEach((item) => item.apply(item[language]));
  findAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.language === language);
  });
}

function switchLanguage(language) {
  const url = new URL(window.location.href);
  if (language === 'en') url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  window.history.replaceState(window.history.state, '', url);

  setLanguage(language);
  updatePageMeta();
}

/* ==========================================================================
   Pages
   Addresses look like #/projects or #/projects/two-private-houses. An optional
   second part scrolls to an element: #/services#interior
   ========================================================================== */

const main = find('#main');
const pageBlocks = findAll('[data-pages]');
const scrollPositions = new Map();
let currentPage = null;
let openedByLink = false;

function readAddress() {
  const [path, anchor] = window.location.hash.replace(/^#\/?/, '').split('#');
  return { page: path.replace(/\/$/, '') || 'home', anchor };
}

/** "projects/*" in data-pages matches every address below projects/. */
function belongsTo(block, page) {
  return block.dataset.pages
    .split(' ')
    .some((name) => (name.endsWith('/*') ? page.startsWith(name.slice(0, -1)) : name === page));
}

function updatePageMeta() {
  const isShown = (element) => !element.closest('[hidden]');
  const title = findAll('h1', main).find(isShown).textContent.replace(/\.$/, '');
  const summary = findAll('.project__description, .page-header__subtitle, .hero__text', main).find(isShown);
  const brand = document.documentElement.lang === 'ka' ? 'ბი არ ჯი სერვისი' : 'BRG Service';

  document.title = `${title} | ${brand}`;
  if (summary) find('meta[name="description"]').content = summary.textContent;
}

function showPage() {
  const { page: requested, anchor } = readAddress();
  const exists = pageBlocks.some((block) => block.dataset.pages.split(' ').includes(requested));
  const page = exists ? requested : 'not-found';

  if (currentPage) scrollPositions.set(currentPage, window.scrollY);
  currentPage = page;

  pageBlocks.forEach((block) => {
    block.hidden = !belongsTo(block, page);
  });
  findAll('.header__link').forEach((link) => {
    const isCurrent = link.hash === (page === 'home' ? '#/' : `#/${page.split('/')[0]}`);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  updatePageMeta();

  // Links open a page at the top; the browser's back button returns to the earlier position.
  if (anchor) document.getElementById(anchor)?.scrollIntoView();
  else window.scrollTo(0, openedByLink ? 0 : (scrollPositions.get(page) ?? 0));
  if (openedByLink) main.focus({ preventScroll: true });
  openedByLink = false;

  updateHeader();
  updateProcess();
}

function initPages() {
  window.history.scrollRestoration = 'manual';
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#/"]');
    if (!link) return;
    closeMenu();
    if (link.hash === window.location.hash) window.scrollTo(0, 0);
    else openedByLink = true;
  });
  find('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    main.focus();
  });
  window.addEventListener('hashchange', showPage);
}

/* ==========================================================================
   Header and mobile menu
   ========================================================================== */

const header = find('.header');
const menu = find('.header__menu');
const menuToggle = find('.header__toggle');

/** The header is see-through only at the top of the homepage. */
function updateHeader() {
  const isMenuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  const isOverHero = currentPage === 'home' && window.scrollY <= 40;
  header.classList.toggle('header--transparent', isOverHero && !isMenuOpen);
}

function setMenu(isOpen) {
  menuToggle.setAttribute('aria-expanded', isOpen);
  menu.classList.toggle('header__menu--open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  updateHeader();
}

function closeMenu() {
  setMenu(false);
}

function initHeader() {
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  window.addEventListener('keydown', (event) => event.key === 'Escape' && closeMenu());
  window.addEventListener('scroll', updateHeader, { passive: true });
  findAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      switchLanguage(button.dataset.language);
      closeMenu();
    });
  });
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

const processSection = find('.process');
const wheel = find('.wheel');
const stages = findAll('.wheel__stage');
const progressButtons = findAll('.process__progress button');
const slider = find('.process__slides');
const slides = findAll('.process__slide');
const [previousStage, nextStage] = findAll('.process__controls button');
const lastStage = stages.length - 1;
let activeStage = 0;

function updateProcess() {
  if (processSection.hidden) return;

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

function initProcess() {
  stages.forEach((stage, index) => {
    find('.wheel__button', stage).addEventListener('click', () => goToStage(index));
  });
  progressButtons.forEach((button, index) => button.addEventListener('click', () => goToStage(index)));
  previousStage.addEventListener('click', () => goToStage(activeStage - 1));
  nextStage.addEventListener('click', () => goToStage(activeStage + 1));

  window.addEventListener('scroll', updateProcess, { passive: true });
  slider.addEventListener('scroll', updateProcess, { passive: true });
  window.addEventListener('resize', updateProcess);
}

/* ==========================================================================
   Project gallery
   ========================================================================== */

const lightbox = find('.lightbox');
const lightboxStage = find('.lightbox__stage');
let galleryItems = [];
let galleryIndex = 0;

function createVideo(source) {
  const video = document.createElement('video');
  Object.assign(video, { src: source, controls: true, autoplay: true, muted: true, playsInline: true });
  return video;
}

function createLargePhoto(thumbnail) {
  const photo = thumbnail.cloneNode();
  photo.sizes = '100vw';
  photo.loading = 'eager';
  return photo;
}

function showGalleryItem(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[galleryIndex];
  const { video } = item.dataset;
  lightboxStage.replaceChildren(video ? createVideo(video) : createLargePhoto(find('img', item)));
  find('.lightbox__caption').textContent = find('.gallery__caption', item).textContent;
}

function initGalleries() {
  findAll('.gallery').forEach((gallery) => {
    const items = findAll('.gallery__item', gallery);
    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        galleryItems = items;
        showGalleryItem(index);
        lightbox.showModal();
      });
    });
  });

  findAll('[data-step]', lightbox).forEach((button) => {
    button.addEventListener('click', () => showGalleryItem(galleryIndex + Number(button.dataset.step)));
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showGalleryItem(galleryIndex - 1);
    if (event.key === 'ArrowRight') showGalleryItem(galleryIndex + 1);
  });
  find('[data-close]', lightbox).addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => lightboxStage.replaceChildren());
  window.addEventListener('hashchange', () => lightbox.close());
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
  if (!CONTACT_ENDPOINT) {
    const subject = encodeURIComponent(`BRG Service: ${values.name}`);
    const body = encodeURIComponent([values.name, values.phone, values.email, '', values.message].join('\n'));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    return 'mail';
  }

  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Inquiry failed with status ${response.status}`);
  return 'sent';
}

function initContactForm() {
  const form = find('.contact-form');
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
  if (!ANALYTICS_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', ANALYTICS_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.append(script);
}

/* ==========================================================================
   Start
   ========================================================================== */

find('#current-year').textContent = new Date().getFullYear();
setLanguage(new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ka');
initPages();
initHeader();
initServiceIndex();
initProcess();
initGalleries();
initContactForm();
initAnalytics();
showPage();
