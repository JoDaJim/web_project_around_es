import { Popup } from "./Popup.js";
import type { CardData } from "../types/types.js";

export class PopupWithImage extends Popup {

    private imageElement: HTMLImageElement;
    private captionElement: HTMLElement;

    constructor (popupSelector: string){
        super(popupSelector);
        const imageElement = this.popupElement.querySelector<HTMLImageElement>(".popup__image");
        if (!imageElement) {
            throw new Error("No se encontró el elemento");
        }
        this.imageElement = imageElement;
        const captionElement = this.popupElement.querySelector<HTMLElement>(".popup__caption");
        if (!captionElement) {
            throw new Error("No se encontró el elemento");
        }
        this.captionElement = captionElement;
    }

     override open(data?: CardData): void {
        if (!data){
            throw new Error("No se proporcionaron datos para abrir el popup");
        }
        this.imageElement.src = data.link;
        this.imageElement.alt = data.name;
        this.captionElement.textContent = data.name;
        super.open();
     }
        
    }