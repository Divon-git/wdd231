import { places } from "../data/places.mjs";

const mainSec = document.querySelector(".discover-main");
const placesDiv = document.querySelector(".allplaces");
const messageBox = document.querySelector(".pageMessage")
const lastvisited = localStorage.getItem("lastvisit");
const aDay = 86400000;

if (lastvisited === null) {
   const welcomtext = document.createElement("h2")
   welcomtext.setAttribute("class", "welcomMessage");
   welcomtext.textContent = "Welcome!"

   messageBox.appendChild(welcomtext);

   
} else {
   const currentDate = Date.now();
   const diference = currentDate - lastvisited;
   const message = document.createElement("h2");
   message.setAttribute("class", "welcomMessage");
   let dayWord;
   if (diference < aDay){
      message.textContent = "Back so soon? Awsome!";
      messageBox.appendChild(message);
      console.table("Back so soon? Awsome!")
   }else {  
      const daysLast = Math.floor(diference / aDay);
      console.log(daysLast);
      if (dayWord > 1) {
         dayWord = "days"
      }else {
         dayWord = "day"
      }
      message.textContent = `You last visited ${daysLast} ${dayWord} ago.`;
      messageBox.appendChild(message);
      console.table(`${daysLast} days `)
      console.table(diference)
      console.table(currentDate);
   }
}

localStorage.setItem("lastvisit", Date.now());

console.log(places);

let classCount = 1
places.forEach(place => {
   const name = place.name;
   const address = place.address;
   const cost = place.cost;
   const desc = place.description;
   const category = place.category;
   const theImage = place.image;

   const section = document.createElement("section");
   const title = document.createElement("h2");
   const span = document.createElement("span");
   const spancategory = document.createElement("span");

   const imgBox = document.createElement("img");
   imgBox.setAttribute("src", theImage);
   imgBox.setAttribute("alt", "fun place to be in lagos");
   imgBox.setAttribute("loading", "lazy");
   imgBox.setAttribute("weight", "300");
   imgBox.setAttribute("height", "200");

   spancategory.setAttribute("class", "category");
   if (classCount === 1) {
      spancategory.classList.add("nature");
   }else if(classCount === 2) {
      spancategory.classList.add("art");
       
   }else if(classCount === 3) {
      spancategory.classList.add("park");
   }else if(classCount === 4) {
      spancategory.classList.add("waterPark");
   }else if(classCount === 5) {
      spancategory.classList.add("beach");
   }else if(classCount === 6) {
      spancategory.classList.add("apapa");
   }else if(classCount === 7) {
      spancategory.classList.add("recreation");
   }else if(classCount === 8) {
      spancategory.classList.add("museum");
   }

   classCount += 1;
   console.table(classCount)
   
   
   const paragraph = document.createElement("p");
   const addressspan = document.createElement("span");
   addressspan.setAttribute("class", "address");

   title.textContent = name;
   span.textContent = cost; 
   paragraph.textContent = desc;
   spancategory.textContent = category;
   addressspan.textContent = address;


   section.appendChild(imgBox);
   section.appendChild(title);
   section.appendChild(spancategory);
   section.appendChild(paragraph);
   section.appendChild(addressspan);




   placesDiv.appendChild(section);


});


