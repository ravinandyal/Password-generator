

var input =
document.querySelector(".input")

var btn =
document.querySelector("#btn")

var btncpy =
document.querySelector("#btncpy")




btn.addEventListener('click', function(){

var x = "Abcdefghijklmnopqlrstquvwxyzabcdefghijklmnopqrstquvwxyz1234567890@#₹_&-+()/*:;!?"

var y =""   


 for(i=0;i<=8;i++){
 var z = Math.floor(Math.random() * x.length)
  y += x[z]
 }
input.value = y
})


btncpy.addEventListener('click', function(){
var inpt =
document.querySelector(".input")
inpt.select()
document.execCommand("copy")
}) 

 