const expressionInput = document.getElementById("Expression");
const numberButtons = document.querySelectorAll(".numbers button");
const operatorButtons = document.querySelectorAll(".operators button");
const equalButton = document.querySelector(".equal-btn");

numberButtons.forEach(button => {
    button.addEventListener("click", function () {
        expressionInput.value += button.textContent;
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", function () {
        expressionInput.value += button.textContent;
    });
});

equalButton.addEventListener("click", function () {
    try {
        expressionInput.value = eval(expressionInput.value);
    } catch (e) {
        expressionInput.value = "Error";
    }
});

expressionInput.addEventListener("dblclick", function () {
    expressionInput.value = "";
});
