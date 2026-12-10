const sourceText = document.querySelector("#source-text");
const convertButton = document.querySelector("#go");
const resultText = document.querySelector("#result-text");

function makeText(character, className) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = character;
  return span;
}

function addLetter(letter) {
  const image = document.createElement("img");
  let fileName = letter + ".png";

  if (letter === letter.toLowerCase()) {
    fileName = "small_" + fileName;
  }

  const angle = Math.round(Math.random() * 14 - 7);
  image.src = "images/" + fileName;
  image.alt = letter;
  image.className = "cutout-letter";
  image.draggable = false;
  image.style.transform = "rotate(" + angle + "deg)";
  image.addEventListener("error", function () {
    image.replaceWith(makeText(letter, "literal-character"));
  });
  resultText.append(image);
}

function convertText() {
  resultText.textContent = "";

  for (const character of sourceText.value) {
    if (character.trim() === "") {
      resultText.append(makeText("", "word-space"));
    } else if ((character >= "A" && character <= "Z") || (character >= "a" && character <= "z")) {
      addLetter(character);
    } else {
      resultText.append(makeText(character, "literal-character"));
    }
  }
}

convertButton.addEventListener("click", convertText);

sourceText.addEventListener("keydown", function (event) {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    convertText();
  }
});
