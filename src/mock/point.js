import dayjs from 'dayjs';
import { getRandomInteger } from './utils';
import { nanoid } from 'nanoid';

// --- Города с описаниями и картинками ---
export const DESTINATIONS = [
  {
    name: 'Paris',
    description: 'Paris is the capital of France, known for the Eiffel Tower and romantic atmosphere.',
    pictures: [
      { src: 'img/photos/1.jpg', description: 'Eiffel Tower' },
      { src: 'img/photos/2.jpg', description: 'Louvre Museum' }
    ]
  },
  {
    name: 'Tokyo',
    description: 'Tokyo is a bustling city blending modern skyscrapers with traditional temples.',
    pictures: [
      { src: 'img/photos/3.jpg', description: 'Tokyo Tower' },
      { src: 'img/photos/4.jpg', description: 'Shibuya Crossing' }
    ]
  },
  {
    name: 'Barcelona',
    description: "Barcelona is famous for Gaudi's architecture and Mediterranean beaches.",
    pictures: [
      { src: 'img/photos/5.jpg', description: 'Sagrada Familia' },
      { src: 'img/photos/1.jpg', description: 'Park Güell' }
    ]
  }
];

// --- Офферы по типам ---
export const OFFERS_BY_TYPE = {
  taxi: {
    icon: 'img/icons/taxi.png',
    offers: [
      { id: 1, title: 'Order UberX', price: 20 },
      { id: 2, title: 'Upgrade to premium taxi', price: 50 },
      { id: 24, title: 'Upgrade to premium taxi', price: 50 },
      { id: 28, title: 'Upgrade to premium taxi', price: 50 }
    ]
  },
  bus: {
    icon: 'img/icons/bus.png',
    offers: [
      { id: 10, title: 'Add extra legroom', price: 15 },
      { id: 11, title: 'Priority boarding', price: 10 }
    ]
  },
  train: {
    icon: 'img/icons/train.png',
    offers: [
      { id: 12, title: 'First class seat', price: 60 },
      { id: 13, title: 'Meal included', price: 25 }
    ]
  },
  ship: {
    icon: 'img/icons/ship.png',
    offers: [
      { id: 14, title: 'Cabin upgrade', price: 80 },
      { id: 15, title: 'Guided tour', price: 30 }
    ]
  },
  drive: {
    icon: 'img/icons/drive.png',
    offers: [
      { id: 16, title: 'GPS navigation', price: 10 },
      { id: 17, title: 'Child seat', price: 20 }
    ]
  },
  'check-in': {
    icon: 'img/icons/check-in.png',
    offers: [
      { id: 18, title: 'Early check-in', price: 25 },
      { id: 19, title: 'Late check-out', price: 25 }
    ]
  },
  flight: {
    icon: 'img/icons/flight.png',
    offers: [
      { id: 3, title: 'Add luggage', price: 30 },
      { id: 4, title: 'Choose seats', price: 15 },
      { id: 5, title: 'Upgrade to business class', price: 120 }
    ]
  },
  restaurant: {
    icon: 'img/icons/restaurant.png',
    offers: [
      { id: 6, title: 'Reserve a table', price: 10 },
      { id: 7, title: 'Add wine tasting', price: 50 }
    ]
  },
  sightseeing: {
    icon: 'img/icons/sightseeing.png',
    offers: [
      { id: 8, title: 'Book tickets', price: 40 },
      { id: 9, title: 'Add a guide', price: 70 }
    ]
  }
};

// --- Поиск предложений по типу ---
export const getOffersByType = (type) => OFFERS_BY_TYPE[type]?.offers || [];

// Функция для выбора случайного количества офферов по типу
const getRandomOffers = (type) => {
  const offers = OFFERS_BY_TYPE[type]?.offers || [];
  const count = getRandomInteger(0, offers.length);
  const shuffled = [...offers].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map((offer) => offer.id);
};

// --- Случайный тип ---
const getRandomPointType = () => {
  const types = Object.keys(OFFERS_BY_TYPE);
  const randomType = types[getRandomInteger(0, types.length - 1)];
  return {
    type: randomType,
    icon: OFFERS_BY_TYPE[randomType].icon
  };
};

// --- Случайный диапазон даты ---
const getRandomDateRange = () => {
  const startMs = Date.now() + getRandomInteger(-5 * 365, 5 * 365) * 24 * 60 * 60 * 1000;
  const durationMs = getRandomInteger(1, 8) * 60 * 60 * 1000;
  const startTime = new Date(startMs);
  const endTime = new Date(startMs + durationMs);
  return { startTime, endTime };
};

// --- Случайный город ---
const getRandomDestination = () => DESTINATIONS[getRandomInteger(0, DESTINATIONS.length - 1)];

// --- Форматы времени и дат ---
export const formatTimeRange = (dateFrom, dateTo) => {
  const start = dayjs(dateFrom).format('HH:mm');
  const end = dayjs(dateTo).format('HH:mm');
  return `${start} — ${end}`;
};

const formatShortTime = (date) => dayjs(date).format('HH:mm');

const getShortDateFrom = (date) => dayjs(date).format('DD MMM').toUpperCase();

// --- Генерация точки маршрута ---
export const generatePoint = () => {
  const pointTypeObj = getRandomPointType();
  const { startTime, endTime } = getRandomDateRange();
  const destination = getRandomDestination();
  const offerList = getOffersByType(pointTypeObj.type);

  return {
    id: nanoid(),
    basePrice: getRandomInteger(10, 90),
    dateFrom: startTime.toISOString(),
    dateTo: endTime.toISOString(),
    shortDate: getShortDateFrom(startTime),
    shortStartTime: formatShortTime(startTime),
    shortEndTime: formatShortTime(endTime),
    destination,
    offers: { items: offerList },
    offers2: getRandomOffers(pointTypeObj.type),
    type: pointTypeObj.type,
    isFavorite: Boolean(getRandomInteger(0, 1))
  };
};
