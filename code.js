let shotsFiredCount = 0;
let shotsMadeCount = 0;
let hiveTipsCount = 0;
let defense = 50;

const countDisplay = document.getElementById("count");
const decrementOneButton = document.getElementById("decrement-one");
const incrementOneButton = document.getElementById("increment-one");
const incrementFourButton = document.getElementById("increment-four");

const shotsMadeDisplay = document.getElementById("shots-made-count");
const madeDecrementOneButton = document.getElementById("made-decrement-one");
const madeIncrementOneButton = document.getElementById("made-increment-one");
const madeIncrementFourButton = document.getElementById("made-increment-four");

const hiveTipsDisplay = document.getElementById("hive-tips-count");
const tipsDecrementOneButton = document.getElementById("tips-decrement-one");
const tipsIncrementOneButton = document.getElementById("tips-increment-one");

const defenseSlider = document.getElementById("defense-slider");
const defenseValue = document.getElementById("defense-value");

function changeShotsFiredCount(amount) {
    shotsFiredCount += amount;
    countDisplay.textContent = shotsFiredCount;
}

function changeShotsMadeCount(amount) {
    shotsMadeCount += amount;
    shotsMadeDisplay.textContent = shotsMadeCount;
}

function changeHiveTipsCount(amount) {
    hiveTipsCount += amount;
    hiveTipsDisplay.textContent = hiveTipsCount;
}

decrementOneButton.addEventListener("click", () => changeShotsFiredCount(-1));
incrementOneButton.addEventListener("click", () => changeShotsFiredCount(1));
incrementFourButton.addEventListener("click", () => changeShotsFiredCount(4));

madeDecrementOneButton.addEventListener("click", () => changeShotsMadeCount(-1));
madeIncrementOneButton.addEventListener("click", () => changeShotsMadeCount(1));
madeIncrementFourButton.addEventListener("click", () => changeShotsMadeCount(4));

tipsDecrementOneButton.addEventListener("click", () => changeHiveTipsCount(-1));
tipsIncrementOneButton.addEventListener("click", () => changeHiveTipsCount(1));

defenseSlider.addEventListener("input", () => {
    defense = Number(defenseSlider.value);
    defenseValue.textContent = `${defense}%`;
});