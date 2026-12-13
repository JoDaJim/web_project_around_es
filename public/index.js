import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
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
const profileEditButton = document.querySelector(".profile__edit-button");
const profileEditModal = document.querySelector("#edit-popup");
const profileEditCloseButton = profileEditModal.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const profileNameInput = profileEditModal.querySelector(".popup__input_type_name");
const profileDescriptionInput = profileEditModal.querySelector(".popup__input_type_description");
const profileEditForm = profileEditModal.querySelector("#edit-profile-form");
const profileFormValidator = new FormValidator(defaultFormConfig, profileEditForm);
const profileAddButton = document.querySelector(".profile__add-button");
const newCardModal = document.querySelector("#new-card-popup");
const newCardCloseButton = newCardModal.querySelector(".popup__close");
const newCardForm = newCardModal.querySelector("#new-card-form");
const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);
const newCardNameInput = newCardModal.querySelector(".popup__input_type_card-name");
const newCardLinkInput = newCardModal.querySelector(".popup__input_type_url");
const cardsList = document.querySelector(".cards__list");
const cardImagePopup = document.querySelector("#image-popup");
const closeCardImagePopupButton = cardImagePopup.querySelector(".popup__close");
const cardImagePopupImage = cardImagePopup.querySelector(".popup__image");
const cardImagePopupCaption = cardImagePopup.querySelector(".popup__caption");
const popups = document.querySelectorAll(".popup");
const cardsSection = new Section({
    items: initialCards,
    renderer: (item) => {
        const card = new Card(item, "#card-template", handleCardClick);
        const cardElement = card.generateCard();
        cardsSection.addItem(cardElement);
    },
}, ".cards__list");
function openModal(modal) {
    modal.classList.add("popup_is-opened");
    document.addEventListener("keydown", handleEscKey);
    const formElement = modal.querySelector(".popup__form");
    if (formElement === profileEditForm) {
        profileFormValidator.resetValidation();
    }
    else if (formElement === newCardForm) {
        newCardFormValidator.resetValidation();
    }
}
function closeModal(modal) {
    modal.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", handleEscKey);
    if (modal === newCardModal) {
        newCardForm.reset();
    }
}
function fillProfileForm() {
    profileNameInput.value = profileTitle.textContent;
    profileDescriptionInput.value = profileDescription.textContent;
}
function handleOpenEditModal() {
    fillProfileForm();
    openModal(profileEditModal);
}
function handleProfileFormSubmit(evt) {
    evt.preventDefault();
    const newUserName = profileNameInput.value;
    const newUserDescription = profileDescriptionInput.value;
    profileTitle.textContent = newUserName;
    profileDescription.textContent = newUserDescription;
    closeModal(profileEditModal);
}
function renderCard(name, link, container) {
    const card = new Card({ name, link }, "#card-template", handleCardClick);
    const cardElement = card.generateCard();
    container.prepend(cardElement);
}
function handleCardFormSubmit(evt) {
    evt.preventDefault();
    const newCardName = newCardNameInput.value;
    const newCardLink = newCardLinkInput.value;
    renderCard(newCardName, newCardLink, cardsList);
    closeModal(newCardModal);
}
function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
        closeModal(event.currentTarget);
    }
}
function handleEscKey(event) {
    if (event.key === "Escape") {
        const openedModal = document.querySelector(".popup_is-opened");
        if (openedModal) {
            closeModal(openedModal);
        }
    }
}
function handleCardClick(data) {
    cardImagePopupImage.src = data.link;
    cardImagePopupImage.alt = data.name;
    cardImagePopupCaption.textContent = data.name;
    openModal(cardImagePopup);
}
cardsSection.renderItems();
popups.forEach((popupElement) => {
    popupElement.addEventListener("click", handleOverlayClick);
});
profileAddButton.addEventListener("click", function () {
    newCardForm.reset();
    openModal(newCardModal);
});
profileEditButton.addEventListener("click", function () {
    handleOpenEditModal();
});
profileEditForm.addEventListener("submit", handleProfileFormSubmit);
profileEditCloseButton.addEventListener("click", function () {
    closeModal(profileEditModal);
});
newCardCloseButton.addEventListener("click", function () {
    closeModal(newCardModal);
});
closeCardImagePopupButton.addEventListener("click", function () {
    closeModal(cardImagePopup);
});
newCardForm.addEventListener("submit", handleCardFormSubmit);
profileFormValidator.enableValidation();
newCardFormValidator.enableValidation();
