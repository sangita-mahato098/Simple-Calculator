const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        const value = this.getAttribute("data-value");

        if (value === "C") {
            display.value = "";
        }
        if (value === "C") {
    display.value = "";
}
else if (value === "=") {
    const parts = display.value.match(/^(\d+\.?\d*)([+\-*/])(\d+\.?\d*)$/);

    if (parts) {
        const num1 = Number(parts[1]);
        const operator = parts[2];
        const num2 = Number(parts[3]);

        if (operator === "+") display.value = num1 + num2;
        else if (operator === "-") display.value = num1 - num2;
        else if (operator === "*") display.value = num1 * num2;
        else if (operator === "/") {
            display.value = num2 === 0 ? "Cannot divide by 0" : num1 / num2;
        }
    } else {
        display.value = "Invalid";
    }
}
else if (value !== null) {
    display.value += value;
}

    });
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});