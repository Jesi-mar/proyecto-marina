document.getElementById("myButton").addEventListener("click", function () {
  alert("Button clicked!");
});

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

console.log("getRandomColor:", getRandomColor());

document
  .getElementById("changeColorButton")
  .addEventListener("click", function () {
    document.querySelector("h1").style.color = getRandomColor();
  });

document.getElementById("inputField").addEventListener("input", function (event) {
  document.getElementById("liveText").textContent = event.target.value;
});
