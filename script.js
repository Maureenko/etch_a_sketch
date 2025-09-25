const container = document.querySelector('.container');
const button = document.getElementById('resizeGrid');

function getRandomRGB(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size){
    container.textContent = '';

    const squareSize = 960 / size;

    for(let i = 0; i < size * size; i++){
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener('mouseover', () =>{
            const randomColor = getRandomRGB();
            square.style.background = randomColor;
        });

        container.appendChild(square);
    }
}
createGrid(16);


button.addEventListener('click', () => {
    let newSize = prompt('Enter new grid size (1 - 100): ');

    newSize = parseInt(newSize);

    if (newSize && newSize > 0 && newSize <= 100){
        createGrid(newSize);
    } else{
        alert("Invalid input! Please enter a number between 0 and 100.")
    }
})