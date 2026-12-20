const input = document.getElementById("input");
const btn = document.getElementById("btn-input");
const nameInput = document.getElementById("name-input");
const amountInput = document.getElementById("amount-input");
const dataInput = document.getElementById("data-input");
const categorySelect = document.getElementById("category-select");
const mainDiv = document.getElementById("main-div");
const table = document.getElementById("table");

const userExpents = [];

btn.addEventListener('click', () =>{
    console.log(nameInput.value);
    console.log(amountInput.value);
    console.log(categorySelect.value);

    createTable(saveInArray());


})

function createTable (){

    // <tr>
    //         <td>dkkdkd</td>
    //         <td>okdokd</td>
    //         <td></td>
    //         <td></td>
    //     </tr>

    const tableRow = document.createElement("tr");
    tableRow.classList.add("table-row");
    table.appendChild(tableRow);

    //for (let i = 0; )

    const tableData = document.createElement("td");
    tableData.classList.add("table-input");
    tableRow.appendChild(tableData);
    tableData.textContent = dataInput.value;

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
        name: nameInput.value,
        amount: Number(amountInput.value),
        category: categorySelect.value
    };

    userExpents.push(expense);

    console.log(userExpents);

}


