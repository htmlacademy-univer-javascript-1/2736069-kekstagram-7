import {isEscapeKey} from './util.js';

const successTemplateElement = document
  .querySelector('#success')
  .content.querySelector('.success');
const errorTemplateElement = document
  .querySelector('#error')
  .content.querySelector('.error');

const showMessage = (templateElement, closeButtonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  const closeButtonElement = messageElement.querySelector(closeButtonSelector);

  function closeMessage() {
    messageElement.remove();
    closeButtonElement.removeEventListener('click', onCloseButtonClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  }

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  function onDocumentClick(evt) {
    if (evt.target === messageElement) {
      closeMessage();
    }
  }

  function onCloseButtonClick() {
    closeMessage();
  }

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  document.body.append(messageElement);
};

const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplateElement, '.error__button');
};

export {showSuccessMessage, showErrorMessage};
