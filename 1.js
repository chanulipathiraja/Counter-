let count = 0;

const counter = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");

function updateCounter() {
  counter.textContent = count;
}

incrementBtn.addEventListener("click", function () {
  count++;
  updateCounter();
});

decrementBtn.addEventListener("click", function () {
  count--;
  updateCounter();
});

updateCounter();