const RenderPosition = {
  BEFOREBEGIN: 'beforebegin',
  AFTERBEGIN: 'afterbegin',
  BEFOREEND: 'beforeend',
  AFTEREND: 'afterend',
};

/**
 * Creates an HTML-element from a given template
 * @param {string} template - A string with HTML template
 * @return {HTMLElement} - Created HTML-element
 */
const createElement = (template) => {
  const newElement = document.createElement('div');
  newElement.innerHTML = template;

  return newElement.firstElementChild;
};

/**
 * Renders a component into a specified container at a given position.
 * @param {Object} component - The component instance with a `getElement` method.
 * @param {HTMLElement} container - The DOM element to render the component into.
 * @param {string} [place=RenderPosition.BEFOREEND] - The position relative to the container
 * where the component should be inserted. Defaults to 'beforeend'.
 * @throws Will throw an error if the container is not a valid DOM element.
 */

const render = (component, container, place = RenderPosition.BEFOREEND) => {
  if (!(container instanceof HTMLElement)) {
    throw new Error('Container is not a valid DOM element');
  }
  container.insertAdjacentElement(place, component.element);
};

export {RenderPosition, createElement, render};
