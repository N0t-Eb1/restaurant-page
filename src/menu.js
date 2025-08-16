const menuItems = [
    {
        name: "Golden Sea Scallops",
        price: 28,
        description:
            "Delicate scallops seared to a golden-brown, resting on a creamy saffron risotto with English peas and a whisper of lemon zest.",
    },
    {
        name: "Roasted Heirloom Beets",
        price: 21,
        description:
            "A vibrant mosaic of red and golden beets with creamy burrata, prosciutto di Parma, spiced pistachio, and a drizzle of aged balsamic glaze.",
    },
    {
        name: "Crispy Skin Duck Breast",
        price: 42,
        description:
            "Pan-seared duck breast with a rich sour cherry reduction, served alongside a smooth parsnip purée and wilted winter greens.",
    },
    {
        name: "Pan-Roasted Black Cod",
        price: 39,
        description:
            "A buttery fillet of black cod with a delicate herb crust, served on a bed of black beluga lentils with charred broccolini and a bright gremolata.",
    },
    {
        name: "Valrhona Chocolate Pot de Crème",
        price: 15,
        description:
            "A silken, dark chocolate custard infused with espresso, topped with a shard of golden honeycomb brittle and a dollop of vanilla bean crème fraîche.",
    },
    {
        name: "Golden Passion Fruit Pavlova",
        price: 14,
        description:
            "A delicate meringue nest filled with a light coconut cream and a tart, golden passion fruit curd, finished with toasted macadamia nuts.",
    },
];

export function createMenu() {
    const section = document.createElement("div");

    const menuHeader = document.createElement("div");
    menuHeader.textContent = "Menu";
    menuHeader.classList.add(
        "container",
        "heading",
        "heading--main",
        "heading-space-vertical",
        "text-center"
    );

    const menuGrid = document.createElement("div");
    menuGrid.classList.add("container", "menu");
    menuItems.forEach(item => menuGrid.appendChild(createMenuItem(item)));

    section.append(menuHeader, menuGrid);

    return section;
}

function createMenuItem(detail) {
    const item = document.createElement("div");
    item.classList.add("menu-item");

    const image = document.createElement("img");
    image.src = require(`../assets/${detail.name}.jpg`);
    image.classList.add("item-img");

    const coverGradient = document.createElement("div");
    coverGradient.classList.add("item-gradient-cover");

    const description = document.createElement("p");
    description.textContent = detail.description;
    description.classList.add("item-description");

    const info = document.createElement("div");
    info.classList.add("item-info");

    const name = document.createElement("span");
    name.textContent = detail.name;
    name.classList.add("item-name");

    const price = document.createElement("span");
    price.textContent = `$${detail.price}`;
    price.classList.add("item-price");

    item.append(image, coverGradient, description, info);
    info.append(name, price);

    return item;
}
