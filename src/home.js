import { content } from "./dom";
import { createMenu } from "./menu";

export function createHome() {
    const home = document.createElement("div");
    home.classList.add("container");

    const hero = document.createElement("main");
    hero.classList.add("hero");

    const h1 = document.createElement("h1");
    h1.classList.add("heading", "heading--main");
    h1.textContent = "AURELIA";

    const p = document.createElement("p");
    p.textContent =
        "A celebration of the exquisite. A journey of taste, bathed in golden light.";

    const button = document.createElement("button");
    button.classList.add("button");
    button.textContent = "checkout the menu";
    button.addEventListener("click", () => {
        content.replaceChildren();
        content.appendChild(createMenu());
        content.dataset.currentSection = "menu";
    });

    hero.append(h1, p, button);
    home.appendChild(hero);

    return home;
}
