import getdate from "./date.js";

const npLink = document.querySelector(".npLink");
const  bronzeLink = document.querySelector(".bronzeLink");
const  silverLink = document.querySelector(".silverLink");
const  goldLink = document.querySelector(".goldLink");



// console.log(npLink);
// console.log(bronzeLink);



const npCard = document.querySelector("#npModal");
const bronzeCard = document.querySelector("#bronzeModal");
const silverCard = document.querySelector("#silverModal");
const goldCard = document.querySelector("#goldModal");
const dateTime = document.querySelector("#timestamp");
const submitButton = document.querySelector("#submitButton");

const closeMods = document.querySelectorAll(".closeModal");

 npLink.addEventListener("click", event => {
    event.preventDefault();
    npCard.showModal()
 })

 bronzeLink.addEventListener("click", event => {
    event.preventDefault();
    bronzeCard.showModal()
 })

 silverLink.addEventListener("click", event => {
    event.preventDefault();
    silverCard.showModal()
 })

 goldLink.addEventListener("click", event => {
    event.preventDefault();
    goldCard.showModal()
 })

 submitButton.addEventListener("click", () => {
   const currentDateTime = `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`;
   // console.log(currentDateTime);
   dateTime.value = currentDateTime;
 })



//  console.log(npCard)

closeMods.forEach(button => {
   button.addEventListener("click", () =>{
      button.closest("dialog").close();
   })
})



getdate()