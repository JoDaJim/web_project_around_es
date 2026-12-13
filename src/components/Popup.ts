export class Popup {

    protected popupElement: HTMLElement;

    constructor(popupSelector: string) {
        const popup = document.querySelector<HTMLElement>(popupSelector);
        if (!popup) {
            throw new Error("No se encontró el elemento del popup");
        }
        this.popupElement = popup;
    }

    open(): void{
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    } 

    close(): void {
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }

    setEventListeners(): void{
        const closeButton = this.popupElement.querySelector<HTMLButtonElement>(".popup__close");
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

    private handleEscClose = (event: KeyboardEvent): void => {
        if (event.key === "Escape") {
            this.close();
        }
    }
}