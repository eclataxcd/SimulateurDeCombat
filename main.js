let txtElement = document.getElementById("txt1")
txtElement.innerHTML = "Couché de soleil"

let imgElement = document.getElementById("img1")
imgElement.src = "naquera-photo-010.png"



function changeTextFunction() {
    let inputElem = document.getElementById("champs")
    let txt2Element = document.getElementById("txt2")
    txt2Element.innerHTML = inputElem.value
}

imgElement.addEventListener("click", function() {
    imgElement.src="naquera-photo-002.png"
})


let txt3Element = document.getElementById("txt3")
let oldTxt3 = txt3Element.innerHTML
txt3Element.addEventListener("mouseenter", function(){
    txt3Element.innerHTML = "Surprise ! Du nouveau texte"
})

txt3Element.addEventListener("mouseleave", function(){
    txt3Element.innerHTML = oldTxt3
})


function changeColor() {
    let divElem = document.getElementById("colorDiv")
    divElem.classList.add("changeColor")
}
