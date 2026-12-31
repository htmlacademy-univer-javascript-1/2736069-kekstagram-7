import {
  getRandomInteger,
  getRandomArrayElement,
  createIdGenerator,
  shuffleItems
} from './util.js';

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

export {createPhotos};
