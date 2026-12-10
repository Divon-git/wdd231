import getdate from "./date.js";

const storageKey = "tileSettingsSavedRooms";

const measurementForm = document.querySelector("#measurementForm")
const roomNameInput =  document.querySelector("#roomName");
const roomLengthInput =  document.querySelector("#roomLength");
const roomWidthInput =  document.querySelector("#roomWidth");
const savedRoomsList =  document.querySelector("#savedRoomsList");
const emptyMessage =  document.querySelector("#emptyMessage");
const totalArea =  document.querySelector("#totalArea");
const formMessage =  document.querySelector("#formMessage");
const clearRoomsButton =  document.querySelector("#clearRoomsButton");

function getSavedRooms() {
    try {
        const storedRooms = localStorage.getItem(storageKey);

        if (storedRooms === null) {
            return [];
        }

        const rooms = JSON.parse(storedRooms);


        // checking if rooms is an array
        if (Array.isArray(rooms)) {
            return rooms
        }else {
            return [];
        }
    } catch (error) {
        console.log("could not read saved rooms:", error);
        return [];
    }
}

// keeping saved rooms available 

let savedRooms = getSavedRooms();

// save 

function saveRooms() {
    try{
        localStorage.setItem(storageKey, JSON.stringify(savedRooms));
        return true;
    }catch (error) {
        console.log("could not save rooms:", error);
        return false;
    }
}

// message 

function showMessage(message, messageType) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${messageType}`
}

// display 

function creatRoomcard(room) {
    const card = document.createElement("article");
    card.classList.add("room-card");

    const details = document.createElement("div");

    const heading = document.createElement("h4");
    heading.textContent = room.name;

    const dimentions = document.createElement("p");
    dimentions.textContent = `Length: ${room.length} m x width: ${room.width} m`;

    const area = document.createElement("p");
    area.classList.add("room-area");
    area.textContent = `${room.area.toFixed(2)} m²`

    const deletebutton = document.createElement("button");
    deletebutton.type = "button";
    deletebutton.classList.add("delete-room-button");
    deletebutton.textContent = "Delete Room"
    deletebutton.dataset.roomId = room.id;
    deletebutton.setAttribute("aria-label", `Delete ${room.name}`);

    details.append(heading, dimentions, area);
    card.append(details, deletebutton);

    return card;
}

// display all card 

function displaySavedRooms() {
    savedRoomsList.replaceChildren();

    let combinedArea = 0;

    savedRooms.forEach(room => {
        const roomCard = creatRoomcard(room);
        savedRoomsList.appendChild(roomCard);

        combinedArea += room.area;
        
    });

    // empty message if no rooms
    emptyMessage.hidden = savedRooms.length > 0;

    // show combined floor area 
    totalArea.textContent = `${combinedArea.toFixed(2)} m²`;
}

// form submission 
measurementForm.addEventListener ("submit", (event) => {
    event.preventDefault()

    const name = roomNameInput.value.trim();
    const length = Number(roomLengthInput.value);
    const width = Number(roomWidthInput.value);

    // check input 

    if ( name === "" || !Number.isFinite(length) || !Number.isFinite(width) || length <= 0 || width <= 0 || length > 1000 || width > 1000) {
        showMessage(
            "Please enter a room name and valid dimensions greater than zero.",
            "error"
        );
        return
    }

    // calculate room area 

    const area = length * width;

    // room object 
    const newRoom = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: name,
        length: length,
        width: width,
        area: area
    };

    // add room to array 
    savedRooms.push(newRoom);

    // save in browser 
    if  (!saveRooms()) {
        savedRooms.pop();

        showMessage(
            "Your room could not be saved. Check your browser's storage settings.",
            "error"
        );
        return;
    }

    // refresh wwith display sav room funtion 
    displaySavedRooms();

    // display calculaton success 
    showMessage(
        `${name} saved successfully. Its floor area is ${area.toFixed(2)} m².`,
        "success"
    );

    // clear form 
    measurementForm.reset();
    roomNameInput.focus();
});

// delete room 
savedRoomsList.addEventListener("click", (event) => {
    if (!event.target.matches(".delete-room-button")) {
        return;
    }

    const roomId = event.target.dataset.roomId;

    savedRooms = savedRooms.filter(room => {
        return room.id !== roomId;
    });

    if (!saveRooms()) {
        savedRooms = previousRooms;

        showMessage(
            "The room could not be deleted from storage.",
            "error"
        );
        return;
    } 
    
    displaySavedRooms()
    showMessage("Room deleted.", "success");

})

// delete all rooms 

clearRoomsButton.addEventListener("click", () => {
    if (savedRooms.length === 0) {
        showMessage("There are no saved rooms to clear.", "error");
        return;
    }

    const shouldClear = window.confirm(
        "Are you sure you want to delete all saved room measurements?"
    );

    if (!shouldClear) {
        return;
    }

    const previousRooms = savedRooms;
    savedRooms = [];
    
    if (!saveRooms()) {
        savedRooms = previousRooms;

        showMessage(
            "Your saved rooms could not be cleared.",
            "error"
        );
        return;
    }

    displaySavedRooms();
    showMessage("All saved room measurements have been cleared.", "success")
});

displaySavedRooms();

getdate()


