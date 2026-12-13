import { Popup } from './Popup.js';
import type { FormValues } from '../types/types.js';

export class PopupWithForm extends Popup {
    private formElement: HTMLFormElement;
    private handleFormSubmit: (formValues: FormValues) => void;
    constructor(popupSelector: string, handleFormSubmit: (formValues: FormValues) => void) {
        super(popupSelector);
        const formElement = this.popupElement.querySelector<HTMLFormElement>(".popup__form");
        if (!formElement) {
            throw new Error("No se encontró el elemento");
        }
        this.formElement = formElement;
        this.handleFormSubmit = handleFormSubmit;    
    }

    private getInputValues(): FormValues{
        const inputList = this.formElement.querySelectorAll<HTMLInputElement>("input");
        const formValues: FormValues = {};
        inputList.forEach((input) =>{
            formValues[input.name] = input.value;
        })
        return formValues;
    }

    override setEventListeners(): void {
        super.setEventListeners();
        this.formElement.addEventListener("submit", (evt) => {
            evt.preventDefault();
            const formValues = this.getInputValues();
            this.handleFormSubmit(formValues);
        })
    }

    override close(): void {
        super.close();
        this.formElement.reset();
    }

}