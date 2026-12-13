export class Section<T> {
    private items : T[];
    private renderer: (item:T) => void;
    private container: HTMLElement;

    constructor (
        data:{ items: T[]; renderer: (item: T) => void; }, 
        containerSelector: string
    ){
        this.items = data.items;
        this.renderer = data.renderer;

        const container = document.querySelector<HTMLElement>(containerSelector);

        if (!container) {
            throw new Error( "No se encontró el contenedor de Section" );
        }

        this.container = container;
    }

    addItem(element: HTMLElement): void {
        this.container.prepend(element);
    }

    renderItems(): void {
        this.items.forEach(item => {
            this.renderer(item);
        });
    }

}