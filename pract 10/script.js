const cartCount = document.querySelector('#cart-count');
const cartButtons = document.querySelectorAll('.button--cart');

let numberOfBooks = 0;

function addBook() {
  numberOfBooks = numberOfBooks + 1;
  cartCount.textContent = numberOfBooks;
}

for (const button of cartButtons) {
  button.addEventListener('click', addBook);
}
