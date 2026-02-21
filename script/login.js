console.log('connected')

document.getElementById('btn-login')
.addEventListener('click', function(){
// 1-get the mobile number input
    const inputNumber = document.getElementById('input-number')
    const mobileNumber = inputNumber.value;
    console.log(mobileNumber)
// 2-get the pin number
    const inputPin = document.getElementById('input-pin')
    const pin = inputPin.value
    console.log(pin)
// 3-match mobile and pin number
    if(mobileNumber == '01712345678' && pin == '1234'){
        alert('Log-in Sucsess')

        // window.location.replace("/home.html")
        window.location.assign("/home.html")

    }else{
        alert('Login Faild')
        return
    }
// 3.1- true==> alert Login success
// 3.2- false==> return    
})
