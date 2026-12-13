export class Popup {
    constructor(popupSelector) {
        this.handleEscClose = (event) => {
            if (event.key === "Escape") {
                this.close();
            }
        };
        const popup = document.querySelector(popupSelector);
        if (!popup) {
            throw new Error("No se encontró el elemento del popup");
        }
        this.popupElement = popup;
    }
    open() {
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(".popup__close");
        if (!closeButton) {
            throw new Error("No se encontró el elemento");
        }
        closeButton.addEventListener("click", () => this.close());
        this.popupElement.addEventListener("click", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });
    }
}
