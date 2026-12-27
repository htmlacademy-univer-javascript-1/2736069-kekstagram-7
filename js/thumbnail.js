const picturesContainerElement = document.querySelector('.pictures');
const thumbnailTemplateElement = document
  .querySelector('#picture')
  .content.querySelector('.picture');

const createThumbnail = ({id, url, description, likes, comments}) => {
  const thumbnail = thumbnailTemplateElement.cloneNode(true);
  const pictureElement = thumbnail.querySelector('.picture__img');

  pictureElement.src = url;
  pictureElement.alt = description;
  thumbnail.querySelector('.picture__likes').textContent = likes;
  thumbnail.querySelector('.picture__comments').textContent = comments.length;
  thumbnail.dataset.pictureId = id;

  return thumbnail;
};

const renderThumbnails = (pictures) => {
  const existingThumbnails = picturesContainerElement.querySelectorAll('.picture');
  existingThumbnails.forEach((element) => element.remove());

  const fragment = document.createDocumentFragment();
  pictures.forEach((picture) => {
    fragment.append(createThumbnail(picture));
  });

  picturesContainerElement.append(fragment);
};

export {renderThumbnails};
