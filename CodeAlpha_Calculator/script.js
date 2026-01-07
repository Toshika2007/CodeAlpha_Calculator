let display = document.getElementById("display");
let isOn = false;

function turnOn() {
    isOn = true;
    display.disabled = false;
    display.value = "";
}

function appendValue(value) {
    if (!isOn) return;
    display.value += value;
}

function clearDisplay() {
    if (!isOn) return;
    display.value = "";
}

function deleteLast() {
    if (!isOn) return;
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    if (!isOn) return;

    try {
        let expr = display.value;

        // Convert sin, cos, tan to Math functions
        expr = expr.replace(/sin/g, "Math.sin");
        expr = expr.replace(/cos/g, "Math.cos");
        expr = expr.replace(/tan/g, "Math.tan");

        display.value = eval(expr);
    } catch {
        display.value = "Error";
    }
}

function appendFunc(func) {
    if (!isOn) return;
    display.value += func + "(";
}

function square() {
    if (!isOn) return;
    display.value = Math.pow(eval(display.value), 2);
}


/* Keyboard Support */
document.addEventListener("keydown", function (event) {
    if (!isOn) return;

    event.preventDefault();

    if ((event.key >= '0' && event.key <= '9') || "+-*/().".includes(event.key)) {
        appendValue(event.key);
    } 
    else if (event.key === "Enter") {
        calculateResult();
    } 
    else if (event.key === "Backspace") {
        deleteLast();
    } 
    else if (event.key === "Escape") {
        clearDisplay();
    }
});
