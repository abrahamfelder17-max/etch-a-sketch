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

    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "black";
    });

    container.appendChild(square);
  }
}

createGrid(16);
