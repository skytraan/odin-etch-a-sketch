const container = document.querySelector("#grid-container");
const customGridButton = document.querySelector("#custom-button");
const randomizeButton = document.querySelector("#randomize-button");
let currentGridSize = 16;
let randomColor = false;

// inital setup
createGrid(currentGridSize);

function promptUser(){
    let userGridSize = prompt("Insert dimension for grid (single number)");
    return userGridSize;
}

function createGrid(gridSize){
    container.innerHTML = ""; // resetting the grid

    for (let i = 0; i<gridSize; i++){
        // making the rows
        const row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < gridSize; j++){
            // filling in the rows
            const square = document.createElement("div");
            square.classList.add("grid-square");

            // functionality for coloring squares when hovering over
            square.addEventListener("mouseover", () => {
                square.style.backgroundColor = randomColor 
                        ? getRandomColor() : "black";
            });

            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

function getGridSize(){
    let size;
    while (true) {
        size = prompt("Enter number of squares per side (1-100): ");

        if (size == null){
            return null;
        }

        size = Number(size);
        // only return if valid
        if (Number.isInteger(size) && size>=1 && size<=100){
            currentGridSize = size;
            return size;
        } 
        alert("Invalid input. Enter a number between 1 and 100.");
    }
}

// Returns a valid rgb color as a string
function getRandomColor(){
    return `rgb(
        ${Math.floor(Math.random() * 256)}, 
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)}
    )`;
}

customGridButton.addEventListener("click", () => {
    const userGridSize = getGridSize();
    if (userGridSize !== null){ // if the user didn't click cancel
        createGrid(userGridSize);
    }
});

randomizeButton.addEventListener("click", () => {
    if (!randomColor){
        randomColor = true;
        randomizeButton.textContent = "Randomize Colors: On";
        createGrid(currentGridSize);
    }
    else {
        randomColor = false;
        randomizeButton.textContent = "Randomize Colors: Off";
        createGrid(currentGridSize);
    }
});
