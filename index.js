
const display = document.getElementById("display");

function appendToDisplay(input) {
    if ("0123456789+-*/.".includes(input)) {
    display.value += input;
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1)
}

function calculate() {
    try {
        const lastChar = display.value.slice(-1);

        // Cegah kalau terakhir operator
        if ("+-*/".includes(lastChar)) {
            display.value = "error";
            return;
        }

        display.value = Function("return " + display.value)();
    } catch (error) {
        display.value = "error";
    }
}