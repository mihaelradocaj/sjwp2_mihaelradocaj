let bg = document.querySelector(".container");
let btn = document.querySelector("#changeColorBtn");

btn.addEventListener("click", function() {
    let randomColor = "";
    let n = 0;
    for (let i = 0; i < 6; i++) {
        n = Math.floor(Math.random() * 16);
        switch (n) {
            case 10:
                n = "A";
                break;
            case 11:
                n = "B";
                break;
            case 12:
                n = "C";
                break;
            case 13:
                n = "D";
                break;
            case 14:
                n = "E";
                break;
            case 15:
                n = "F";
                break;
            default:
                n = n.toString();
        }
        randomColor += n;
    }
    bg.style.backgroundColor = "#" + randomColor.toString(16);
});

btn.addEventListener("mouseover", function() {
    btn.classList.add("shapeBorder");
});

btn.addEventListener("animationend", function() {
    btn.classList.remove("shapeBorder");
});