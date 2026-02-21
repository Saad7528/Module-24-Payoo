document.getElementById('cashOut-btn')
.addEventListener('click', function(){
    
})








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
//             currentBalance.innerText = String(cal)        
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