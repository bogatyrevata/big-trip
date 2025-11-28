import PointView from '../view/point-view.js';
import PointOpenView from '../view/point-open-view.js';
import { render, RenderPosition, replace, remove } from '../framework/render.js';

export default class PointPresenter {
  #point = null;
  #pointListContainer = null;
  #pointComponent = null;
  #pointOpenComponent = null;
  #changeData = null;
  #destinations = null;
  #offersByType = null;
  #changeMode = null;
  #mode = 'DEFAULT';  // DEFAULT или EDITING

  constructor(pointListContainer, changeData, destinations, offersByType, changeMode) {
    this.#pointListContainer = pointListContainer;
    this.#changeData = changeData;
    this.#destinations = destinations;
    this.#offersByType = offersByType;
    this.#changeMode = changeMode;
  }

  init = (point) => {
    this.#point = point;

    const prevPointComponent = this.#pointComponent;
    const prevPointOpenComponent = this.#pointOpenComponent;

    this.#pointComponent = new PointView(point);
    this.#pointOpenComponent = new PointOpenView(
      point,
      this.#destinations,
      this.#offersByType
    );

    this.#pointComponent.setClickHandler(this.#clickHandler);
    this.#pointComponent.setFavoriteClickHandler(this.#handleFavoriteClick);

    this.#pointOpenComponent.setCloseClickHandler(this.#closeClickHandler);
    this.#pointOpenComponent.setSaveClickHandler(this.#saveClickHandler);
    this.#pointOpenComponent.setDeleteClickHandler(this.#deleteClickHandler);

    if (prevPointComponent === null || prevPointOpenComponent === null) {
      render(this.#pointComponent, this.#pointListContainer, RenderPosition.BEFOREEND);
      return;
    }

    if (this.#pointListContainer.contains(prevPointComponent.element)) {
      replace(this.#pointComponent, prevPointComponent);
    }

    if (this.#pointListContainer.contains(prevPointOpenComponent.element)) {
      replace(this.#pointOpenComponent, prevPointOpenComponent);
    }

    remove(prevPointComponent);
    remove(prevPointOpenComponent);
  };

  destroy = () => {
    remove(this.#pointComponent);
    remove(this.#pointOpenComponent);
  };

  #replacePointToForm = () => {
    this.#changeMode(this.#point.id);  // ← передаём ID текущей точки
    this.#pointListContainer.replaceChild(this.#pointOpenComponent.element, this.#pointComponent.element);
    this.#mode = 'EDITING';
    document.addEventListener('keydown', this.onEscKeyDown);
  };

  #replaceFormToPoint = () => {
    this.#pointComponent = new PointView(this.#point);
    this.#pointComponent.setClickHandler(this.#clickHandler);
    this.#pointComponent.setFavoriteClickHandler(this.#handleFavoriteClick);
    replace(this.#pointComponent, this.#pointOpenComponent);
    this.#mode = 'DEFAULT';
    document.removeEventListener('keydown', this.onEscKeyDown);
  };

  // Метод для сброса view в закрытое состояние
  resetView = () => {
    if (this.#mode !== 'DEFAULT') {
      this.#replaceFormToPoint();
    }
  };

  onEscKeyDown = (evt) => {
    if (evt.key === 'Escape' || evt.key === 'Esc') {
      evt.preventDefault();
      this.#replaceFormToPoint();
    }
  };

  #handleFavoriteClick = () => {
    this.#changeData({ ...this.#point, isFavorite: !this.#point.isFavorite });
  };

  #clickHandler = () => {
    this.#replacePointToForm();
  };

  #closeClickHandler = () => {
    this.#replaceFormToPoint();
  };

  #saveClickHandler = (updatedPoint) => {
    this.#point = updatedPoint;
    this.#replaceFormToPoint();
  };

  #deleteClickHandler = (point) => {
  this.#changeData({
    actionType: 'DELETE_POINT',
    update: point
  });
};
}
