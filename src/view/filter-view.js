import AbstractView from '../framework/view/abstract-view.js';
import { FilterType } from '../const.js';

const createFilterTemplate = (currentFilter) => (
  `<form class="trip-filters" action="#" method="get">

    ${Object.values(FilterType).map((type) => `
      <div class="trip-filters__filter">
        <input
          id="filter-${type}"
          class="trip-filters__filter-input visually-hidden"
          type="radio"
          name="trip-filter"
          value="${type}"
          ${currentFilter === type ? 'checked' : ''}
        >
        <label class="trip-filters__filter-label" for="filter-${type}">
          ${type[0].toUpperCase() + type.slice(1)}
        </label>
      </div>
    `).join('')}

    <button class="visually-hidden" type="submit">Accept filter</button>
  </form>`
);

export default class FilterView extends AbstractView {
  #currentFilter = null;
  #filterChangeHandler = null;

  constructor(currentFilter) {
    super();
    this.#currentFilter = currentFilter;
  }

  get template() {
    return createFilterTemplate(this.#currentFilter);
  }

  setFilterChangeHandler = (callback) => {
    this.#filterChangeHandler = callback;

    this.element.addEventListener('change', (evt) => {
      if (evt.target.name !== 'trip-filter') {
        return;
      }
      this.#filterChangeHandler(evt.target.value);
    });
  };
}
