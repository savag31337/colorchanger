const background = document.getElementById("background");
const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");

function changeBackgroundColor(color) {
    background.style.backgroundColor = color;
}

box1.addEventListener("click", () => {
    changeBackgroundColor("red");
})

box2.addEventListener("click", () => {
    changeBackgroundColor("green");
})

box3.addEventListener("click", () => {
    changeBackgroundColor("blue");
})

box4.addEventListener("click", () =>{
    const colors = ["red","green","blue"]
    const randomIndex = Math.floor(Math.random() * colors.length);
    const randomColor = colors[randomIndex];
    changeBackgroundColor(randomColor);
})