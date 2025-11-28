import SortView from '../view/sort-view.js';
import PointListView from '../view/point-list-view.js';
import { render, RenderPosition } from '../framework/render.js';
import { updateItem } from '../mock/utils.js';
import PointPresenter from './point-presenter.js';
import noPointsView from '../view/no-points-view.js';
import RouteView from '../view/route-view.js';
import { sortPointUp, sortPointDown, sortByDay, sortByTime, sortByPrice } from '../utils/point.js';
import { SortType } from '../const.js';
import { filter } from '../utils/filter.js';
import FilterView from '../view/filter-view.js';

export default class TripPresenter {
  #pointListComponent = new PointListView();
  #noPointsComponent = new noPointsView();
  #headerRouteView = new RouteView();
  #sortComponent = new SortView();
  #pointContainer = null;
  #pointsModel = null;
  #pointsData = [];
  #pointPresenter = new Map();
  #currentSortType = SortType.DAY;
  #sourcedTripPoints = [];
  #destinations = [];
  #offersByType = [];
  #filterModel = null;

  constructor(pointContainer) {
    this.#pointContainer = pointContainer;
  }

  init(pointsModel, filterModel) {
    this.#pointsModel = pointsModel;
    this.#filterModel = filterModel;
    // Получаем точки из модели
    this.#pointsData = this.#pointsModel.points;

    // Создаем копию исходных точек для сброса сортировки
    this.#sourcedTripPoints = [...this.#pointsModel.points];

    // Получаем destinations и offers из модели
    this.#destinations = this.#pointsModel.destinations;
    this.#offersByType = this.#pointsModel.offers;

    this.#renderTrip();
  }

  #handlePointChange = (action) => {
      // Если это простое обновление (изменение isFavorite и т.д.)
      if (!action.actionType) {
        this.#pointsData = updateItem(this.#pointsData, action);
        this.#sourcedTripPoints = updateItem(this.#sourcedTripPoints, action);
        this.#pointPresenter.get(action.id).init(action);
        return;
      }

      // Обработка действий с типом
      switch (action.actionType) {
        case 'DELETE_POINT':
          this.#handlePointDelete(action.update);
          break;
      }
    };


  #handlePointDelete = (point) => {
    // Удаляем из данных
    this.#pointsData = this.#pointsData.filter((p) => p.id !== point.id);
    this.#sourcedTripPoints = this.#sourcedTripPoints.filter((p) => p.id !== point.id);

    // Удаляем презентер и DOM элемент
    const presenter = this.#pointPresenter.get(point.id);
    if (presenter) {
      presenter.destroy();
      this.#pointPresenter.delete(point.id);
    }
  };

  #sortPoints = (sortType) => {
    switch (sortType) {
      case SortType.DAY:
        this.#pointsData.sort(sortByDay);
        break;
      case SortType.TIME:
        this.#pointsData.sort(sortByTime);
        break;
      case SortType.PRICE:
        this.#pointsData.sort(sortByPrice);
        break;
      default:
        this.#pointsData = [...this.#sourcedTripPoints];
    }
    this.#currentSortType = sortType;
  };

  #renderHeader() {
    render(this.#headerRouteView, document.querySelector('.trip-main'), RenderPosition.AFTERBEGIN);
  }

  #handleSortTypeChange = (sortType) => {
    if (this.#currentSortType === sortType) {
      return;
    }
    this.#sortPoints(sortType);
    this.#clearTrip();
    this.#renderPoints();
  };

  #renderSort() {
    this.#sortComponent = new SortView(this.#currentSortType);
    render(this.#sortComponent, this.#pointContainer);
    this.#sortComponent.setSortTypeChangeHandler(this.#handleSortTypeChange);
  }

  #renderPoints() {
    render(this.#pointListComponent, this.#pointContainer, RenderPosition.BEFOREEND);
    this.#pointsData.forEach((point) => this.#renderPoint(point));
  }

  #renderNoPoints() {
    render(this.#noPointsComponent, this.#pointContainer);
  }

  #renderPoint = (point) => {
    const pointPresenter = new PointPresenter(
      this.#pointListComponent.element,
      this.#handlePointChange,
      this.#destinations,
      this.#offersByType,
      this.#handleModeChange  // ← добавляем колбэк для закрытия других форм
    );
    pointPresenter.init(point);
    this.#pointPresenter.set(point.id, pointPresenter);
  };

  // Закрываем все открытые формы, кроме текущей
  #handleModeChange = (currentPointId) => {
    this.#pointPresenter.forEach((presenter, id) => {
      if (id !== currentPointId) {  // ← проверяем ID
        presenter.resetView();
      }
    });
  };

  #renderTrip() {
    if (this.#pointsData.length > 0) {
      this.#renderHeader();
      this.#renderSort();
      this.#renderPoints();
    } else {
      this.#renderNoPoints();
    }
  };

  #clearTrip = () => {
    this.#pointPresenter.forEach((presenter) => presenter.destroy());
    this.#pointPresenter.clear();
  };
}
