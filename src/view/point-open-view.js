import AbstractStatefulView from '../framework/view/abstract-stateful-view.js';
import flatpickr from 'flatpickr';

import 'flatpickr/dist/flatpickr.min.css';


export const createOpenPointTemplate = (
  { offers, offers2, type, destination, dateFrom, dateTo, basePrice },
  destinations
) => {
  // Генерация опций для datalist из всех destinations
  const destinationOptionsHtml = destinations
    .map((dest) => `<option value="${dest.name}"></option>`)
    .join('');

  // Проверяем, что destination существует
  const destinationName = destination ? destination.name : '';

  // Создаем HTML для офферов
  const offersHtml = offers && offers.items && offers.items.length > 0
    ? offers.items.map(({ title, price, id }) => `
        <div class="event__offer-selector">
          <input class="event__offer-checkbox visually-hidden" id="event-offer-${id}" type="checkbox" name="event-offer" value="${id}" ${offers2.includes(id) ? 'checked' : ''}>
          <label class="event__offer-label" for="event-offer-${id}">
            <span class="event__offer-title">${title}</span>
            &plus;&euro;&nbsp;
            <span class="event__offer-price">${price}</span>
          </label>
        </div>
      `).join('')
    : '<p>No offers available</p>';

  // Генерация HTML для картинок
  const picturesHtml = destination && destination.pictures && destination.pictures.length > 0
    ? destination.pictures
      .map((picture) => `
        <img class="event__photo" src="${picture.src}" alt="${picture.description}">
      `)
      .join('')
    : '<p>No pictures available</p>';

  // Описание destination
  const descriptionHtml = destination && destination.description
    ? destination.description
    : 'No description available';

  return `<li class="trip-events__item">
    <form class="event event--edit" action="#" method="post">
      <header class="event__header">
        <div class="event__type-wrapper">
          <label class="event__type  event__type-btn" for="event-type-toggle-1">
            <span class="visually-hidden">Choose event type</span>
            <img class="event__type-icon" width="17" height="17" src="img/icons/${type}.png" alt="Event type icon">
          </label>
          <input class="event__type-toggle  visually-hidden" id="event-type-toggle-1" type="checkbox">

          <div class="event__type-list">
            <fieldset class="event__type-group">
              <legend class="visually-hidden">Event type</legend>

              <div class="event__type-item">
                <input id="event-type-taxi-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="taxi" ${type === 'taxi' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--taxi" for="event-type-taxi-1">Taxi</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-bus-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="bus" ${type === 'bus' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--bus" for="event-type-bus-1">Bus</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-train-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="train" ${type === 'train' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--train" for="event-type-train-1">Train</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-ship-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="ship" ${type === 'ship' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--ship" for="event-type-ship-1">Ship</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-drive-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="drive" ${type === 'drive' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--drive" for="event-type-drive-1">Drive</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-flight-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="flight" ${type === 'flight' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--flight" for="event-type-flight-1">Flight</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-check-in-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="check-in" ${type === 'check-in' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--check-in" for="event-type-check-in-1">Check-in</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-sightseeing-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="sightseeing" ${type === 'sightseeing' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--sightseeing" for="event-type-sightseeing-1">Sightseeing</label>
              </div>

              <div class="event__type-item">
                <input id="event-type-restaurant-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="restaurant" ${type === 'restaurant' ? 'checked' : ''}>
                <label class="event__type-label  event__type-label--restaurant" for="event-type-restaurant-1">Restaurant</label>
              </div>
            </fieldset>
          </div>
        </div>

        <div class="event__field-group  event__field-group--destination">
          <label class="event__label  event__type-output" for="event-destination-1">
            ${type}
          </label>
          <input class="event__input  event__input--destination"
            id="event-destination-1"
            type="text"
            name="event-destination"
            value="${destinationName}"
            list="destination-list-1"
            autocomplete="off">
          <datalist id="destination-list-1">
            ${destinationOptionsHtml}
          </datalist>
        </div>

        <div class="event__field-group  event__field-group--time">
          <label class="visually-hidden" for="event-start-time-1">From</label>
          <input class="event__input  event__input--time" id="event-start-time-1" type="text" name="event-start-time" value="${dateFrom}">
          &mdash;
          <label class="visually-hidden" for="event-end-time-1">To</label>
          <input class="event__input  event__input--time" id="event-end-time-1" type="text" name="event-end-time" value="${dateTo}">
        </div>

        <div class="event__field-group  event__field-group--price">
          <label class="event__label" for="event-price-1">
            <span class="visually-hidden">Price</span>
            &euro;
          </label>
          <input class="event__input  event__input--price" id="event-price-1" type="text" name="event-price" value="${basePrice}">
        </div>

        <button class="event__save-btn  btn  btn--blue" type="submit">Save</button>
        <button class="event__reset-btn" type="reset">Delete</button>
        <button class="event__rollup-btn" type="button">
          <span class="visually-hidden">Open event</span>
        </button>
      </header>
      <section class="event__details">
        <section class="event__section  event__section--offers">
          <h3 class="event__section-title  event__section-title--offers">Offers</h3>

          <div class="event__available-offers">
            ${offersHtml}
          </div>
        </section>

        <section class="event__section event__section--destination">
          <h3 class="event__section-title event__section-title--destination">Destination</h3>
          <p class="event__destination-description">${descriptionHtml}</p>
          <div class="event__photos-container">
            <div class="event__photos-tape">
              ${picturesHtml}
            </div>
          </div>
        </section>
      </section>
    </form>
  </li>`;
};

export default class PointOpenView extends AbstractStatefulView {
  #datepicker = null;
  #destinations = null;
  #offersByType = null;

  constructor(point, destinations, offersByType) {
    super();

    this.#destinations = destinations;
    this.#offersByType = offersByType;

    this._state = PointOpenView.parsePointToState({
      ...point,
      startTime: point.startTime || new Date(),
      endTime: point.endTime || new Date(),
    });

    this.#setDatepicker();
  }

  get template() {
    return createOpenPointTemplate(this._state, this.#destinations);
  }

  // Обработчик изменения цены
  #priceInputHandler() {
    this.element.querySelector('.event__input--price')
      .addEventListener('input', (evt) => {
        const inputValue = evt.target.value;
        const parsedValue = parseInt(inputValue, 10);

        if (!isNaN(parsedValue) && parsedValue >= 0) {
          this._setState({ basePrice: parsedValue });
        }
      });
  }

  // Обработчик изменения типа события
  #typeChangeHandler() {
    this.element.querySelectorAll('.event__type-input').forEach((input) => {
      input.addEventListener('change', (evt) => {
        const newType = evt.target.value;

        // Находим offers для нового типа
        const newOffers = this.#offersByType.find(
          (offer) => offer.type === newType
        );

        this.updateElement({
          type: newType,
          offers: newOffers || { items: [] },
          offers2: [] // Сбрасываем выбранные offers при смене типа
        });
      });
    });
  }

  // Обработчик изменения destination
  #destinationChangeHandler() {
    this.element.querySelector('.event__input--destination')
      .addEventListener('change', (evt) => {
        const inputValue = evt.target.value;

        // Находим полный объект destination по имени
        const newDestination = this.#destinations.find(
          (dest) => dest.name === inputValue
        );

        if (newDestination) {
          this.updateElement({ destination: newDestination });
        }
      });
  }

  // Обработчик выбора offers
  #offersChangeHandler() {
    this.element.querySelectorAll('.event__offer-checkbox').forEach((checkbox) => {
      checkbox.addEventListener('change', (evt) => {
        const offerId = parseInt(evt.target.value, 10);
        const isChecked = evt.target.checked;

        let newOffers2 = [...this._state.offers2];

        if (isChecked) {
          newOffers2.push(offerId);
        } else {
          newOffers2 = newOffers2.filter((id) => id !== offerId);
        }

        this._setState({ offers2: newOffers2 });
      });
    });
  }

  // Перегружаем метод родителя removeElement
  removeElement = () => {
    super.removeElement();

    if (this.#datepicker) {
      this.#datepicker.start.destroy();
      this.#datepicker.end.destroy();
      this.#datepicker = null;
    }
  };

  // Преобразование данных точки в состояние с флагами
  static parsePointToState = (point) => ({
    ...point,
    isStartTime: point.startTime !== null,
    isEndTime: point.endTime !== null,
    isDestination: point.destination !== null,
    isType: point.type !== null,
  });

  // Преобразование состояния обратно в данные точки
  static parseStateToPoint = (state) => {
    const point = { ...state };

    if (!point.isStartTime) {
      point.startTime = null;
    }

    if (!point.isEndTime) {
      point.endTime = null;
    }

    if (!point.isDestination) {
      point.destination = null;
    }

    delete point.isStartTime;
    delete point.isEndTime;
    delete point.isDestination;
    delete point.isType;

    return point;
  };

  // Установка календаря
  #setDatepicker = () => {
    const startInput = this.element.querySelector('#event-start-time-1');
    const endInput = this.element.querySelector('#event-end-time-1');

    this.#datepicker = {
      start: flatpickr(startInput, {
        enableTime: true,
        dateFormat: 'd/m/y H:i',
        defaultDate: this._state.startTime,
        onChange: ([date]) => this.updateElement({ startTime: date }),
      }),
      end: flatpickr(endInput, {
        enableTime: true,
        dateFormat: 'd/m/y H:i',
        defaultDate: this._state.endTime,
        onChange: ([date]) => this.updateElement({ endTime: date }),
      }),
    };
  };

  // Восстановление обработчиков после перерисовки элемента
  _restoreHandlers = () => {
    this.#typeChangeHandler();
    this.#destinationChangeHandler();
    this.#offersChangeHandler();
    this.#setDatepicker();
    this.#priceInputHandler();
  };

  // Обработчик сохранения точки
  setSaveClickHandler(callback) {
    this._callback.savePointClick = callback;
    this.element.querySelector('.event__save-btn')
      .addEventListener('click', (evt) => {
        evt.preventDefault();
        this._callback.savePointClick?.(PointOpenView.parseStateToPoint(this._state));
      });
  }
  // Обработчик удаления точки
  setDeleteClickHandler(callback) {
  this._callback.deletePointClick = callback;
  this.element.querySelector('.event__reset-btn')
    .addEventListener('click', (evt) => {
      evt.preventDefault();
      this._callback.deletePointClick?.(PointOpenView.parseStateToPoint(this._state));
    });
  }
  // Обработчик закрытия формы точки
  setOpenClickHandler(callback) {
    this._restoreHandlers();
    this._callback.closePointClick = callback;
    this.element.querySelector('.event__rollup-btn')
      .addEventListener('click', (evt) => {
        evt.preventDefault();
        this._callback.closePointClick();
      });
  }
}
