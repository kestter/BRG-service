/** <site-footer>: quick links, contact email, social links, copyright and the WhatsApp button. */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="section--dark">
        <div class="footer__inner container">
          <img class="footer__logo" src="assets/images/logo.svg" width="824" height="343" alt="BRG Service" loading="lazy" />
          <nav aria-labelledby="footer-links-title">
            <h2 id="footer-links-title" class="footer__title" data-i18n="footer.quickLinks">სწრაფი ბმულები</h2>
            <ul class="footer__links">
              <li><a href="index.html" data-i18n="nav.home">მთავარი</a></li>
              <li><a href="aboutus.html" data-i18n="about.title">ჩვენ შესახებ</a></li>
              <li><a href="standard.html" data-i18n="nav.standard">ბი არ ჯი სტანდარტი</a></li>
              <li><a href="services.html" data-i18n="nav.services">მომსახურებები</a></li>
              <li><a href="projects.html" data-i18n="nav.projects">პროექტები</a></li>
              <li><a href="blog.html" data-i18n="nav.blog">ბლოგი</a></li>
              <li><a href="contact.html" data-i18n="nav.contact">კონტაქტი</a></li>
            </ul>
          </nav>
          <div>
            <h2 class="footer__title" data-i18n="nav.contact">კონტაქტი</h2>
            <address><a href="mailto:${siteConfig.email}">${siteConfig.email}</a></address>
            <social-links></social-links>
          </div>
          <p class="footer__copyright">
            © ${new Date().getFullYear()} <span data-i18n="footer.rights">ბი არ ჯი სერვისი. ყველა უფლება დაცულია.</span>
          </p>
        </div>
      </footer>
      <a class="whatsapp-button" href="https://wa.me/${siteConfig.whatsapp}" target="_blank" rel="noreferrer" aria-label="მოგვწერეთ WhatsApp-ზე" data-i18n-aria-label="actions.openWhatsapp" ${siteConfig.whatsapp ? '' : 'hidden'}>
        <svg width="26" height="26" fill="currentColor" aria-hidden="true"><use href="#icon-whatsapp" /></svg>
      </a>
    `;
  }
}

customElements.define('site-footer', SiteFooter);
