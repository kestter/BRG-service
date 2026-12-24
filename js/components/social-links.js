/** <social-links>: icons linking to the profiles set in js/config.js. */
class SocialLinks extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <ul class="social-links">
        <li>
          <a href="${siteConfig.facebook}" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg width="22" height="22" fill="currentColor" aria-hidden="true"><use href="#icon-facebook" /></svg>
          </a>
        </li>
        <li>
          <a href="${siteConfig.instagram}" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="22" height="22" fill="currentColor" aria-hidden="true"><use href="#icon-instagram" /></svg>
          </a>
        </li>
        <li>
          <a href="${siteConfig.linkedin}" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="22" height="22" fill="currentColor" aria-hidden="true"><use href="#icon-linkedin" /></svg>
          </a>
        </li>
      </ul>
    `;
  }
}

customElements.define('social-links', SocialLinks);
