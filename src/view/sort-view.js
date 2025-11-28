import AbstractView from '../framework/view/abstract-view.js';
import { SortType } from '../const.js';

const SORT_ITEMS = [
  { type: SortType.DAY,   label: 'Day',    disabled: false,  modifier: 'day' },
  { type: SortType.EVENT, label: 'Event',  disabled: true,   modifier: 'event' },
  { type: SortType.TIME,  label: 'Time',   disabled: false,  modifier: 'time' },
  { type: SortType.PRICE, label: 'Price',  disabled: false,  modifier: 'price' },
  { type: SortType.OFFER, label: 'Offers', disabled: true,   modifier: 'offer' },
];

const createSortTemplate = (currentSortType) => {
  const itemsMarkup = SORT_ITEMS.map(({ type, label, disabled, modifier }) => `
    <div class="trip-sort__item trip-sort__item--${modifier}">
      <input
        id="sort-${type}"
        class="trip-sort__input visually-hidden"
        type="radio"
        name="trip-sort"
        value="${type}"
        ${disabled ? 'disabled' : ''}
        ${currentSortType === type ? 'checked' : ''}
      >
      <label class="trip-sort__btn" for="sort-${type}">${label}</label>
    </div>
  `).join('');

  return `
    <form class="trip-events__trip-sort trip-sort" action="#" method="get">
      ${itemsMarkup}
    </form>
  `;
};

export default class SortView extends AbstractView {
  #currentSortType;

  constructor(currentSortType) {
    super();
    this.#currentSortType = currentSortType;
  }

  get template() {
    return createSortTemplate(this.#currentSortType);
  }

  setSortTypeChangeHandler(callback) {
    this._callback.sortTypeChange = callback;
    this.element.addEventListener('change', this.#sortTypeChangeHandler);
  }

  #sortTypeChangeHandler = (evt) => {
    const input = evt.target;

    if (input.name !== 'trip-sort') return; // реагируем только на сортировку

    const sortType = input.value;
    this.#currentSortType = sortType;

    this._callback.sortTypeChange(sortType);
  };
}
