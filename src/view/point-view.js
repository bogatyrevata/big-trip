// point-view.js
import AbstractView from '../framework/view/abstract-view.js';

export const createPointTemplate = ({type, basePrice, offers: { items: offerItems }, offers2, destination, shortDate, shortStartTime, shortEndTime, isFavorite}) => {
  // Создаем HTML для офферов с деструктуризацией
  const offersHtml = offerItems.length > 0 && offers2.length > 0
    ?
    `<ul class="event__selected-offers">
      ${offerItems.filter(({ id }) => offers2.includes(id)).map(({ title, price }) =>
      `<li class="event__offer">
          <span class="event__offer-title">${title}</span>
          &plus;&euro;&nbsp;
          <span class="event__offer-price">${price}</span>
        </li>
      `).join('')}
    </ul>`
    : '<p>No offers available</p>';

  return `
    <li class="trip-events__item">
      <div class="event">
        <time class="event__date" datetime="2019-03-18">${shortDate}</time>
        <div class="event__type">
          <img class="event__type-icon" width="42" height="42" src="img/icons/${type}.png" alt="Event type icon">
        </div>
        <h3 class="event__title">${type} ${destination.name}</h3>
        <div class="event__schedule">
          <p class="event__time">
            <time class="event__start-time" datetime="${shortStartTime}">${shortStartTime}</time>
            &mdash;
            <time class="event__end-time" datetime="${shortEndTime}">${shortEndTime}</time>
          </p>
        </div>
        <p class="event__price">
          &euro;&nbsp;<span class="event__price-value">${basePrice}</span>
        </p>
        ${offersHtml}
        <button class="event__favorite-btn ${isFavorite ? 'event__favorite-btn--active' : ''}" type="button">
          <span class="visually-hidden">Add to favorite</span>
          <svg class="event__favorite-icon" width="28" height="28" viewBox="0 0 28 28">
            <path d="M14 21l-8.22899 4.3262 1.57159-9.1631L.685209 9.67376 9.8855 8.33688 14 0l4.1145 8.33688 9.2003 1.33688-6.6574 6.48934 1.5716 9.1631L14 21z"/>
          </svg>
        </button>
        <button class="event__rollup-btn" type="button">
          <span class="visually-hidden">Open event</span>
        </button>
      </div>
    </li>
  `;
};

export default class PointView extends AbstractView {
  #point;

  constructor(point) {
    super();
    this.#point = point;
  }

  get template() {
    return createPointTemplate(this.#point);
  }

  setFavoriteClickHandler = (callback) => {
    this._callback.favoriteClick = callback;
    const favoriteButton = this.element.querySelector('.event__favorite-btn');
    if (!favoriteButton) {
      console.error('Favorite button not found:', this.element);
      return;
    }
    favoriteButton.addEventListener('click', this.#favoriteClickHandler);
  };

  setClickHandler = (callback) => {
    this._callback.openPointClick = callback;
    const rollupButton = this.element.querySelector('.event__rollup-btn');
    if (!rollupButton) {
      console.error('Rollup button not found:', this.element);
      return;
    }
    rollupButton.addEventListener('click', this.#clickHandler);
  };

  #clickHandler = (evt) => {
    evt.preventDefault();
    this._callback.openPointClick();
  };

  #favoriteClickHandler = (evt) => {
    evt.preventDefault();
    this._callback.favoriteClick();
  };
}
