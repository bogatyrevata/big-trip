import dayjs from 'dayjs';
import { FilterType } from '../const.js';

export const filter = {
  [FilterType.EVERYTHING]: (points) => points,

  [FilterType.FUTURE]: (points) =>
    points.filter((point) =>
      dayjs(point.dateFrom).isSame(dayjs(), 'day') ||
      dayjs(point.dateFrom).isAfter(dayjs(), 'day')
    ),

  [FilterType.PAST]: (points) =>
    points.filter((point) =>
      dayjs(point.dateFrom).isBefore(dayjs(), 'day')
    ),
};