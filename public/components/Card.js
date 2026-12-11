export class Card {
    constructor(data, cardSelector, handleCardClick) {
        this.data = data;
        this.cardSelector = cardSelector;
        this.handleCardClick = handleCardClick;
    }
    getTemplate() {
        const template = document.querySelector(this.cardSelector);
        if (!template) {
            throw new Error("No se encontró el template");
        }
        const cardTemplate = template.content.querySelector(".card");
        if (!cardTemplate) {
            throw new Error("No se encontró el elemento .card");
        }
        const cardElement = cardTemplate.cloneNode(true);
        return cardElement;
    }
    generateCard() {
        const cardElement = this.getTemplate();
        const cardImage = cardElement.querySelector(".card__image");
        const cardTitle = cardElement.querySelector(".card__title");
        if (!cardImage || !cardTitle) {
            throw new Error("No se encontraron los elementos de la tarjeta");
        }
        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        cardTitle.textContent = this.data.name;
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        if (!likeButton || !deleteButton) {
            throw new Error("No se encontraron los botones de la tarjeta");
        }
        likeButton.addEventListener("click", function () {
            likeButton.classList.toggle("card__like-button_is-active");
        });
        deleteButton.addEventListener("click", function () {
            cardElement.remove();
        });
        cardImage.addEventListener("click", () => {
            this.handleCardClick(this.data);
        });
        return cardElement;
    }
}
