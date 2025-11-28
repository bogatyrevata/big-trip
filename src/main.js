import FilterView from './view/filter-view.js';
import {render} from './render.js';
import TripPresenter from './presenter/trip-presenter.js';
import PointsModel from './model/points-model.js';
// import FilterModel from './model/filter-model.js';


const sitePointElement = document.querySelector('.trip-events');
const pointsModel = new PointsModel();
// const filterModel = new FilterModel();

const filterView = new FilterView();
const tripPresenter = new TripPresenter(sitePointElement);

//фильтры точек маршрута
render(filterView, document.querySelector('.trip-controls__filters'));

tripPresenter.init(pointsModel);

