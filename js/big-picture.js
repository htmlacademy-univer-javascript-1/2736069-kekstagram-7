import {isEscapeKey} from './util.js';

const COMMENTS_PER_PORTION = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentListElement = bigPictureElement.querySelector('.social__comments');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let comments = [];
let commentsShown = 0;

const createComment = ({avatar, name, message}) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentElement.append(avatarElement, textElement);
  return commentElement;
};

const renderComments = () => {
  const previousShown = commentsShown;
  commentsShown += COMMENTS_PER_PORTION;

  if (commentsShown >= comments.length) {
    commentsLoaderElement.classList.add('hidden');
    commentsShown = comments.length;
  } else {
    commentsLoaderElement.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();
  for (let i = previousShown; i < commentsShown; i++) {
    fragment.append(createComment(comments[i]));
  }

  commentListElement.append(fragment);

  const totalCommentsSpan = document.createElement('span');
  totalCommentsSpan.classList.add('comments-count');
  totalCommentsSpan.textContent = String(comments.length);

  commentCountElement.textContent = '';
  commentCountElement.append(`${commentsShown} из `, totalCommentsSpan, ' комментариев');
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

function onCancelButtonClick() {
  closeBigPicture();
}

function onCommentsLoaderClick() {
  renderComments();
}

const openBigPicture = (picture) => {
  bigPictureImageElement.src = picture.url;
  bigPictureImageElement.alt = picture.description;
  likesCountElement.textContent = picture.likes;
  captionElement.textContent = picture.description;

  commentListElement.textContent = '';
  comments = picture.comments;
  commentsShown = 0;

  renderComments();

  bigPictureElement.classList.remove('hidden');
  bigPictureElement.scrollTop = 0;
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

export {openBigPicture};
