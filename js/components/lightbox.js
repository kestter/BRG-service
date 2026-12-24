/** <photo-lightbox>: full-screen viewer for the project galleries. Opened from js/main.js. */
class PhotoLightbox extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <dialog class="lightbox" aria-label="ფოტო და ვიდეოგალერეა" data-i18n-aria-label="projects.gallery">
        <div class="lightbox__stage"></div>
        <div class="lightbox__bar">
          <p class="lightbox__caption"></p>
          <div class="lightbox__controls">
            <button type="button" data-step="-1" aria-label="წინა" data-i18n-aria-label="actions.previous"><svg class="icon" width="22" height="22" aria-hidden="true"><use href="#icon-arrow-left" /></svg></button>
            <button type="button" data-step="1" aria-label="შემდეგი" data-i18n-aria-label="actions.next"><svg class="icon" width="22" height="22" aria-hidden="true"><use href="#icon-arrow-right" /></svg></button>
            <button type="button" data-close aria-label="დახურვა" data-i18n-aria-label="actions.close"><svg class="icon" width="22" height="22" aria-hidden="true"><use href="#icon-close" /></svg></button>
          </div>
        </div>
      </dialog>
    `;
  }
}

customElements.define('photo-lightbox', PhotoLightbox);
