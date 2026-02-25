let userInput = document.querySelector(".date")
let calBtn = document.querySelector("button")
userInput.max = new Date().toISOString().split("T")[0]
let result = document.querySelector(".result")
function calculateAge(){
    let birthdate = new Date(userInput.value)
    let d = birthdate.getDate()
    let m = birthdate.getMonth()+1
    let y = birthdate.getFullYear()
    let today = new Date()
    let td = today.getDate()
    let tm = today.getMonth()+1
    let ty = today.getFullYear()
    let d1 , m1 , y1
    y1 = ty - y
    if(tm>=m){
        m1 = tm - m
    }
    else{
        y1--
        m1 = 12 + tm - m
    }
    if(td>=d){
        d1 = td - d
    }
    else{
        m1--
        d1 = getDaysInMonth(y,m) + td - d
    }
    if(m1<0){
        m1 = 11
        y1--
    }
    result.innerHTML = `your are <span>${y1}</span> years , <span>${m1}</span> months and <span>${d1}</span> days old`
}
function getDaysInMonth(year,month){
    return new Date(year,month,0).getDate()
}
calBtn.addEventListener("click",function(){
    calculateAge()
})
