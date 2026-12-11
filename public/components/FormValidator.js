export class FormValidator {
    constructor(config, formElement) {
        this.config = config;
        this.formElement = formElement;
    }
    showInputError(inputElement, errorMessage) {
        const errorElement = document.querySelector(`#${inputElement.id}-error`);
        if (errorElement) {
            errorElement.classList.add(this.config.errorClass);
            errorElement.textContent = errorMessage;
        }
        inputElement.classList.add(this.config.inputErrorClass);
    }
    hideInputError(inputElement) {
        const errorElement = document.querySelector(`#${inputElement.id}-error`);
        if (errorElement) {
            errorElement.classList.remove(this.config.errorClass);
            errorElement.textContent = "";
        }
        inputElement.classList.remove(this.config.inputErrorClass);
    }
    checkInputValidity(inputElement) {
        if (inputElement.dataset.validateTrim === "true") {
            const isOnlyWhitespace = inputElement.value.length > 0 &&
                inputElement.value.trim().length === 0;
            inputElement.setCustomValidity(isOnlyWhitespace ? "El titulo no puede contener solo espacios." : "");
        }
        if (inputElement.validity.valid) {
            this.hideInputError(inputElement);
        }
        else {
            this.showInputError(inputElement, inputElement.validationMessage);
        }
    }
    toggleButtonState() {
        const inputs = this.formElement.querySelectorAll(this.config.inputSelector);
        const submitButton = this.formElement.querySelector(this.config.submitButtonSelector);
        if (!submitButton)
            return;
        const hasInvalidInput = Array.from(inputs).some((inputElement) => !inputElement.validity.valid);
        submitButton.disabled = hasInvalidInput;
        submitButton.classList.toggle(this.config.inactiveButtonClass, hasInvalidInput);
    }
    enableValidation() {
        const inputs = this.formElement.querySelectorAll(this.config.inputSelector);
        this.toggleButtonState();
        inputs.forEach((inputElement) => {
            inputElement.addEventListener("input", () => {
                this.checkInputValidity(inputElement);
                this.toggleButtonState();
            });
        });
    }
    resetValidation() {
        const inputs = this.formElement.querySelectorAll(this.config.inputSelector);
        inputs.forEach((inputElement) => {
            inputElement.setCustomValidity("");
            this.hideInputError(inputElement);
        });
        this.toggleButtonState();
    }
}
