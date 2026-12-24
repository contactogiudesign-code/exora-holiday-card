const cardInner = document.getElementById("cardInner");
const openCard = document.getElementById("openCard");
const backCard = document.getElementById("backCard");

openCard.addEventListener("click", function () {
    cardInner.classList.add("flipped");
});

backCard.addEventListener("click", function () {
    cardInner.classList.remove("flipped");
});