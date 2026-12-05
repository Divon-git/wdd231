const info = window.location.search;
console.log(info);

const params = new URLSearchParams(info);
console.log(params);

const  firstname = params.get("first");
const  lastname = params.get("last");
const  phone = params.get("phone");
const  mail = params.get("email");
const  ordinance = params.get("ordinance");
const  date = params.get("date");
const  locate = params.get("location");








console.log(firstname);

const result = document.querySelector("#results").innerHTML = `
<P>first Name: ${firstname}</p>
<P>last Name: ${lastname}</p>
<P>phone Number: ${phone}</p>
<P>Email: ${mail}</p>
<P>Ordinance: ${ordinance}</p>
<P>Date: ${date}</p>
<P>Location: ${locate}</p>`;
