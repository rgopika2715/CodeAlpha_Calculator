
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let expression = "";
let justCalculated = false;

function updateDisplay() {
    currentDisplay.textContent = currentInput;
    previousDisplay.textContent = expression;
}

function enterNumber(number) {
    if (currentInput === "Error" || waitingForSecondNumber || justCalculated) {
        currentInput = number;
        waitingForSecondNumber = false;
        justCalculated = false;
        if (!operator) expression = "";
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function enterDecimal() {
    if (currentInput === "Error" || waitingForSecondNumber || justCalculated) {
        currentInput = "0.";
        waitingForSecondNumber = false;
        justCalculated = false;
        if (!operator) expression = "";
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (currentInput === "Error") return;

    if (operator && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = Number(currentInput);
    operator = nextOperator;
    expression = `${currentInput} ${nextOperator}`;
    waitingForSecondNumber = true;
    justCalculated = false;

    updateDisplay();
}

function calculate() {
    if (operator === null || waitingForSecondNumber) return;

    const secondNumber = Number(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                expression = "Cannot divide by zero";
                firstNumber = null;
                operator = null;
                waitingForSecondNumber = true;
                justCalculated = false;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    expression = `${firstNumber} ${operator} ${secondNumber} =`;
    currentInput = String(Number(result.toPrecision(12)));

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    justCalculated = true;

    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    firstNumber = null;
    operator = null;
    expression = "";
    waitingForSecondNumber = false;
    justCalculated = false;
    updateDisplay();
}

function deleteNumber() {
    if (currentInput === "Error") {
        clearCalculator();
        return;
    }

    if (waitingForSecondNumber || justCalculated) return;

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    updateDisplay();
}

function percentage() {
    if (currentInput === "Error") return;

    currentInput = String(Number(currentInput) / 100);
    justCalculated = false;
    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        enterNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
        if (action === "decimal") enterDecimal();
        if (action === "calculate") calculate();
        if (action === "percent") percentage();
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        enterNumber(key);
    } else if (key === ".") {
        enterDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        percentage();
    }
});

updateDisplay();
