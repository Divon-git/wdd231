import getdate from "./date.js";





const params = window.location.search;
console.log(params);

const info = new URLSearchParams(params);

console.log(info);

const length = Number(info.get("length"));
const width = Number(info.get("width"));

console.log(`legth:${length}`);
console.log(`width:${width}`);



const tileArea =  Number(info.get("tileSize"));

console.log(tileArea);


const resultDetails = document.querySelector("#resultDetails");
const errorMessage = document.querySelector("#errorMessage");
const floorArea = document.querySelector("#floorArea");
const numberTiles = document.querySelector("#tileCount");
const packing = document.querySelector("#packingPoint");
const cartons = document.querySelector("#cartons");
const explain = document.querySelector("#clarity");




const tileSizes = {
    "0.09": "30 × 30 cm",
    "0.16": "40 × 40 cm",
    "0.36": "60 × 60 cm",
    "0.72": "60 × 120 cm"
}; 

if (
    !Number.isFinite(length) ||
    !Number.isFinite(width) ||
    length <= 0 ||
    width <= 0 ||
    !tileSizes[String(tileArea)]
) {
    errorMessage.hidden = false
}else if(tileArea in tileSizes) {
    console.log(`confirmed ${tileArea}`);
    const roomArea = length * width;
    console.log(`room area: ${roomArea.toFixed(1)}`);

    const tilesNeeded = Math.ceil(roomArea / tileArea);

    console.log(`tiles needed: ${tilesNeeded}`);

    const totalTiles = Math.ceil(tilesNeeded * 1.10);
    const extraTiles =  totalTiles - tilesNeeded;

    console.log(`total tiles: ${totalTiles}`);


    let packingPoint;
    let perCarton;

    if (tileArea === 0.09) {
        packingPoint = 1.08;
        perCarton = 12;
    }else if (tileArea === 0.16) {
        packingPoint = 0.96;
        perCarton = 6;
    }else if (tileArea === 0.36) {
        packingPoint = 1.44;
        perCarton = 4;
    }else if (tileArea === 0.72) {
        packingPoint = 1.44;
        perCarton = 2;
    }
    console.log(`packingpoint: ${packingPoint}`);
    
    
    const carton = Math.ceil(roomArea / packingPoint);
    
    console.log(`carton: ${carton}`);
    explain.textContent = `At ${packingPoint}m² packing point, there are ${perCarton} tiles each in a carton, You would need ${carton} cartons plus ${extraTiles} additional extra Tile pieces`;
    packing.textContent = packingPoint
    console.log(`At a ${packingPoint} packing point, there are ${perCarton} tiles each in a carton so you would need ${carton} cartons plus ${extraTiles} additional extra Tile pieces`);

    const msg = document.querySelector(".result-message");
    msg.textContent = "Your estimated Results"

    floorArea.textContent = `${roomArea}m²`;
    numberTiles.textContent = `${tilesNeeded} Tiles`;
    let cartn;
    if (carton > 1) {
        cartn = "cartons"
    }else {
       cartn = "carton"
    }
    cartons.textContent = `${carton} ${cartn} And an extra ${extraTiles} Tiles `;

}


getdate()
