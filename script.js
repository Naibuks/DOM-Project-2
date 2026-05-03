document.addEventListener("DOMContentLoaded", function () {

  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  console.log(button);
  console.log(colorBox);
  

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  button.addEventListener("click", function () {
    const randomColor = getRandomColor();
    console.log("New Color:", randomColor);
    colorBox.style.backgroundColor = randomColor;
  });

});

