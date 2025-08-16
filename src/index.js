import "./styles.css";
import { content } from "./dom.js";
import { createHome } from "./home.js";
import { createMenu } from "./menu.js";
import { createAbout } from "./about.js";

const sections = [
    ...document.querySelectorAll("[data-section]"),
    document.querySelector(".logo"),
];

content.appendChild(createHome());

const sectionMap = {
    home: createHome,
    menu: createMenu,
    about: createAbout,
};

sections.forEach(section =>
    section.addEventListener("click", e => {
        const section = e.target.dataset.section;
        if (section === content.dataset.currentSection) return;

        content.replaceChildren();
        content.appendChild(sectionMap[section]());
        content.dataset.currentSection = section;
    })
);
