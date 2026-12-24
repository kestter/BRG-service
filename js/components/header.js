/** <site-header>: logo, navigation and language switch, identical on every page. */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <a class="skip-link" href="#main" data-i18n="actions.skipToContent">მთავარ შინაარსზე გადასვლა</a>
      <header class="header">
        <div class="header__inner container">
          <a class="header__logo" href="index.html">
            <img src="assets/images/logo.svg" width="824" height="343" alt="BRG Service" />
          </a>
          <button class="header__toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="მენიუ" data-i18n-aria-label="nav.menu">
            <span></span>
            <span></span>
          </button>
          <div id="site-menu" class="header__menu">
            <nav aria-label="მთავარი ნავიგაცია" data-i18n-aria-label="nav.label">
              <ul class="header__links">
                <li><a class="header__link" href="index.html" data-section="home" data-i18n="nav.home">მთავარი</a></li>
                <li><a class="header__link" href="aboutus.html" data-section="about" data-i18n="about.title">ჩვენ შესახებ</a></li>
                <li><a class="header__link" href="standard.html" data-section="standard" data-i18n="nav.standard">ბი არ ჯი სტანდარტი</a></li>
                <li><a class="header__link" href="services.html" data-section="services" data-i18n="nav.services">მომსახურებები</a></li>
                <li><a class="header__link" href="projects.html" data-section="projects" data-i18n="nav.projects">პროექტები</a></li>
                <li><a class="header__link" href="blog.html" data-section="blog" data-i18n="nav.blog">ბლოგი</a></li>
                <li><a class="header__link" href="contact.html" data-section="contact" data-i18n="nav.contact">კონტაქტი</a></li>
              </ul>
            </nav>
            <div class="language-switch">
              <button type="button" lang="ka" data-language="ka" aria-label="ქართული">KA</button>
              <button type="button" lang="en" data-language="en" aria-label="English">EN</button>
            </div>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define('site-header', SiteHeader);
