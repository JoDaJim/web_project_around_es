export class UserInfo {
    constructor(nameSelector, descriptionSelector) {
        const nameElement = document.querySelector(nameSelector);
        if (!nameElement) {
            throw new Error("No se encontró el elemento");
        }
        this.nameElement = nameElement;
        const descriptionElement = document.querySelector(descriptionSelector);
        if (!descriptionElement) {
            throw new Error("No se encontró el elemento");
        }
        this.descriptionElement = descriptionElement;
    }
    getUserInfo() {
        var _a, _b;
        return {
            name: (_a = this.nameElement.textContent) !== null && _a !== void 0 ? _a : "",
            description: (_b = this.descriptionElement.textContent) !== null && _b !== void 0 ? _b : "",
        };
    }
    setUserInfo(name, description) {
        this.nameElement.textContent = name;
        this.descriptionElement.textContent = description;
    }
}
