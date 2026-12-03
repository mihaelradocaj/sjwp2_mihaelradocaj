const pravila = document.getElementById("pravila");
const pravilatext = document.getElementById("pravilatext");
const pravilap = document.getElementById("pravilap");
const pravilatxt =
  "Boja pozadine će se promijeniti u crvenu nakon klika na gumb 'Start'. Vaš zadatak je što brže kliknuti na gumb 'Klikni' čim se boja promijeni." +
  "Rezultat će biti prikazan u milisekundama nakon klika na gumb 'Klikni'.";
const pravilah1 = document.getElementById("pravilah1");

const startAndReaction = document.getElementById("startAndReaction");
const rezultat = document.getElementById("rezultat");

pravila.addEventListener("click", () => {
  if (pravilatext.style.opacity === "0") {
    pravilatext.style.opacity = "1";
    pravilah1.textContent = "Pravila igre";
    pravilap.textContent = pravilatxt;
  } else {
    pravilatext.style.opacity = "0";
    pravilah1.textContent = "";
    pravilap.textContent = "";
  }
});

startAndReaction.addEventListener("click", () => {
  if (startAndReaction.textContent === "Start") {
    startAndReaction.textContent = "Klikni";
  }
  if (startAndReaction.textContent === "Klikni") {
    backgroundColorChange();
  }
});

function backgroundColorChange() {
  let time = Math.floor(Math.random() * 4000) + 1000;
  setTimeout(() => {
    document.body.style.backgroundColor = "red";
  }, time);
  let startTime = new Date.now();
  startAndReaction.addEventListener("click", () => {
    let reactionTime = new Date.now() - startTime;
    rezultat.textContent = reactionTime;
  });
}
