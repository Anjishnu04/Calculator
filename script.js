const displayEl = document.getElementById("display");
const historyEl = document.getElementById("history");

const acBtn = document.getElementById("ac");
const cBtn = document.getElementById("c");
const backBtn = document.getElementById("back");
const pmBtn = document.getElementById("plusminus");
const equalsBtn = document.getElementById("equals");
const keys = document.querySelectorAll(".key");

let expression = "";
let lastResult = null;

function refreshDisplay() {
  displayEl.textContent = expression || "0";
  historyEl.textContent = lastResult || "";
}

function append(ch) {
  expression += ch;
  refreshDisplay();
}

function allClear() {
  expression = "";
  lastResult = "";
  refreshDisplay();
}

function clearEntry() {
  expression = "";
  refreshDisplay();
}

function backspace() {
  expression = expression.slice(0, -1);
  refreshDisplay();
}

function toggleSign() {
  if (expression.startsWith("-"))
    expression = expression.slice(1);
  else expression = "-" + expression;

  refreshDisplay();
}

function safeEval(expr) {
  expr = expr.replace(/%/g, "/100");
  return Function("return " + expr)();
}

function evaluateExpression() {
  try {
    const result = safeEval(expression);
    lastResult = expression + " = " + result;
    expression = String(result);
    refreshDisplay();
  } catch {
    displayEl.textContent = "Error";
    setTimeout(refreshDisplay, 800);
  }
}

/* Event Listeners */

keys.forEach((key) => {
  key.addEventListener("click", () => {
    if (key.dataset.key === "=") {
      evaluateExpression();
    } else {
      append(key.dataset.key);
    }
  });
});

acBtn.addEventListener("click", allClear);
cBtn.addEventListener("click", clearEntry);
backBtn.addEventListener("click", backspace);
pmBtn.addEventListener("click", toggleSign);
equalsBtn.addEventListener("click", evaluateExpression);

/* Keyboard Support */
window.addEventListener("keydown", (e) => {
  const k = e.key;

  if (k === "Enter") return evaluateExpression();
  if (k === "Backspace") return backspace();
  if (k === "Escape") return allClear();

  if (/^[0-9+\-*/().%]$/.test(k)) append(k);
});
