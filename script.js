// script.js
const startButton = document.getElementById("startButton");
const milkFlow = document.querySelector(".milk-flow");
const milkLevel = document.getElementById("milkLevel");

startButton.addEventListener("click", () => {
  // Reset
  milkFlow.classList.remove("flowing");
  milkLevel.style.height = "0%";

  // Force reflow so animation restarts
  void milkFlow.offsetWidth;

  // Start flow and filling
  milkFlow.classList.add("flowing");
  milkLevel.style.height = "90%";
});
