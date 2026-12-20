const input = document.getElementById("input");
const btn = document.getElementById("btn-input");
const nameInput = document.getElementById("name-input");
const amountInput = document.getElementById("amount-input");
const categorySelect = document.getElementById("category-select");
const mainDiv = document.getElementById("main-div");

const userExpents = [];

btn.addEventListener('click', () =>{
    console.log(nameInput.value);
    console.log(amountInput.value);
    console.log(categorySelect.value);

    createExpense(nameInput, amountInput, categorySelect);

    saveInArray();

})

function createExpense (name, amount, category){
    const div = document.createElement("div");
    div.innerHTML = "this is a div";
    div.classList.add("user-expense");
    document.body.appendChild(div);

    const nameParagraph = document.createElement("p");
    nameParagraph.classList.add("name");
    div.appendChild(nameParagraph);
    nameParagraph.textContent = `Name: ${name.value}`;

    const amountParagraph = document.createElement("p");
    amountParagraph.classList.add("amount");
    div.appendChild(amountParagraph);
    amountParagraph.textContent = `Amount: ${amount.value}`;

    const categoryParagraph = document.createElement("p");
    categoryParagraph.classList.add("category");
    div.appendChild(categoryParagraph);
    categoryParagraph.textContent = `Category: ${category.value}`;

    return div;
}

function saveInArray(){

    const expense = {
        name: nameInput.value,
        amount: Number(amountInput.value),
        category: categorySelect.value
    };

    userExpents.push(expense);

    console.log(userExpents);

}


