import {getData} from './api.js';
import {showAlert, shuffleItems} from './util.js';
import {renderThumbnails} from './thumbnail.js';
import {openBigPicture} from './big-picture.js';
import {initFilters} from './filters.js';
import {initForm} from './form.js';

const PHOTO_COUNT = 25;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;
const MIN_AVATAR_NUMBER = 1;
const MAX_AVATAR_NUMBER = 6;
const MIN_MESSAGE_SENTENCES = 1;
const MAX_MESSAGE_SENTENCES = 2;

const DESCRIPTIONS = [
  'Солнечный день у моря',
  'Любимый кофе по утрам',
  'Вечерняя прогулка по городу',
  'Неожиданный кадр на природе',
  'Уютный выходной дома',
  'Вид из окна после дождя'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = [
  'Артём',
  'Мария',
  'Дмитрий',
  'Анна',
  'Максим',
  'Елена'
];

const picturesContainerElement = document.querySelector('.pictures');

const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  const result = Math.random() * (upper - lower + 1) + lower;

  return Math.floor(result);
};

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const sentenceCount = getRandomInteger(MIN_MESSAGE_SENTENCES, MAX_MESSAGE_SENTENCES);
  return shuffleItems(MESSAGES).slice(0, sentenceCount).join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomInteger(MIN_AVATAR_NUMBER, MAX_AVATAR_NUMBER)}.svg`,
  message: createMessage(),
  name: getRandomArrayElement(NAMES)
});

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
  comments: Array.from(
    {length: getRandomInteger(MIN_COMMENTS, MAX_COMMENTS)},
    createComment
  )
});

const createPhotos = () => {
  const photos = [];

  for (let i = 1; i <= PHOTO_COUNT; i += 1) {
    photos.push(createPhoto(i));
  }

  return photos;
};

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
