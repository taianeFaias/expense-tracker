const input = document.getElementById("input");
const btn = document.getElementById("btn-input");
const nameInput = document.getElementById("name-input");
const amountInput = document.getElementById("amount-input");
const dateInput = document.getElementById("data-input");
const categorySelect = document.getElementById("category-select");
const mainDiv = document.getElementById("main-div");
const table = document.getElementById("table");

const userExpents = [];

function createTable (){

    const tableRow = document.createElement("tr");
    tableRow.classList.add("table-row");
    table.appendChild(tableRow);

    const tableDate = document.createElement("td");
    tableDate.classList.add("table-input");
    tableRow.appendChild(tableDate);
    tableDate.textContent = dateInput.value;

    const tableDescription = document.createElement("td");
    tableDescription.classList.add("table-input");
    tableRow.appendChild(tableDescription);
    tableDescription.textContent = nameInput.value;

    const tableAmount = document.createElement("td");
    tableAmount.classList.add("table-input");
    tableRow.appendChild(tableAmount);
    tableAmount.textContent = amountInput.value;

    const tableCategory = document.createElement("td");
    tableCategory.classList.add("table-input");
    tableRow.appendChild(tableCategory);
    tableCategory.textContent = categorySelect.value;

}

function saveInArray(){

    const expense = {
        date: dateInput.value,
        name: nameInput.value,
        amount: Number(amountInput.value),
        category: categorySelect.value
    };

    userExpents.push(expense);

    console.log(userExpents);

}

function checkFields(){

    const hasDate = dateInput.value.trim() !== "";
    const hasAmount = amountInput.value.trim() !== "";
    const hasDescription = nameInput.value.trim() !== "";
    const hasCategory = categorySelect.value !== "";


    btn.disabled = !(hasDate && hasAmount && hasDescription && hasCategory);

}

function cleanInputField(){
    nameInput.value = "";
    amountInput.value = "";
    dateInput.value = "";
    categorySelect.value = "";
}

btn.addEventListener('click', () =>{
    saveInArray()
    createTable();
    cleanInputField();
})

dateInput.addEventListener("input", checkFields);
nameInput.addEventListener("input", checkFields);
amountInput.addEventListener("input", checkFields);
categorySelect.addEventListener("change", checkFields);


