const tulisan = [
    "WELCOME",
    "SELAMAT DATANG",
    "DI KAMAR CEO",
    "JAGA ETIKA"
];

let index = 0;

const layar =
document.getElementById("ledText");

setInterval(() => {
    index++;

    if (index >= tulisan.length) {
        index = 0;
    }

    layar.textContent = tulisan[index];
}, 2000);