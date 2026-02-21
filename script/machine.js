//machine id > inpute value
function getValueFromInput(id){
    const input = document.getElementById(id)
    const value = input.value;
    console.log(id,value)
    return value
}
function getBalance(){
    const balanceElement = document.getElementById('balance')
    const balance = balanceElement.innerText;
    return Number(balance)
}

function setBalance(value){
    const balanceElement = document.getElementById('balance')
    balanceElement.innerText = value
}

function  showOnly(id){
    const addmoney = document.getElementById("add-money")
    const cashOut = document.getElementById("cashout")
    const transaction = document.getElementById("history")
    // Jodi section gulo alredy "hidden" class add kora thake tahole normally faka thakbe r btn a click korle show hobe.
    addmoney.classList.add("hidden")
    cashOut.classList.add("hidden")
    transaction.classList.add("hidden")
    const selected = document.getElementById(id)
    selected.classList.remove('hidden')
}