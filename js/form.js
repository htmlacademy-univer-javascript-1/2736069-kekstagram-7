import {isEscapeKey} from './util.js';
import {sendData} from './api.js';
import {initScale, resetScale} from './scale.js';
import {initEffects, resetEffects} from './effects.js';
import {showSuccessMessage, showErrorMessage} from './message.js';

const FILE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_HASHTAG_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;

const ErrorMessage = {
  INVALID_FORMAT:
    'Хэш-тег должен начинаться с #, содержать только буквы и цифры и быть не длиннее 20 символов',
  INVALID_COUNT: `Нельзя указать больше ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_COMMENT: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`
};

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...'
};

const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const fileFieldElement = formElement.querySelector('.img-upload__input');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const hashtagFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');
const photoPreviewElement = formElement.querySelector('.img-upload__preview img');
const effectsPreviewElements = formElement.querySelectorAll('.effects__preview');

let currentObjectUrl = null;

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const isTextFieldFocused = () =>
  document.activeElement === hashtagFieldElement ||
  document.activeElement === commentFieldElement;

const isErrorMessageOpen = () => Boolean(document.querySelector('.error'));

const isImageFile = (file) => {
  const fileName = file.name.toLowerCase();
  return FILE_TYPES.some((extension) => fileName.endsWith(`.${extension}`));
};

const normalizeTags = (tagString) => tagString
  .trim()
  .split(/\s+/)
  .filter((tag) => Boolean(tag.length));

const hasValidTags = (value) =>
  normalizeTags(value).every((tag) => VALID_HASHTAG_SYMBOLS.test(tag));

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidTagCount = (value) =>
  normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const revokeCurrentObjectUrl = () => {
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }
};

const updatePreviewImage = (file) => {
  if (!isImageFile(file)) {
    return;
  }

  revokeCurrentObjectUrl();
  currentObjectUrl = URL.createObjectURL(file);
  photoPreviewElement.src = currentObjectUrl;

  effectsPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url("${currentObjectUrl}")`;
  });
};

const resetPreviewImage = () => {
  revokeCurrentObjectUrl();
  photoPreviewElement.src = DEFAULT_PREVIEW_SRC;

  effectsPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

const resetForm = () => {
  formElement.reset();
  fileFieldElement.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreviewImage();
};

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

function closeModal() {
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetForm();

  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused() && !isErrorMessageOpen()) {
    evt.preventDefault();
    closeModal();
  }
}

const openModal = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

const onFileFieldChange = () => {
  const file = fileFieldElement.files[0];
  if (!file) {
    return;
  }

  updatePreviewImage(file);
  openModal();
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();
  closeModal();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  blockSubmitButton();
  sendData(new FormData(evt.target))
    .then(() => {
      closeModal();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      unblockSubmitButton();
    });
};

const initForm = () => {
  initScale();
  initEffects();

  pristine.addValidator(
    hashtagFieldElement,
    hasValidTags,
    ErrorMessage.INVALID_FORMAT,
    3,
    true
  );

  pristine.addValidator(
    hashtagFieldElement,
    hasUniqueTags,
    ErrorMessage.NOT_UNIQUE,
    2,
    true
  );

  pristine.addValidator(
    hashtagFieldElement,
    hasValidTagCount,
    ErrorMessage.INVALID_COUNT,
    1,
    true
  );

  pristine.addValidator(
    commentFieldElement,
    hasValidComment,
    ErrorMessage.INVALID_COMMENT
  );

  fileFieldElement.addEventListener('change', onFileFieldChange);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
};

export {initForm};
