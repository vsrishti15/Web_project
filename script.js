function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

// Read both inputs, run the chosen function and show the answer
function calculate(operation) {
  let first = document.getElementById("num1").value;
  let second = document.getElementById("num2").value;
  let output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers";
    return;
  }
  output.textContent = "Result: " + operation(Number(first), Number(second));
}

document.getElementById("addBtn").addEventListener("click", function () { calculate(add); });
document.getElementById("subBtn").addEventListener("click", function () { calculate(subtract); });
document.getElementById("mulBtn").addEventListener("click", function () { calculate(multiply); });
document.getElementById("divBtn").addEventListener("click", function () { calculate(divide); });
