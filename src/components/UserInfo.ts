export class UserInfo {
  private nameElement: HTMLElement;
  private descriptionElement: HTMLElement;

  constructor(nameSelector: string, descriptionSelector: string) {
    const nameElement = document.querySelector<HTMLElement>(nameSelector);
    if (!nameElement) {
      throw new Error("No se encontró el elemento");
    }
    this.nameElement = nameElement;
    const descriptionElement = document.querySelector<HTMLElement>(
      descriptionSelector,
    );
    if (!descriptionElement) {
      throw new Error("No se encontró el elemento");
    }
    this.descriptionElement = descriptionElement;
  }

  getUserInfo(): { name: string; description: string } {
    return {
      name: this.nameElement.textContent ?? "",
      description: this.descriptionElement.textContent ?? "",
    };
  }

  setUserInfo(name: string, description: string): void {
    this.nameElement.textContent = name;
    this.descriptionElement.textContent = description;
  }
}
