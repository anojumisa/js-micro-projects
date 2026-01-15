// Perlu ada variable counter yang sudah ada value-nya. Buat button dan text untuk counter dan <p> untuk display value dari counter.
// Jika button diklik, counter akan menambah value dari counter. Button perlu dikonekin ke addEventListener. Ketika button diklik, 
// panggil function untuk menambah counter

const button = document.getElementById('counter-button')
const textDisplay = document.getElementById('text-display')
const resetButton = document.getElementById('reset-button')

let counter = 0;
function clickCounter(){
    counter++
    textDisplay.textContent = `counter: ${counter}`
}
function resetCounter(){
    counter = 0;
    textDisplay.textContent = `counter setelah reset: ${counter}`
}
button.addEventListener('click', clickCounter)
resetButton.addEventListener('click', resetCounter)

