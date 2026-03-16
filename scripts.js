//cotaçao de moedas do dia
const USD = 4.87
const EUR = 5.32
const GBP = 6.08

// obtendo os elementos do formulario
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById ("description")
const result = document.getElementById("result")

// manipulando o input amount para receber somente numeros
amount.addEventListener("input", () => {
  const hasCharacterRegex = /\D+/g
  amount.value = amount.value.replace(hasCharacterRegex, '')
})
// captando o evento submit do formulario
form.onsubmit = () => {
event.preventDefault()

switch (currency.value){
  case "USD":
    convertCurrency(amount.value, USD, "US$")
    break
  case "EUR":
   convertCurrency(amount.value, EUR, "€" )
   break
  case "GBP":
    convertCurrency(amount.value, GBP, "£")
    break
}
}

//Funçao para converter a moeda
function convertCurrency(amount, price, symbol){
    try {
      //exibindo a cotaçao da moeda selecionada
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    //calcula o total
    let total = amount * price

    // verifica se nao for um numero
    if (isNaN(total)) {
      return alert("Digite o valor correto")
    }

    //formatar o valor total
    total = formatCurrencyBRL(total).replace("R$", "")

    // exibe o resultado total
    result.textContent = `${total} Reais`

      // Aplica a classe e exibe o footer para mostrar o resultado
      footer.classList.add("show-result")

    } catch (error) {
      // Remove a classe do footer removendo ele da tela
      footer.classList.remove("show-result")
      console.log(error)
      alert("Não foi possivel converter.")
    }
}

//Formata a moeda em real Brasileiro
function formatCurrencyBRL(value){
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}