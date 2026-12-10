import getdate from "./date.js";

const tileGrid = document.querySelector("#tileGrid");
const tileInformation = document.querySelector("#tileInformation");

const tileData = "data/tiles.json";

console.log("are you live")

// geting data 

const getTileData = async () => { 

    try {
        const response = await fetch(tileData);
        console.log(response)

        if (!response.ok) {
            throw new Error(`Request failed ${response.status}`);
        }

        const data = await response.json();
        console.table(data);
        displayTileCards(data.tileData);
        displayTileInformation(data.tileData);
    }catch (err) {
        console.log(err)
    }
}

// display cards 

function displayTileCards(data) {
    data.forEach(tile => {
        const card = document.createElement("article");
        card.classList.add("tile-card");

        const image = document.createElement("img");
        image.src = tile.imageUrl;
        image.alt = tile.imageAlt;
        image.loading = "lazy";
        image.width = 600;
        image.height = 400;

        const cardContent = document.createElement("div");
        cardContent.classList.add("tile-card-content");

        const tag = document.createElement("span");
        tag.classList.add("tile-tag");
        tag.textContent = tile.tag;

        const heading = document.createElement("h3");
        heading.textContent =tile.name;

        const description = document.createElement("p");
        description.textContent = tile.shortDescription;

        const link = document.createElement("a");
        link.classList.add("tile-card-link");
        link.href = `#${tile.id}Modal`;
        link.textContent = "Learn more";

        const arrow = document.createElement("span");
        arrow.setAttribute("aria-heading", "true");
        arrow.textContent = "→";

        link.append(arrow);

        cardContent.append(tag,heading,description,link);

        card.append(image, cardContent);

        tileGrid.append(card)
    });
}

function displayTileInformation(tileInfo) {
    tileInfo.forEach(tile =>  {

        // const id = () => {
        //     if (tile.id === "ceramic") {
        //         return "ceramicModal"
        //     }else if (tile.id === "porcelain") {
        //         return "porcelainModal"
        //     }else if (tile.id === "natural-stone") {
        //         return "natural-stoneModal"
        //     }else if (tile.id === "mosaic") {
        //         return "mosaicModal"
        //     }
        // }
        
        const dialg = document.createElement("dialog");
        dialg.id = `${tile.id}Modal`;
        
        const image = document.createElement("img");
        image.classList.add("tile-info-image");
        image.src = tile.imageUrl;
        image.alt = tile.imageAlt;
        image.loading = "lazy";
        image.width = 600;
        image.height = 450;

        const container = document.createElement("div");
        container.classList.add("tile-info-card")

        const content = document.createElement("div");
        content.classList.add("tile-info-content");

        const modalButton = document.createElement("button");
        modalButton.classList.add("closeModal");
        modalButton.type = "button";
        modalButton.setAttribute("aria-label", "close dialog");
        modalButton.innerHTML = "&times;";

        const heading = document.createElement("h3");
        heading.textContent = tile.name;

        const description = document.createElement("p");
        description.textContent = tile.description;

        const usesHeading = document.createElement("h4");
        usesHeading.textContent = "Common uses";

        const usesList = document.createElement("ul");

        tile.uses.forEach(use => {
            const listItem = document.createElement("li");
            listItem.textContent = use;
            usesList.append(listItem);
        });

        const advantagesHeading = document.createElement("h4");
        advantagesHeading.textContent = "Key advantages";

        const advantagesList = document.createElement("ul");

        tile.advantages.forEach(advantage => {
            const listItem = document.createElement("li");
            listItem.textContent = advantage;
            advantagesList.append(listItem);
        } );

        const maintenance = document.createElement("p");
        maintenance.classList.add("maintenance-note");
        maintenance.textContent = tile.maintenance;

        content.append(modalButton, heading, description, usesHeading, usesList, advantagesHeading,
            advantagesList, maintenance
        );

        container.append(image, content)
        dialg.append(container)
        tileInformation. append(dialg)


    });
}


const tileLinks = document.querySelectorAll(".tile-card-link");

tileGrid.addEventListener("click", (event) => {
    const link = event.target.closest(".tile-card-link")
    if (!link) return;

    event.preventDefault();

    const linkId = link.getAttribute("href");

    const dialog = document.querySelector(linkId);

    console.log(dialog);

    if (dialog) {
        dialog.showModal();
    }
});

tileInformation.addEventListener("click", (event) => {
    const closeButton = event.target.closest(".closeModal");

    if(!closeButton) return;

    const dialog = closeButton.closest("dialog");

    dialog.close();
})

getTileData()

getdate()
