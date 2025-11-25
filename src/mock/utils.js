import dayjs from 'dayjs';
// Функция из интернета по генерации случайного числа из диапазона

/**
 * Generates a random integer between two specified values, inclusive.
 *
 * @param {number} [a=0] - The lower bound of the range.
 * @param {number} [b=1] - The upper bound of the range.
 * @returns {number} A random integer between the specified range, inclusive of both bounds.
 */

const getRandomInteger = (a = 0, b = 1) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));

  return Math.floor(lower + Math.random() * (upper - lower + 1));
};

const humanizePointDueDate = (dueDate) => {
  if (!dueDate) return ''; // Проверка на случай отсутствия даты
  return dayjs(dueDate).format('D MMMM HH:mm');
  // Вывод: 10 July 22:55

};

const updateItem = (items, update) => {
  const index = items.findIndex((item) => item.id === update.id);

  if (index === -1) {
    return items;
  }

  return [
    ...items.slice(0, index),
    update,
    ...items.slice(index + 1),
  ];
};


export {getRandomInteger, humanizePointDueDate, updateItem};
