var number = generateNumber()
var contador = 0

function verifyResult (event) {
    event.preventDefault()

    const form = new FormData(event.target)
    const value = form.get("number")

    const p = document.getElementById("result")
    
    contador++

    if (value < number) {
        p.innerHTML = "Muito baixo!"        
    } else if (value > number) {
        p.innerHTML = "Muito alto!"
    } else {
        p.innerHTML = "Parabéns! Você acertou em " + contador + " tentativas."
        contador = 0
        number = generateNumber()
        event.target.children[0].value = "" 
        event.target.children[0].disabled = true
        event.target.children[0].style.cursor = "not-allowed" 

        setTimeout(() => {
           p.innerHTML = ""
            event.target.children[0].disabled = false
            event.target.children[0].style.cursor = "default" 

        }, 5000);
    }
}

function generateNumber () {
    return Math.floor(Math.random() * 100) + 1;
}