const counter = document.getElementById('counter')
const counterDisplay = document.getElementById('counter-display')

counter.addEventListener('click', clickCounter)

let count = 0;

function clickCounter() {
    count++
    counterDisplay.textContent = `Count: ${count}`
}