const valid_pin = 1234

document.getElementById("addMoneyBtn").addEventListener("click",function(e){
    e.preventDefault()

    const selectBank = document.getElementById("selectBank").value
    const accountNumber = document.getElementById("accountNumber").value
    const addAmount = parseInt(document.getElementById("addAmount").value)
    const pinNumber = parseInt(document.getElementById("pin-number").value)

    const avBalance = parseInt(document.getElementById("available-balance").innerText)

    const newBalance = avBalance + addAmount

    if(accountNumber.length < 11){
        alert("Enter Valid Account Number")
    }else if(pinNumber !== valid_pin){
        alert("Invalid PIN Number")
    }else{
        document.getElementById("available-balance").innerText = newBalance
    }    
})