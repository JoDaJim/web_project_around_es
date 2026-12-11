
import type { defaultFormConfig } from "../utils/constants.js";

export class FormValidator {
  private config: typeof defaultFormConfig;
  private formElement: HTMLFormElement;

  constructor(config: typeof defaultFormConfig, formElement: HTMLFormElement) {
    this.config = config;
    this.formElement = formElement;
  }

  private showInputError(inputElement: HTMLInputElement, errorMessage: string): void {
    const errorElement = document.querySelector<HTMLSpanElement>(
      `#${inputElement.id}-error`
    );

    if (errorElement) {
      errorElement.classList.add(this.config.errorClass);
      errorElement.textContent = errorMessage;
    }

    inputElement.classList.add(this.config.inputErrorClass);
  }

  private hideInputError(inputElement: HTMLInputElement): void {
    const errorElement = document.querySelector<HTMLSpanElement>(
      `#${inputElement.id}-error`
    );

    if (errorElement) {
      errorElement.classList.remove(this.config.errorClass);
      errorElement.textContent = "";
    }

    inputElement.classList.remove(this.config.inputErrorClass);
  }

  private checkInputValidity(inputElement: HTMLInputElement): void {
    if (inputElement.dataset.validateTrim === "true") {
      const isOnlyWhitespace =
        inputElement.value.length > 0 &&
        inputElement.value.trim().length === 0;

      inputElement.setCustomValidity(
        isOnlyWhitespace ? "El titulo no puede contener solo espacios." : ""
      );
    }

    if (inputElement.validity.valid) {
      this.hideInputError(inputElement);
    } else {
      this.showInputError(inputElement, inputElement.validationMessage);
    }
  }

  private toggleButtonState(): void {
    const inputs = this.formElement.querySelectorAll<HTMLInputElement>(
      this.config.inputSelector
    );

    const submitButton = this.formElement.querySelector<HTMLButtonElement>(
      this.config.submitButtonSelector
    );

    if (!submitButton) return;

    const hasInvalidInput = Array.from(inputs).some(
      (inputElement) => !inputElement.validity.valid
    );

    submitButton.disabled = hasInvalidInput;
    submitButton.classList.toggle(
      this.config.inactiveButtonClass,
      hasInvalidInput
    );
  }

  public enableValidation(): void {
    const inputs = this.formElement.querySelectorAll<HTMLInputElement>(
      this.config.inputSelector
    );

    this.toggleButtonState();

    inputs.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        this.checkInputValidity(inputElement);
        this.toggleButtonState();
      });
    });
  }

  public resetValidation(): void {
    const inputs = this.formElement.querySelectorAll<HTMLInputElement>(
      this.config.inputSelector
    );

    inputs.forEach((inputElement) => {
      inputElement.setCustomValidity("");
      this.hideInputError(inputElement);
    });

    this.toggleButtonState();
  }
}
