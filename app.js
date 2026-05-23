function generateColor() {

    let colorBox = document.getElementById("colorBox");
    let colorCode = document.getElementById("colorCode");

    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {

        color += letters[Math.floor(Math.random() * 16)];

    }

    colorBox.style.background = color;

    colorCode.innerText = color;

}