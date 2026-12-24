/** <site-footer>: contact email, social links, copyright and the WhatsApp button. */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="section--dark">
        <div class="footer__inner container">
          <img class="footer__logo" src="assets/images/logo.svg" width="824" height="343" alt="BRG Service" loading="lazy" />
          <address><a href="mailto:${siteConfig.email}">${siteConfig.email}</a></address>
          <social-links></social-links>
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
