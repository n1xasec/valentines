const hearts = document.querySelector(".hearts")

document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30
    const y = (e.clientY / window.innerHeight - 0.5) * 30

    hearts.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
})

const noButton = document.querySelector(".no")
const buttonRect = noButton.getBoundingClientRect()

const width = (window.innerWidth - buttonRect.width) / 2
const height = (window.innerHeight - buttonRect.height) / 2

noButton.addEventListener("mouseover", (e) => {
    let newPosX = Math.random() * width
    let newPosY = Math.random() * height

    noButton.style.transform = `translate(calc(-100% + ${newPosX}px), calc(-100% + ${newPosY}px))`
})

const yesButton = document.querySelector(".yes")

function play() {
    document.querySelector(".audio").play()
    document.getElementById("1").style.display = "none"
    document.getElementById("2").style.display = "flex"
    confetti({
        particleCount: 200,
        spread: 200,
        origin: {y: 0},
        colors: ["#ff4d6d", "#ff8fa3", "#ffffff"]
    })
}

function rip() {
    open("https://www.youtube.com/watch?v=b3rNUhDqciM&autoplay=1")
}