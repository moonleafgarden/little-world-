
const hero = document.getElementById("hero");
const mapScreen = document.getElementById("mapScreen");
const roomScreen = document.getElementById("roomScreen");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");

const roomText = document.getElementById("roomText");
const roomResult = document.getElementById("roomResult");
const inventoryItems = document.getElementById("inventoryItems");
const toast = document.getElementById("toast");

let foundItems = [];

function showScreen(screen) {
    hero.classList.add("hidden");
    mapScreen.classList.add("hidden");
    roomScreen.classList.add("hidden");

    screen.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

startButton.addEventListener("click", () => {
    showScreen(mapScreen);
});

document.querySelectorAll(".location").forEach(button => {
    button.addEventListener("click", () => {
        if (button.classList.contains("locked")) {
            showToast("Эта локация пока закрыта. Найди способ её открыть!");
            return;
        }

        showScreen(roomScreen);
        roomResult.textContent = "";
    });
});

backButton.addEventListener("click", () => {
    showScreen(mapScreen);
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function addItem(item) {
    if (foundItems.includes(item)) {
        showToast("Ты уже нашёл этот предмет!");
        return;
    }

    foundItems.push(item);
    inventoryItems.textContent = foundItems.join(" · ");
    showToast("Новый предмет добавлен в инвентарь!");
}

document.getElementById("doorButton").addEventListener("click", () => {
    roomResult.textContent =
        "Дверь заперта. На ней выгравированы странные символы: ☾ ✧ ♡. Кажется, это не обычный замок.";
});

document.getElementById("windowButton").addEventListener("click", () => {
    roomResult.textContent =
        "За окном никого нет. Только снег, деревья и маленький огонёк вдалеке. Что-то подсказывает, что он оставил тебе подсказку.";
    addItem("Светящийся осколок ✧");
});

document.getElementById("boxButton").addEventListener("click", () => {
    roomResult.textContent =
        "В коробке лежит старинный ключ. На маленькой бумажке написано: «Не потеряй. Он тебе ещё пригодится».";
    addItem("Старинный ключ 🗝️");
});
