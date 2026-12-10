import getdate from "./date.js";

const tileForm = document.querySelector("#tileForm");

const results = document.querySelector("#results");
const resultMessage = document.querySelector(".result-message");
const resultDetails = document.querySelector(".result-details");

const floorArea = document.querySelector("#floorArea");
const tileCount = document.querySelector("#tileCount");
const extraTiles = document.querySelector("#extraTiles");

tileForm.addEventListener("submit", (event) => {
    event.preventDefault();



    const length = Number(document.querySelector("#length").value);
    const width = Number(document.querySelector("#width").value);
    const tileArea = Number(document.querySelector("#tileSize").value);

    const roomArea = length * width;
    // calculate tiles 
    const tilesNeeded = Math.ceil(roomArea / tileArea);

    // extra tiles 
    const totalTiles = Math.ceil(tilesNeeded * 1.10);

    // show reult 
    floorArea.textContent = `${roomArea.toFixed(2)} m²`;

    tileCount.textContent = tilesNeeded;
    extraTiles.textContent = totalTiles;

    resultMessage.textContent = "Here are the estimated materials for your project:";

    resultDetails.hidden = false;

});

getdate()







