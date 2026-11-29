
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const buttons = document.querySelector(".buttons");

let currentValue = "0";
let previousValue = "";
let operation = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.innerText = currentValue;
    previousDisplay.innerText = operation
        ? `${previousValue} ${operation}`
        : "";
}

function appendNumber(number) {
    if (currentValue === "Error") currentValue = "0";

    if (shouldReset) {
        currentValue = "0";
        shouldReset = false;
    }

    if (number === "." && currentValue.includes(".")) return;

    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}

function chooseOperation(op) {
    if (currentValue === "Error") return;

    if (operation !== null && !shouldReset) {
        calculate();
    }

    previousValue = currentValue;
    operation = op;
    shouldReset = true;

    updateDisplay();
}

function calculate() {
    if (operation === null || shouldReset) return;

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    let result;

    switch (operation) {
        case "+":
            result = prev + current;
            break;

        case "-":
            result = prev - current;
            break;

        case "*":
            result = prev * current;
            break;

        case "/":
            result = current === 0 ? "Error" : prev / current;
            break;
    }

    currentValue = result === "Error"
        ? "Error"
        : String(Number(result.toPrecision(12)));

    previousValue = "";
    operation = null;
    shouldReset = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operation = null;
    shouldReset = false;

    updateDisplay();
}

function deleteNumber() {
    if (currentValue === "Error" || shouldReset) {
        currentValue = "0";
        shouldReset = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}

function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

buttons.addEventListener("click", (e) => {
    const button = e.target;

    if (!button.matches("button")) return;

    if (button.dataset.number !== undefined) {
        appendNumber(button.dataset.number);
    }

    if (button.dataset.operation) {
        chooseOperation(button.dataset.operation);
    }

    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "percent":
            percentage();
            break;

        case "equals":
            calculate();
            break;
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") {
        appendNumber(e.key);
    }

    if (e.key === ".") {
        appendNumber(".");
    }

    if (["+", "-", "*", "/"].includes(e.key)) {
        chooseOperation(e.key);
    }

    if (e.key === "Enter" || e.key === "=") {
        calculate();
    }

    if (e.key === "Backspace") {
        deleteNumber();
    }

    if (e.key === "Escape") {
        clearCalculator();
    }

    if (e.key === "%") {
        percentage();
    }
});

updateDisplay();
