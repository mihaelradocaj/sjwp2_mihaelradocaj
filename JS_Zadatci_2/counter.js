let inc = document.getElementById("increment");
let dec = document.getElementById("decrement");
let n = document.getElementById("count");

inc.addEventListener("click", function() {
    n.innerHTML = parseInt(n.innerHTML) + 1;
});

dec.addEventListener("click", function() {
    n.innerHTML = parseInt(n.innerHTML) - 1;
});