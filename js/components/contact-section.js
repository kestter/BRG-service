/**
 * <contact-section>: company details and contact form, used on the homepage and the contact page.
 * Email, phone and social links come from js/config.js. Address and working hours are written here
 * in Georgian and in js/translations.js in English.
 */
function phoneMarkup() {
  const { phone } = siteConfig;
  if (!phone) return '<dd data-i18n="contact.phonePending">დაზუსტდება</dd>';
  return `<dd><a href="tel:${phone.replace(/\s/g, '')}">${phone}</a></dd>`;
}

class ContactSection extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section section--stone">
        <div class="contact-section container">
          <div>
            <h2 class="contact-section__title" data-i18n="contact.prompt">გეგმავთ რემონტს ან მშენებლობას?</h2>
            <p class="contact-section__text" data-i18n="contact.invitation">გაგვიზიარეთ თქვენი იდეები და სურვილები.</p>
            <dl class="contact-section__details">
              <div>
                <dt data-i18n="contact.email">ელფოსტა</dt>
                <dd><a href="mailto:${siteConfig.email}">${siteConfig.email}</a></dd>
              </div>
              <div>
                <dt data-i18n="contact.phone">ტელეფონი</dt>
                ${phoneMarkup()}
              </div>
              <div>
                <dt data-i18n="contact.address">მისამართი</dt>
                <dd data-i18n="contact.addressValue">დაზუსტდება</dd>
              </div>
              <div>
                <dt data-i18n="contact.hours">სამუშაო საათები</dt>
                <dd data-i18n="contact.hoursValue">დაზუსტდება</dd>
              </div>
              <div>
                <dt data-i18n="contact.social">სოციალური ქსელები</dt>
                <dd><social-links></social-links></dd>
              </div>
            </dl>
          </div>

          <form class="contact-form" novalidate>
            <div class="contact-form__field">
              <label for="contact-name" data-i18n="contact.form.name">სახელი</label>
              <input id="contact-name" name="name" type="text" autocomplete="name" aria-describedby="contact-name-error" required />
              <p id="contact-name-error" class="contact-form__error" hidden data-i18n="contact.error.name">გთხოვთ, მიუთითოთ სახელი.</p>
            </div>
            <div class="contact-form__field">
              <label for="contact-phone" data-i18n="contact.form.phone">ტელეფონი</label>
              <input id="contact-phone" name="phone" type="tel" autocomplete="tel" aria-describedby="contact-phone-error" required />
              <p id="contact-phone-error" class="contact-form__error" hidden data-i18n="contact.error.phone">გთხოვთ, მიუთითოთ ტელეფონის სწორი ნომერი.</p>
            </div>
            <div class="contact-form__field">
              <label for="contact-email" data-i18n="contact.form.email">ელფოსტა (არასავალდებულო)</label>
              <input id="contact-email" name="email" type="email" autocomplete="email" aria-describedby="contact-email-error" />
              <p id="contact-email-error" class="contact-form__error" hidden data-i18n="contact.error.email">გთხოვთ, შეამოწმოთ ელფოსტის მისამართი.</p>
            </div>
            <div class="contact-form__field">
              <label for="contact-message" data-i18n="contact.form.message">შეტყობინება</label>
              <textarea id="contact-message" name="message" rows="4" aria-describedby="contact-message-error" required></textarea>
              <p id="contact-message-error" class="contact-form__error" hidden data-i18n="contact.error.message">გთხოვთ, მოკლედ აღწეროთ თქვენი პროექტი.</p>
            </div>
            <div class="contact-form__footer">
              <button class="button button--primary" type="submit" data-i18n="contact.form.submit">გაგზავნა</button>
              <div class="contact-form__status" role="status">
                <p data-result="sent" hidden data-i18n="contact.result.sent">გმადლობთ, თქვენი შეტყობინება გაგზავნილია. მალე დაგიკავშირდებით.</p>
                <p data-result="mail" hidden data-i18n="contact.result.mail">შეტყობინება მზადაა თქვენს ელფოსტის პროგრამაში. დასასრულებლად გაგზავნეთ იგი იქიდან.</p>
                <p data-result="failed" hidden data-i18n="contact.result.failed">შეტყობინება ვერ გაიგზავნა. სცადეთ ხელახლა ან მოგვწერეთ ელფოსტაზე.</p>
              </div>
            </div>
          </form>
        </div>
      </section>
    `;
  }
}

customElements.define('contact-section', ContactSection);
