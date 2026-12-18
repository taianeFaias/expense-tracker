const input = document.getElementById("input");
const btn = document.getElementById("btn-input");
const nameInput = document.getElementById("name-input");
const amountInput = document.getElementById("amount-input");
const categorySelect = document.getElementById("category-select");

btn.addEventListener('click', () =>{
    console.log(nameInput.value);
    console.log(amountInput.value);
    console.log(categorySelect.value);

})
