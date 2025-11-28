import Observable from '../framework/observable.js';
import { generatePoint, DESTINATIONS, OFFERS_BY_TYPE } from '../mock/point.js';

const POINTS_COUNT = 10;

export default class PointsModel extends Observable {
  #points = Array.from({ length: POINTS_COUNT }, generatePoint);
  #offersByType = OFFERS_BY_TYPE;

  get points() {
    return this.#points;
  }

  // Все доступные destinations из справочника
  get destinations() {
    return DESTINATIONS;
  }

  get destinationNames() {
    return this.destinations.map((destination) => destination.name);
  }

  // Offers в формате массива для PointOpenView
  // [{ type: 'taxi', items: [...] }, { type: 'flight', items: [...] }]
  get offers() {
    return Object.entries(this.#offersByType).map(([type, data]) => ({
      type,
      items: data.offers || []
    }));
  }

  // Оставляем старый метод для совместимости
  getOffersByType(type) {
    return this.#offersByType[type]?.offers || [];
  }
}
