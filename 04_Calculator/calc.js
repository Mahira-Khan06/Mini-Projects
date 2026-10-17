const currentValue = document.getElementById("current-value");
const previousOperation = document.getElementById("previous-operation");
const keypad = document.querySelector(".keypad");
const motionButton = document.getElementById("motion-button");
const orbitRings = document.querySelectorAll(".orbit-ring");

let displayedNumber = "0";
let storedNumber = null;
let selectedOperator = null;
let waitingForNextNumber = false;

function updateDisplay() {
    currentValue.textContent = displayedNumber;
}

function enterNumber(number) {
    if (waitingForNextNumber) {
        displayedNumber = number;
        waitingForNextNumber = false;
    } else if (displayedNumber === "0") {
        displayedNumber = number;
    } else {
        displayedNumber += number;
    }

    updateDisplay();
}

function enterDecimal() {
    if (waitingForNextNumber) {
        displayedNumber = "0.";
        waitingForNextNumber = false;
    } else if (!displayedNumber.includes(".")) {
        displayedNumber += ".";
    }

    updateDisplay();
}

function calculate(firstNumber, secondNumber, operator) {
    if (operator === "+") return firstNumber + secondNumber;
    if (operator === "-") return firstNumber - secondNumber;
    if (operator === "*") return firstNumber * secondNumber;

    if (operator === "/") {
        if (secondNumber === 0) {
            return "Cannot divide by 0";
        }

        return firstNumber / secondNumber;
    }

    return secondNumber;
}

function getOperatorSymbol(operator) {
    if (operator === "*") return "×";
    if (operator === "/") return "÷";

    return operator;
}

function chooseOperator(operator) {
    const number = Number(displayedNumber);

    if (selectedOperator && !waitingForNextNumber) {
        const result = calculate(
            storedNumber,
            number,
            selectedOperator
        );

        if (typeof result === "string") {
            displayedNumber = result;
            storedNumber = null;
            selectedOperator = null;
            waitingForNextNumber = true;
            updateDisplay();
            return;
        }

        displayedNumber = String(Number(result.toFixed(8)));
    }

    storedNumber = Number(displayedNumber);
    selectedOperator = operator;
    waitingForNextNumber = true;

    previousOperation.textContent =
        `${displayedNumber} ${getOperatorSymbol(operator)}`;

    updateDisplay();
}


function showResult() {
    if (selectedOperator === null || storedNumber === null) {
        return;
    }

    const secondNumber = Number(displayedNumber);
    const firstNumber = storedNumber;
    const operator = selectedOperator;

    const result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    previousOperation.textContent =
        `${firstNumber} ${getOperatorSymbol(operator)} ${secondNumber} =`;

    if (typeof result === "string") {
        displayedNumber = result;
    } else {
        displayedNumber = String(Number(result.toFixed(8)));
    }

    storedNumber = null;
    selectedOperator = null;
    waitingForNextNumber = true;

    updateDisplay();
}

function clearCalculator() {
    displayedNumber = "0";
    storedNumber = null;
    selectedOperator = null;
    waitingForNextNumber = false;

    previousOperation.textContent = "";

    updateDisplay();
}

function changeSign() {
    if (displayedNumber === "0") return;

    displayedNumber = String(Number(displayedNumber) * -1);

    updateDisplay();
}

function convertToPercent() {
    displayedNumber = String(Number(displayedNumber) / 100);

    updateDisplay();
}

keypad.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
        return;
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
        return;
    }

    const action = button.dataset.action;

    if (action === "clear") clearCalculator();
    if (action === "sign") changeSign();
    if (action === "percent") convertToPercent();
    if (action === "decimal") enterDecimal();
    if (action === "equals") showResult();
});

