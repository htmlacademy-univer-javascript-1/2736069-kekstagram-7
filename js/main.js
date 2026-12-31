import {getData} from './api.js';
import {showAlert} from './util.js';
import {createPhotos} from './data.js';
import {renderThumbnails} from './thumbnail.js';
import {openBigPicture} from './big-picture.js';
import {initFilters} from './filters.js';
import {initForm} from './form.js';

const picturesContainerElement = document.querySelector('.pictures');

const initGallery = (pictures) => {
  renderThumbnails(pictures);
  initFilters(pictures, renderThumbnails);

  picturesContainerElement.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('[data-picture-id]');
    if (!thumbnail) {
      return;
    }

    evt.preventDefault();
    const pictureId = Number(thumbnail.dataset.pictureId);
    const picture = pictures.find((item) => item.id === pictureId);

    if (picture) {
      openBigPicture(picture);
    }
  });
};

createPhotos();
initForm();

getData()
  .then((pictures) => {
    initGallery(pictures);
  })
  .catch((err) => {
    showAlert(err.message);
  });
