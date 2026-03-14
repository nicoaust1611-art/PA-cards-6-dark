
let index = 0

function showCard(){
document.getElementById("topic").innerText = cards[index].topic
document.getElementById("question").innerText = cards[index].q
document.getElementById("answer").innerText = cards[index].a
document.getElementById("answer").style.display = "none"
}

function flipCard(){
let ans = document.getElementById("answer")
ans.style.display = ans.style.display === "none" ? "block" : "none"
}

function nextCard(){
index++
if(index>=cards.length){index=0}
showCard()
}

function prevCard(){
index--
if(index<0){index=cards.length-1}
showCard()
}

showCard()
