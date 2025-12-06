document.addEventListener("mousemove", function (e) {
    document.documentElement.style.setProperty("--a", e.clientY + 'px');
    document.documentElement.style.setProperty("--z", e.clientX + 'px');
});

const h1 = document.querySelector("h1")
const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const text = h1.innerText
let intervalId = null;
h1.addEventListener("mouseenter", () => {
    let iteration = 0

    setInterval(() => {
        const str = text.split("").map((char, idx) =>{
            if (idx<iteration) {
                return char
            }
            return characters.split("")[Math.floor(Math.random() * 53)]
        }).join("")
        h1.innerText = str;
        iteration += 0.5
    }, 100)
    

})