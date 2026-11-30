
const screen = document.getElementById("screen");
const expression = document.getElementById("expression");

let currentInput = "0";
let justCalculated = false;

function updateDisplay() {
    screen.value = currentInput;
}

function appendValue(value) {
    if (justCalculated) {
        if ("0123456789.".includes(value)) {
            currentInput = "0";
        }
        justCalculated = false;
    }

    if (currentInput === "0" && "0123456789".includes(value)) {
        currentInput = value;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    expression.textContent = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLast() {
    if (justCalculated) {
        clearDisplay();
        return;
    }

    currentInput = currentInput.slice(0, -1) || "0";
    updateDisplay();
}

function calculate() {
    try {
        const exp = currentInput;

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(exp)) {
            throw new Error("Invalid expression");
        }

        const result = Function(
            '"use strict"; return (' + exp + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression.textContent = exp + " =";
        currentInput = String(
            Number(result.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch {
        screen.value = "Error";
        currentInput = "0";
        justCalculated = true;
    }
}

function scientific(action) {
    const number = Number(currentInput);

    let result;

    switch (action) {
        case "sin":
            result = Math.sin(number * Math.PI / 180);
            break;

        case "cos":
            result = Math.cos(number * Math.PI / 180);
            break;

        case "tan":
            result = Math.tan(number * Math.PI / 180);
            break;

        case "sqrt":
            result = Math.sqrt(number);
            break;

        case "square":
            result = number * number;
            break;

        case "log":
            result = Math.log10(number);
            break;

        case "sign":
            result = -number;
            break;
    }

    if (!Number.isFinite(result)) {
        screen.value = "Error";
        currentInput = "0";
        justCalculated = true;
        return;
    }

    expression.textContent = action + "(" + currentInput + ")";

    currentInput = String(
        Number(result.toPrecision(12))
    );

    justCalculated = true;
    updateDisplay();
}

// Handle calculator buttons
document.querySelector(".buttons").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            appendValue(value);
        }

        if (action === "clear") clearDisplay();
        if (action === "delete") deleteLast();
        if (action === "calculate") calculate();

        if (["sin", "cos", "tan", "sqrt",
             "square", "log", "sign"].includes(action)) {
            scientific(action);
        }
    }
);

// Keyboard support
document.addEventListener("keydown", function(event) {

    if (/^[0-9+\-*/%.()]$/.test(event.key)) {
        appendValue(event.key);
    }

    if (event.key === "Enter") {
        calculate();
    }

    if (event.key === "Backspace") {
        deleteLast();
    }

    if (event.key === "Escape") {
        clearDisplay();
    }
});

updateDisplay();
