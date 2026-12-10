function connectForm(task, calculate) {
  const form = document.getElementById(task);
  const result = form.querySelector(".result");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    calculate(form.elements, result);
  });
}

function showResult(result, message) {
  result.textContent = message;
  result.className = "result success";
}

function showError(result, message) {
  result.textContent = message;
  result.className = "result error";
}

function showArea(result, area) {
  const formattedArea = area.toLocaleString("uk-UA", { maximumFractionDigits: 8 });
  showResult(result, "Площа трикутника: " + formattedArea + " кв. од.");
}

function isTriangle(a, b, c) {
  return a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
}

function calculateHeron(fields, result) {
  const a = fields.a.valueAsNumber;
  const b = fields.b.valueAsNumber;
  const c = fields.c.valueAsNumber;

  if (!isTriangle(a, b, c)) {
    showError(result, "Введи три додатні сторони, які утворюють трикутник.");
    return;
  }

  const halfPerimeter = (a + b + c) / 2;
  const area = Math.sqrt(halfPerimeter * (halfPerimeter - a) * (halfPerimeter - b) * (halfPerimeter - c));
  showArea(result, area);
}

function calculateWithAngle(fields, result) {
  const a = fields.a.valueAsNumber;
  const b = fields.b.valueAsNumber;
  const angle = fields.angle.valueAsNumber;

  if (!(a > 0 && b > 0 && angle > 0 && angle < 180)) {
    showError(result, "Сторони мають бути додатні, а кут — між 0° і 180°.");
    return;
  }

  const radians = angle * Math.PI / 180;
  showArea(result, a * b * Math.sin(radians) / 2);
}

function calculateWithHeight(fields, result) {
  const base = fields.base.valueAsNumber;
  const height = fields.height.valueAsNumber;

  if (!(base > 0 && height > 0)) {
    showError(result, "Введи додатні значення основи й висоти.");
    return;
  }

  showArea(result, base * height / 2);
}

function calculateWithRadius(fields, result) {
  const a = fields.a.valueAsNumber;
  const b = fields.b.valueAsNumber;
  const c = fields.c.valueAsNumber;
  const radius = fields.radius.valueAsNumber;

  if (!isTriangle(a, b, c) || !(radius > 0)) {
    showError(result, "Введи сторони трикутника й додатний радіус.");
    return;
  }

  showArea(result, a * b * c / (4 * radius));
}

function hasOnlyDigits(text) {
  if (text === "") {
    return false;
  }

  for (const character of text) {
    if (character < "0" || character > "9") {
      return false;
    }
  }

  return true;
}

function checkPalindrome(fields, result) {
  let number = fields.number.value.trim();
  const negative = number[0] === "-";
  if (negative) {
    number = number.slice(1);
  }

  if (!hasOnlyDigits(number)) {
    showError(result, "Введи ціле число.");
    return;
  }

  while (number.length > 1 && number[0] === "0") {
    number = number.slice(1);
  }

  const reversed = number.split("").reverse().join("");

  if (number === "0" || (!negative && number === reversed)) {
    showResult(result, "Це число є паліндромом.");
  } else {
    showResult(result, "Це число не є паліндромом.");
  }
}

function sortedLetters(text) {
  const letters = [];
  for (const letter of text.toLowerCase()) {
    if (letter.trim() !== "") {
      letters.push(letter);
    }
  }
  return letters.sort().join("");
}

function checkAnagram(fields, result) {
  const first = sortedLetters(fields.first.value);
  const second = sortedLetters(fields.second.value);

  if (first === "" || second === "") {
    showError(result, "Введи обидва слова.");
    return;
  }

  if (first === second) {
    showResult(result, "Анаграма.");
  } else {
    showResult(result, "Не анаграма.");
  }
}

function findFibonacci(fields, result) {
  const index = fields.index.valueAsNumber;

  if (!Number.isInteger(index) || index < 1 || index > 78) {
    showError(result, "Введи цілий порядковий номер від 1 до 78.");
    return;
  }

  let previous = 0;
  let current = 1;

  for (let position = 1; position < index; position++) {
    const next = previous + current;
    previous = current;
    current = next;
  }

  showResult(result, "Число Фібоначчі №" + index + ": " + current + ".");
}

function checkFibonacci(fields, result) {
  const text = fields.number.value.trim();

  if (!hasOnlyDigits(text)) {
    showError(result, "Введи ціле невід’ємне число.");
    return;
  }

  const number = Number(text);
  if (!Number.isSafeInteger(number)) {
    showError(result, "Це число завелике для точної перевірки.");
    return;
  }

  let previous = 0;
  let current = 1;

  while (current < number) {
    const next = previous + current;
    previous = current;
    current = next;
  }

  if (current === number) {
    showResult(result, number + " належить послідовності Фібоначчі.");
  } else {
    showResult(result, number + " не належить послідовності Фібоначчі.");
  }
}

connectForm("heron", calculateHeron);
connectForm("sides-angle", calculateWithAngle);
connectForm("base-height-3", calculateWithHeight);
connectForm("base-height-4", calculateWithHeight);
connectForm("circumradius", calculateWithRadius);
connectForm("palindrome", checkPalindrome);
connectForm("anagram", checkAnagram);
connectForm("fibonacci-index", findFibonacci);
connectForm("fibonacci-member", checkFibonacci);
