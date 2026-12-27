import {debounce, shuffleItems} from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed'
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let pictures = [];

const compareCommentsCount = (pictureA, pictureB) =>
  pictureB.comments.length - pictureA.comments.length;

const getFilteredPictures = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return shuffleItems(pictures).slice(0, RANDOM_PICTURES_COUNT);
    case Filter.DISCUSSED:
      return pictures.slice().sort(compareCommentsCount);
    default:
      return pictures.slice();
  }
};

const initFilters = (loadedPictures, callback) => {
  const debouncedCallback = debounce(callback, RERENDER_DELAY);
  pictures = loadedPictures.slice();
  filtersElement.classList.remove('img-filters--inactive');

  const onFiltersFormClick = (evt) => {
    const clickedButton = evt.target.closest('.img-filters__button');
    if (!clickedButton || clickedButton.id === currentFilter) {
      return;
    }

    const activeButton = filtersFormElement.querySelector('.img-filters__button--active');
    if (activeButton) {
      activeButton.classList.remove('img-filters__button--active');
    }

    clickedButton.classList.add('img-filters__button--active');
    currentFilter = clickedButton.id;

    debouncedCallback(getFilteredPictures());
  };

  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

export {initFilters};
