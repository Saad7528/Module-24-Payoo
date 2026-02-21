document.getElementById('add-money-btn')
.addEventListener('click', function(){
    // console.log('add money clickt')
    // select bank
    const bank = getValueFromInput('select-bank')
    if (bank == 'Select A Bank'){
        alert('Please select bank')
        return;
    }

    //check bank account number
    const accountNumber = getValueFromInput('add-money-number')
    if (accountNumber.length !=11){
        alert('Invalid Account Number')
        return;
    }

    //add amount
    const addAmount = getValueFromInput('add-money-amount')
    if (addAmount <= 0){
        alert('Invalid Amount')
        return;
    }

    // pin number 
    const pin = getValueFromInput('add-money-pin')
    if (pin == '1234'){
        const newBalance = getBalance() + Number(addAmount)
        setBalance(newBalance)
        alert(`Add Money Successful Form ${bank}
            at ${new Date()}
            Your New Balance Is ${newBalance}`)
        const history = document.getElementById('history-container')
        const newHistory = document.createElement('div')
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
        Add Money Successful Form ${bank}
        at ${new Date()}
        Your New Balance Is ${newBalance}
        </div>
        `;
        history.append(newHistory)
    }else{
        alert('Invalid pin')
        return;
    }
})