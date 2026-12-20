
const openButton = document.getElementById("openButton");
const hiddenMessage = document.getElementById("hiddenMessage");

openButton.addEventListener("click", () => {
    hiddenMessage.classList.toggle("show");

    if (hiddenMessage.classList.contains("show")) {
        openButton.innerHTML = 'Ты нашёл первое послание ♡';
    } else {
        openButton.innerHTML = 'Открыть мой мир →';
    }
});
