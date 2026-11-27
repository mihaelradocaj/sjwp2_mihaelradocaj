let input = document.querySelector("#textInput");
let result = document.querySelector("#letterCount");

input.addEventListener("input", function() {
    let text = input.value;
    let letterCount = text.length;
    result.textContent = letterCount;
});