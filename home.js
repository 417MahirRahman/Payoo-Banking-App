const valid_pin = 1234
//Add Money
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

//Cashout
document.getElementById("withdraw-btn").addEventListener("click",function(e){
    e.preventDefault()
    const agentNumber = document.getElementById("agentNumber").value
    const withdrawAmount = parseInt(document.getElementById("withdraw-amount").value)
    const pinNumber = parseInt(document.getElementById("pin-number").value)

    const avBalance = parseInt(document.getElementById("available-balance").innerText)

    const newBalance = avBalance - withdrawAmount

    if(agentNumber.length < 11){
        alert("Enter Valid Agent Number")
    }else if(pinNumber !== valid_pin){
        alert("Invalid PIN Number")
    }else{
        document.getElementById("available-balance").innerText = newBalance
    }    
})

// toggling feature

document.getElementById("addMoney-Btn").addEventListener("click",function(){
    document.getElementById("Cashout-Parent").style.display = "none"

    document.getElementById("Add-Money-Parent").style.display = "block"
})

document.getElementById("Cashout-Btn").addEventListener("click",function(){
    document.getElementById("Add-Money-Parent").style.display = "none"

    document.getElementById("Cashout-Parent").style.display = "block"
})