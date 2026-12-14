export class Section {
    constructor(data, containerSelector) {
        this.items = data.items;
        this.renderer = data.renderer;
        const container = document.querySelector(containerSelector);
        if (!container) {
            throw new Error("No se encontró el contenedor de Section");
        }
        this.container = container;
    }
    addItem(element) {
        this.container.prepend(element);
    }
    renderItems() {
        this.items.forEach((item) => {
            this.renderer(item);
        });
    }
}
