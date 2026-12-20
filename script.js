
const envelope = document.getElementById("envelopeButton");
const modal = document.getElementById("letterModal");
const closeButton = document.getElementById("closeLetter");

let opening = false;

envelope.addEventListener("click", () => {
    if (opening || envelope.classList.contains("open")) return;

    opening = true;
    envelope.classList.add("open");

    setTimeout(() => {
        modal.classList.add("show");
        document.body.style.overflow = "hidden";
        opening = false;
    }, 850);
});

function closeLetter() {
    modal.classList.remove("show");
    document.body.style.overflow = "";

    setTimeout(() => {
        envelope.classList.remove("open");
    }, 600);
}

closeButton.addEventListener("click", closeLetter);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeLetter();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("show")) {
        closeLetter();
    }
});
