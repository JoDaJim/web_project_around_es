import type { CardData } from "../types/types.js";

export class Card {

    private data: CardData;
    private cardSelector: string;
    private handleCardClick: (data: CardData) => void;

    constructor(
        data: CardData, 
        cardSelector: string, 
        handleCardClick: (data: CardData) => void
    ) {
        this.data = data;
        this.cardSelector = cardSelector;
        this.handleCardClick = handleCardClick;
    }

    private getTemplate(): HTMLElement {

        const template = document.querySelector<HTMLTemplateElement>(this.cardSelector);

        if (!template) {
            throw new Error("No se encontró el template");
        }

        const cardTemplate = template.content.querySelector<HTMLElement>(".card");

        if (!cardTemplate) {
            throw new Error("No se encontró el elemento .card");
        }

        const cardElement = cardTemplate.cloneNode(true) as HTMLElement;
        return cardElement;
    }

    generateCard(): HTMLElement {

        const cardElement = this.getTemplate();
        
        const cardImage = cardElement.querySelector<HTMLImageElement>(".card__image");
        const cardTitle = cardElement.querySelector<HTMLElement>(".card__title");

        if (!cardImage || !cardTitle) {
            throw new Error("No se encontraron los elementos de la tarjeta");
        }

        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        cardTitle.textContent = this.data.name;

        const likeButton = cardElement.querySelector<HTMLButtonElement>(".card__like-button");
        const deleteButton = cardElement.querySelector<HTMLButtonElement>(".card__delete-button");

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