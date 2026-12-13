import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        const imageElement = this.popupElement.querySelector(".popup__image");
        if (!imageElement) {
            throw new Error("No se encontró el elemento");
        }
        this.imageElement = imageElement;
        const captionElement = this.popupElement.querySelector(".popup__caption");
        if (!captionElement) {
            throw new Error("No se encontró el elemento");
        }
        this.captionElement = captionElement;
    }
    open(data) {
        if (!data) {
            throw new Error("No se proporcionaron datos para abrir el popup");
        }
        this.imageElement.src = data.link;
        this.imageElement.alt = data.name;
        this.captionElement.textContent = data.name;
        super.open();
    }
}
