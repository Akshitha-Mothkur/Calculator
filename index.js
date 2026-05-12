let display = document.getElementById("res");

function appendDisplay(value) {
    if (display.value == "0") {
        display.value = value;
    }
    else {
        display.value = display.value + value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function calculate() {

    let exp = display.value;

    if (exp.includes("+")) {

        let parts = exp.split("+");

        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);

        display.value = num1 + num2;
    }

    else if (exp.includes("-")) {

        let parts = exp.split("-");

        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);

        display.value = num1 - num2;
    }

    else if (exp.includes("*")) {

        let parts = exp.split("*");

        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);

        display.value = num1 * num2;
    }

    else if (exp.includes("/")) {

        let parts = exp.split("/");

        let num1 = Number(parts[0]);
        let num2 = Number(parts[1]);

        display.value = num1 / num2;
    }
}