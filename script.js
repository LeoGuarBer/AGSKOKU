const lines = document.querySelectorAll(".line")
const loadingText = document.getElementById("loadingText")
const slices = document.querySelectorAll(".slice")

let speed = 60
let progress = 0


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}


/* LOADING */

function updateLoading() {
    if (progress < 100) {
        progress++
        loadingText.innerText = "Loading... " + progress + "%"
        setTimeout(updateLoading, 25)
    }
}


/* TYPE EFFECT */

async function typeLine(element, text) {
    element.style.opacity = 1

    for (let i = 0; i < text.length; i++) {
        element.innerHTML += text.charAt(i)
        await sleep(speed)
    }
}


/* ANIMACIÓN SLICES */

async function animateSlices() {
    for (let i = 0; i < slices.length; i++) {
        slices[i].classList.add("up")
        await sleep(180)
    }
}


/* INTRO */

async function startIntro() {

    updateLoading()

    for (const line of lines) {
        const text = line.dataset.text
        await typeLine(line, text)
    }

    while (progress < 100) {
        await sleep(50)
    }

    await sleep(800)

    for (const line of lines) {
        line.classList.add("exit")
        await sleep(200)
    }

    await sleep(600)

    await animateSlices()

    await sleep(1000)

    const intro = document.getElementById("intro")
    intro.style.display = "none"
}

startIntro()


/* CARRUSEL */

function scrollGallery(direction) {
    const carousel = document.getElementById("carousel")

    const scrollAmount = 300

    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth"
    })
}