let autoShotsFiredCount = 0;
let autoShotsMadeCount = 0;
let autoHiveTipsCount = 0;
let teleopShotsFiredCount = 0;
let teleopShotsMadeCount = 0;
let teleopHiveTipsCount = 0;
let defense = 50;
let autoPark = false;
let teleopPark = false;
let blue = false;

const autoShotsFiredDisplay = document.getElementById("auto-shots-fired-count");
const autoFiredDecrementOneButton = document.getElementById("auto-fired-decrement-one");
const autoFiredIncrementOneButton = document.getElementById("auto-fired-increment-one");
const autoFiredIncrementFourButton = document.getElementById("auto-fired-increment-four");

const autoShotsMadeDisplay = document.getElementById("auto-shots-made-count");
const autoMadeDecrementOneButton = document.getElementById("auto-made-decrement-one");
const autoMadeIncrementOneButton = document.getElementById("auto-made-increment-one");
const autoMadeIncrementFourButton = document.getElementById("auto-made-increment-four");

const autoHiveTipsDisplay = document.getElementById("auto-hive-tips-count");
const autoTipsDecrementOneButton = document.getElementById("auto-tips-decrement-one");
const autoTipsIncrementOneButton = document.getElementById("auto-tips-increment-one");

const teleopShotsFiredDisplay = document.getElementById("teleop-shots-fired-count");
const teleopFiredDecrementOneButton = document.getElementById("teleop-fired-decrement-one");
const teleopFiredIncrementOneButton = document.getElementById("teleop-fired-increment-one");
const teleopFiredIncrementFourButton = document.getElementById("teleop-fired-increment-four");

const teleopShotsMadeDisplay = document.getElementById("teleop-shots-made-count");
const teleopMadeDecrementOneButton = document.getElementById("teleop-made-decrement-one");
const teleopMadeIncrementOneButton = document.getElementById("teleop-made-increment-one");
const teleopMadeIncrementFourButton = document.getElementById("teleop-made-increment-four");

const teleopHiveTipsDisplay = document.getElementById("teleop-hive-tips-count");
const teleopTipsDecrementOneButton = document.getElementById("teleop-tips-decrement-one");
const teleopTipsIncrementOneButton = document.getElementById("teleop-tips-increment-one");

const defenseSlider = document.getElementById("defense-slider");
const defenseValue = document.getElementById("defense-value");
const autoParkCheckbox = document.getElementById("auto-park-checkbox");
const teleopParkCheckbox = document.getElementById("teleop-park-checkbox");
const redAllianceCheckbox = document.getElementById("alliance-red");
const blueAllianceCheckbox = document.getElementById("alliance-blue");

function changeAutoShotsFiredCount(amount) {
    autoShotsFiredCount += amount;
    autoShotsFiredDisplay.textContent = autoShotsFiredCount;
}

function changeAutoShotsMadeCount(amount) {
    autoShotsMadeCount += amount;
    autoShotsMadeDisplay.textContent = autoShotsMadeCount;
}

function changeAutoHiveTipsCount(amount) {
    autoHiveTipsCount += amount;
    autoHiveTipsDisplay.textContent = autoHiveTipsCount;
}

function changeTeleopShotsFiredCount(amount) {
    teleopShotsFiredCount += amount;
    teleopShotsFiredDisplay.textContent = teleopShotsFiredCount;
}

function changeTeleopShotsMadeCount(amount) {
    teleopShotsMadeCount += amount;
    teleopShotsMadeDisplay.textContent = teleopShotsMadeCount;
}

function changeTeleopHiveTipsCount(amount) {
    teleopHiveTipsCount += amount;
    teleopHiveTipsDisplay.textContent = teleopHiveTipsCount;
}

autoFiredDecrementOneButton.addEventListener("click", () => changeAutoShotsFiredCount(-1));
autoFiredIncrementOneButton.addEventListener("click", () => changeAutoShotsFiredCount(1));
autoFiredIncrementFourButton.addEventListener("click", () => changeAutoShotsFiredCount(4));

autoMadeDecrementOneButton.addEventListener("click", () => changeAutoShotsMadeCount(-1));
autoMadeIncrementOneButton.addEventListener("click", () => changeAutoShotsMadeCount(1));
autoMadeIncrementFourButton.addEventListener("click", () => changeAutoShotsMadeCount(4));

autoTipsDecrementOneButton.addEventListener("click", () => changeAutoHiveTipsCount(-1));
autoTipsIncrementOneButton.addEventListener("click", () => changeAutoHiveTipsCount(1));

teleopFiredDecrementOneButton.addEventListener("click", () => changeTeleopShotsFiredCount(-1));
teleopFiredIncrementOneButton.addEventListener("click", () => changeTeleopShotsFiredCount(1));
teleopFiredIncrementFourButton.addEventListener("click", () => changeTeleopShotsFiredCount(4));

teleopMadeDecrementOneButton.addEventListener("click", () => changeTeleopShotsMadeCount(-1));
teleopMadeIncrementOneButton.addEventListener("click", () => changeTeleopShotsMadeCount(1));
teleopMadeIncrementFourButton.addEventListener("click", () => changeTeleopShotsMadeCount(4));

teleopTipsDecrementOneButton.addEventListener("click", () => changeTeleopHiveTipsCount(-1));
teleopTipsIncrementOneButton.addEventListener("click", () => changeTeleopHiveTipsCount(1));

defenseSlider.addEventListener("input", () => {
    defense = Number(defenseSlider.value);
    defenseValue.textContent = `${defense}%`;
});

autoParkCheckbox.addEventListener("change", () => {
    autoPark = autoParkCheckbox.checked;
});

teleopParkCheckbox.addEventListener("change", () => {
    teleopPark = teleopParkCheckbox.checked;
});

redAllianceCheckbox.addEventListener("change", () => {
    if (redAllianceCheckbox.checked) {
        blueAllianceCheckbox.checked = false;
        blue = false;
    }
});

blueAllianceCheckbox.addEventListener("change", () => {
    if (blueAllianceCheckbox.checked) {
        redAllianceCheckbox.checked = false;
        blue = true;
    } else {
        blue = false;
    }
});