import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import type { CardData } from "./types/types.js";
import { PopupWithForm } from "./components/PopupWithForm.js";

const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const profileEditButton = document.querySelector<HTMLButtonElement>(
  ".profile__edit-button",
);
if (!profileEditButton) {
  throw new Error("No se encontró el botón de editar perfil");
}
const profileEditModal = document.querySelector<HTMLElement>("#edit-popup");
if (!profileEditModal) {
  throw new Error("No se encontro el popup de edicion");
}

const profileNameInput = profileEditModal.querySelector<HTMLInputElement>(
  ".popup__input_type_name",
);
if (!profileNameInput) {
  throw new Error("No se encontraron los campos del formulario");
}
const profileDescriptionInput = profileEditModal.querySelector<HTMLInputElement>(
  ".popup__input_type_description",
);
if (!profileDescriptionInput) {
  throw new Error("No se encontraron los campos del formulario");
}
const profileEditForm = profileEditModal.querySelector<HTMLFormElement>(
  "#edit-profile-form",
);
if (!profileEditForm) {
  throw new Error("No se encontro el formulario de edicion");
}
const profileFormValidator = new FormValidator(defaultFormConfig, profileEditForm);
const profilePopup = new PopupWithForm("#edit-popup", (formValues) => {
  const { name, description } = formValues;
  if (name === undefined || description === undefined) {
    throw new Error("Faltan datos del formulario de perfil");
  }
  userInfo.setUserInfo(name, description);
  profilePopup.close();
});

profilePopup.setEventListeners();

const profileAddButton = document.querySelector<HTMLButtonElement>(
  ".profile__add-button",
);
if (!profileAddButton) {
  throw new Error("No se encontró el botón de agregar tarjeta");
}

const newCardModal = document.querySelector<HTMLElement>("#new-card-popup");
if (!newCardModal) {
  throw new Error("No se encontro el elemento");
}

const newCardForm = newCardModal.querySelector<HTMLFormElement>("#new-card-form");
if (!newCardForm) {
  throw new Error("No se encontró el formulario de nueva tarjeta");
}

const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);

const newCardPopup = new PopupWithForm("#new-card-popup", (formValues) => {
  const { link } = formValues;
  const name = formValues["place-name"];
  if (link === undefined || name === undefined) {
    throw new Error("Faltan datos del formulario de nueva tarjeta");
  }
  renderCard({ name, link });
  newCardPopup.close();
});

newCardPopup.setEventListeners();

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

function renderCard(data: CardData): void {
  const card = new Card(data, "#card-template", handleCardClick);
  const cardElement = card.generateCard();
  cardsSection.addItem(cardElement);
}

const cardsSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      renderCard(item);
    },
  },
  ".cards__list",
);

const userInfo = new UserInfo(".profile__title", ".profile__description");

const fillProfileForm = (): void => {
  const userData = userInfo.getUserInfo();
  profileNameInput.value = userData.name;
  profileDescriptionInput.value = userData.description;
};

function handleOpenEditModal() {
  fillProfileForm();
  profileFormValidator.resetValidation();
  profilePopup.open();
}

function handleCardClick(data: CardData): void {
  imagePopup.open(data);
}

cardsSection.renderItems();

profileAddButton.addEventListener("click", function () {
  newCardForm.reset();
  newCardFormValidator.resetValidation();
  newCardPopup.open();
});

profileEditButton.addEventListener("click", function () {
  handleOpenEditModal();
});

profileFormValidator.enableValidation();
newCardFormValidator.enableValidation();
