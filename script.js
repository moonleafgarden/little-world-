
const envelope = document.getElementById("envelopeButton");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");

let isOpening = false;

envelope.addEventListener("click", () => {
    if (isOpening || envelope.classList.contains("open")) return;

    isOpening = true;

    envelope.classList.add("open");

    setTimeout(() => {
        letterModal.classList.add("show");
        document.body.style.overflow = "hidden";
        isOpening = false;
    }, 1000);
});

function closeEnvelopeLetter() {
    letterModal.classList.remove("show");

    document.body.style.overflow = "";

    setTimeout(() => {
        envelope.classList.remove("open");
    }, 700);
}

closeLetter.addEventListener("click", closeEnvelopeLetter);

letterModal.addEventListener("click", (event) => {
    if (event.target === letterModal) {
        closeEnvelopeLetter();
    }
});

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        letterModal.classList.contains("show")
    ) {
        closeEnvelopeLetter();
    }
});
