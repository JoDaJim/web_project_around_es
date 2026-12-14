import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        const formElement = this.popupElement.querySelector(".popup__form");
        if (!formElement) {
            throw new Error("No se encontró el elemento");
        }
        this.formElement = formElement;
        this.handleFormSubmit = handleFormSubmit;
    }
    getInputValues() {
        const inputList = this.formElement.querySelectorAll("input");
        const formValues = {};
        inputList.forEach((input) => {
            formValues[input.name] = input.value;
        });
        return formValues;
    }
    setEventListeners() {
        super.setEventListeners();
        this.formElement.addEventListener("submit", (evt) => {
            evt.preventDefault();
            const formValues = this.getInputValues();
            this.handleFormSubmit(formValues);
        });
    }
    close() {
        super.close();
        this.formElement.reset();
    }
}
