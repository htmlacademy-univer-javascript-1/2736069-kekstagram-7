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

const createThumbnailsFragment = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    fragment.append(createThumbnail(picture));
  });

  return fragment;
};

const clearThumbnails = () => {
  const existingThumbnails = picturesContainerElement.querySelectorAll('.picture');
  existingThumbnails.forEach((element) => element.remove());
};

const renderThumbnails = (pictures) => {
  clearThumbnails();
  picturesContainerElement.append(createThumbnailsFragment(pictures));
};

export {renderThumbnails};
