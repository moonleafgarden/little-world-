
const envelope = document.getElementById("envelopeButton");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");

let isOpening = false;

envelope.addEventListener("click", () => {
    if (isOpening || envelope.classList.contains("open")) return;

    isOpening = true;
    envelope.classList.add("open");

    // Даём конверту раскрыться
    setTimeout(() => {
        letterModal.classList.add("show");
        document.body.style.overflow = "hidden";
        isOpening = false;
    }, 850);
});

function closeEnvelopeLetter() {
    letterModal.classList.remove("show");
    document.body.style.overflow = "";

    setTimeout(() => {
        envelope.classList.remove("open");
    }, 500);
}

closeLetter.addEventListener("click", closeEnvelopeLetter);

// Закрытие при нажатии за пределами письма
letterModal.addEventListener("click", (event) => {
    if (event.target === letterModal) {
        closeEnvelopeLetter();
    }
});

// Закрытие клавишей Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && letterModal.classList.contains("show")) {
        closeEnvelopeLetter();
    }
});
