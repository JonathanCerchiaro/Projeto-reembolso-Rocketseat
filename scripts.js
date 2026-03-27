// Seleciona os elementos do Formulário
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// Seleciona os elementos da lista 
const expenseList = document.querySelector("ul");
const expensesTotal = document.querySelector("aside header h2");
const expensesQuantity = document.querySelector("aside header p span");

// Adiciona/captura um evento de input ao campo de valor para permitir apenas números
amount.oninput = () => {
    let value = amount.value.replace(/\D/g, "");

    //Transformar o valor em centavos. 
    value = Number(value) / 100;

    amount.value = formatCurrencyBRL(value);
}

function formatCurrencyBRL(value) {
// Formata o valor no padrão de moeda brasileira (BRL)
 value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
 })

 // Retorna o valor formatado
 return value;
}

// Captura um evento de submit ao formulário para evitar o comportamento padrão de envio
form.onsubmit = (event) => {
    // Prevenir o comportamento padrão de recarregar a pagina
    event.preventDefault();

    // Cria um objeto com os detalhes na nova despesa.
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value, 
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    // Chama a função que ira adicionar o item na lista.
    expenseAdd(newExpense);
}

// Adiciona um novo item na lista.
function expenseAdd(newExpense) {
    try {
        // Cria o elemento para adicionar o item (li) na lista (ul).
        const expenseItem = document.createElement("li");
        expenseItem.classList.add('expense');

        // Cria o ícone da categoria. 
        const expenseIcon = document.createElement("img");
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute("alt", newExpense.category_name);

        // Cria a info da despesa. 
        const expenseInfo = document.createElement("div");
        expenseInfo.classList.add("expense-info");

        // Cria o nome da despesa. 
        const expenseName = document.createElement("strong");
        expenseName.textContent = newExpense.expense;

        // Cria a categoria da despesa. 
        const expenseCategory = document.createElement("span");
        expenseCategory.textContent = newExpense.category_name;

        // Adiciona name e category em expense info.
        expenseInfo.append(expenseName, expenseCategory);

        // Cria o valor da despesa. 
        const expenseAmount = document.createElement("span");
        expenseAmount.classList.add("expense-amount");
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

        // Cria o ícone de remover 
        const removeIcon = document.createElement("img");
        removeIcon.classList.add("remove-icon");
        removeIcon.setAttribute("src", "img/remove.svg");
        removeIcon.setAttribute("alt", "remover")

        // Adiciona as informaçoes no item. 
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

        // Adiciona o item na lista.
        expenseList.append(expenseItem);

        // Limpa o formulário para adicionar um novo item.
        formClear();

        // Atualiza os totais. 
        updateTotals()


    } catch (error) {
        alert("Não foi possível atualizar a lista de despesas.")
        console.log(error);
    }
}

// Atualiza os valores totais e somas das despesas.

function updateTotals() {
    try {
        // Recupera todos os itens (li) da lista (ul)
        const items = expenseList.children;

        // Atualiza a quantidade de itens da lista e formata despesa(singular) e despesas(plural). 
        expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}` 

        // Variável para incrementar o total das despesas.
        let total = 0;

        // Percorre cada item (li) da lista (ul) para recuperar o valor da despesa e somar ao total.
        for(let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector(".expense-amount");

            // Remover caracteres não numéricos e substituir a virgula pelo ponto.
            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".");

            value = parseFloat(value);

            // Verifica se é um número válido.
            if(isNaN(value)) {
                return alert("Não foi possível calcular o total. O valor não parece ser um número");
            }

            // Incrementar o valor total.
            total += Number(value);
        }

        // Cria a span para adicionar o R$ formatado. 
        const symbolBRL = document.createElement("small");
        symbolBRL.textContent = "R$"

        // Formata o valor e remove o R$ que será exibido pela small com um estilo customizado.
        total = formatCurrencyBRL(total).toUpperCase().replace("R$", "");

        //Limpa o conteúdo do elemento
        expensesTotal.innerHTML = ""

        // Adiciona o simbolo da moeda e o valor total formatado.
        expensesTotal.append(symbolBRL, total)
    } catch (error) {
        console.log(error)
        alert("Não foi possível atualizar os totais.")
    }
}   

// Evento que captura o clique nos itens da lista. 

expenseList.addEventListener("click", function(event) {
    // Verifica se o elemento clicado é o ícone de remover.
    if(event.target.classList.contains("remove-icon")) {
        // Obtém a li pai do elemento clicado.
        const item = event.target.closest(".expense");
        // remove o item da lista.
        item.remove();
    }
    // atualiza os totais.
    updateTotals();
})

function formClear() {
    expense.value = "";
    category.value = "";
    amount.value = "";

    // Coloco o foco no input de amount.
    expense.focus();
}