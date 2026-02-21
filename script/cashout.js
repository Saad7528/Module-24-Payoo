document.getElementById('cashOut-btn')
.addEventListener('click', function(){
    // 1- get the agent number and validate
    const agentNumber = getValueFromInput('agent-number')
    console.log(agentNumber)
    
    if (agentNumber.length !=11){
        alert("Invalid agent Number")
        return;
    }
    // 2- get the amount, validate, convert to number.
    const amount = getValueFromInput('input-amount')
    console.log(amount)

    // 3- get the current balance, validate, convert to number.
    // const currentBalance = document.getElementById('balance')
    // const tBalance = currentBalance.innerText;
    // console.log(tBalance)

    const currentBalance = getBalance()
    // 4- Calculate new balance
    const cal = currentBalance - Number(amount) 
    console.log(cal)
    if (cal < 0){
        alert("Balance Not Available")
        return;
    }

    const pin = getValueFromInput('input-pin') 
    if ( pin === '1234'){
        alert('Cash Out Successful')
        setBalance(cal)
        const history = document.getElementById('history-container')
        const newHistory = document.createElement('div')
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
        Cash out Money Successful ${amount}TK
        at ${new Date()}
        Your New Balance Is ${cal}
        </div>
        `;
        history.append(newHistory)

        
    }else{
        alert("Invalid Pin Number")
        return;
    }

    
})



// **************** Mathod 2************
// .addEventListener('click', function(){
//     1- get the agent number and validate
//     const agent = document.getElementById('agent-number');
//     const agentNumber = agent.value;
//     if(agentNumber !=11){
//         alert('Invalid Number')
//         return
//     }
//     console.log(agentNumber)
//     // 2- get the amount, validate, convert to number.
//     const amount = document.getElementById('input-amount')
//     const tAmount = amount.value;
//     console.log(tAmount)
//     // 3- get the current balance, validate, convert to number.
//     const currentBalance = document.getElementById('balance')
//     const tBalance = currentBalance.innerText;
//     console.log(tBalance)
//     // 4- Calculate new balance
//     const cal = Number(tBalance) - Number(tAmount) 
//     console.log(cal)
//     if (cal < 0) {
//         alert('Invalid Amount')
//         return ;

//     }
//     // 5- Get the pin and varify
//     const inputPin = document.getElementById('input-pin')
//     const pin = inputPin.value;
//     console.log(pin)
//     // 5-1 ture:: show an alert >set balance
//     if(agentNumber == '01387654321'){
//         if(pin == '1234'){
//             if(tAmount < Number(tBalance)){
//             alert('Your Cashout Sucsessful')
//             currentBalance.innerText = cal        
//             }else{
//                 alert('Cheak your balance')
//                 return
//             }
//         }else{
//             alert('Cheak your Pin')
//             return
//         }

//     }else{
//         alert('Cheak your input Agent Number')
//         return
//     }

// })







// ******************* Mathod 1******
// .addEventListener('click', function(){
//     // 1- get the agent number and validate
//     const agent = document.getElementById('agent-number');
//     const agentNumber = agent.value;
//     if(agentNumber !=11){
//         alert('Invalid Number')
//         return
//     }
//     console.log(agentNumber)
//     // 2- get the amount, validate, convert to number.
//     const amount = document.getElementById('input-amount')
//     const tAmount = amount.value;
//     console.log(tAmount)
//     // 3- get the current balance, validate, convert to number.
//     const currentBalance = document.getElementById('balance')
//     const tBalance = currentBalance.innerText;
//     console.log(tBalance)
//     // 4- Calculate new balance
//     const cal = Number(tBalance) - Number(tAmount) 
//     console.log(cal)
//     // 5- Get the pin and varify
//     const inputPin = document.getElementById('input-pin')
//     const pin = inputPin.value;
//     console.log(pin)
//     // 5-1 ture:: show an alert >set balance
//     if(agentNumber == '01387654321'){
//         if(pin == '1234'){
//             if(tAmount < Number(tBalance)){
//             alert('Your Cashout Sucsessful')
//             currentBalance.innerText = cal        
//             }else{
//                 alert('Cheak your balance')
//                 return
//             }
//         }else{
//             alert('Cheak your Pin')
//             return
//         }

//     }else{
//         alert('Cheak your input Agent Number')
//         return
//     }


//     // if(agentNumber == '01387654321' && pin == '1234' && tAmount < Number(tBalance)){
//     //     alert('Your Cashout Sucsessful')
//     //     currentBalance.innerText = String(cal)
//     // }else{
//     //     alert('Cheak your input Data')
//     //     return

//     // }
//     // 5.2- false:: show an alert > return

// })