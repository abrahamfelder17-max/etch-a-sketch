const container = document.querySelector("#container");

const resizeButton = document.querySelector("#resize-button");

resizeButton.addEventListener("click", () => {
  const answer = prompt("How many squares per side ?");
  const size = Number(answer);

  if (!Number.isInteger(size) || size < 1 || size > 100) {
    return;
  }

  container.replaceChildren();
  createGrid(size);
});

function createGrid(size) {
  const squareSize = 480 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");
    square.style.width = squareSize + "px";
    square.style.height = squareSize + "px";

    let passes = 0;

    square.addEventListener("mouseenter", () => {
      passes = Math.min(passes + 1, 10);

      const red = Math.floor(Math.random() * 256);
      const green = Math.floor(Math.random() * 256);
      const blue = Math.floor(Math.random() * 256);
      const opacity = passes / 10;

      square.style.backgroundColor = `rgb(${red}, ${green}, ${blue}, ${opacity})`;
    });

    container.appendChild(square);
  }
}

createGrid(16);
