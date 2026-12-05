import getdate from "./date.js";

const info = window.location.search; 
// console.table(info);

const params = new URLSearchParams(info);
// console.table(params);

const dateApplied = params.get("timestamp")

const infoSection = document.querySelector(".Information");
const memberLevel = document.querySelector("#membershipApplied")


const fName = params.get("firstName");
const lName = params.get("LastName");
const email = params.get("email");
const phone = params.get("phone");
const business = params.get("organizationalTitle");
const membership = params.get("membership")


infoSection.innerHTML = `
<p>First Name: ${fName}</p>
<p>Last Name: ${lName}</p>
<p>Email Address: ${email}</p>
<p>Mobile Number: ${phone}</p>
<p>Business Name: ${business}</p>
<p>Date Applied: ${dateApplied}</p>`

memberLevel.innerHTML = membership







getdate()