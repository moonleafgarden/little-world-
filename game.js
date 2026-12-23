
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
let solved = false;
let hintLevel = 0;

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
            showToast("Сначала открой предыдущую локацию. Не торопись 😈");
            return;
        }

        showScreen(roomScreen);
        roomResult.innerHTML = "";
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

// ОКНО
document.getElementById("windowButton").addEventListener("click", () => {
    if (foundItems.includes("Ледяная записка ❄️")) {
        showToast("Ты уже осмотрел окно.");
        return;
    }

    addItem("Ледяная записка ❄️");

    roomResult.innerHTML = `
        <h3>Подоконник</h3>
        <p>На замёрзшем стекле кто-то оставил странные знаки:</p>
        <p style="font-size:25px; letter-spacing:12px;">☾ = IV<br>✧ = IX<br>♡ = VI</p>
        <p>Под ними едва заметная надпись:</p>
        <p><i>«Цифры знают своё место. Но не показывают его».</i></p>
        <p>Ты забираешь ледяную записку.</p>
    `;
});

// КОРОБКА
document.getElementById("boxButton").addEventListener("click", () => {
    if (foundItems.includes("Старая записка 📜")) {
        showToast("В коробке больше ничего нет.");
        return;
    }

    addItem("Старая записка 📜");

    roomResult.innerHTML = `
        <h3>Старая коробка</h3>
        <p>Внутри лежит пожелтевшая бумага.</p>
        <p>На ней написано:</p>
        <blockquote>
        «Тот, кто хочет выйти, должен вспомнить порядок.<br><br>
        Сначала то, что хранит тепло.<br>
        Затем то, что появляется в ночи.<br>
        И последним — то, что указывает путь».
        </blockquote>
        <p>Внизу нарисованы три символа: ♡ ☾ ✧</p>
        <p>Похоже, это порядок для замка.</p>
    `;
});

// ДВЕРЬ
document.getElementById("doorButton").addEventListener("click", () => {
    if (solved) {
        roomResult.innerHTML = `
            <h3>Открытая дверь</h3>
            <p>За дверью виднеется длинный коридор...</p>
        `;
        return;
    }

    if (!foundItems.includes("Ледяная записка ❄️") ||
        !foundItems.includes("Старая записка 📜")) {

        roomResult.innerHTML = `
            <h3>Запертая дверь</h3>
            <p>На двери выгравированы три символа: ☾ ✧ ♡</p>
            <p>Замок не реагирует.</p>
            <p><i>Кажется, ты ещё не нашёл все подсказки в комнате.</i></p>
        `;
        return;
    }

    roomResult.innerHTML = `
        <h3>Секретный замок</h3>
        <p>Перед тобой три символа: ☾ ✧ ♡</p>
        <p>Ты нашёл значения символов и порядок их расположения.</p>
        <p>Но теперь нужно самостоятельно собрать правильный код.</p>
        <p><b>Введи трёхзначный код:</b></p>

        <input
            id="secretCode"
            type="text"
            inputmode="numeric"
            maxlength="3"
            placeholder="???"
            style="width:140px; padding:12px; font-size:22px; text-align:center; border-radius:10px; border:1px solid #b9a77c; background:#f5efe2; color:#333;"
        >

        <br><br>

        <button id="checkCode">Проверить</button>
        <button id="hintButton">Подсказка</button>

        <p id="puzzleFeedback"></p>
    `;

    document.getElementById("checkCode").addEventListener("click", checkCode);
    document.getElementById("hintButton").addEventListener("click", showHint);
});

// ПРОВЕРКА КОДА
function checkCode() {
    const input = document.getElementById("secretCode");
    const feedback = document.getElementById("puzzleFeedback");

    if (input.value.trim() === "649") {
        solved = true;

        feedback.innerHTML = `
            <strong>ЩЁЛК.</strong><br>
            Замок открылся. Ты справился!
        `;

        const library = document.querySelector('[data-place="library"]');

        if (library) {
            library.classList.remove("locked");
            library.textContent = "Странная библиотека 🔓";
        }

        showToast("Новая локация открыта!");

        setTimeout(showChapterTransition, 2200);

    } else {
        feedback.textContent = "Неверный код. Подумай ещё раз.";
        input.value = "";
    }
}

// ПОДСКАЗКИ
function showHint() {
    const feedback = document.getElementById("puzzleFeedback");

    const hints = [
        "Подсказка 1: римские цифры — это числа. IV, IX и VI.",
        "Подсказка 2: порядок символов указан на записке из коробки.",
        "Подсказка 3: сначала ♡, затем ☾, а последней ✧."
    ];

    if (hintLevel < hints.length) {
        feedback.textContent = hints[hintLevel];
        hintLevel++;
    } else {
        feedback.textContent = "Больше подсказок нет. Теперь ты сам за себя 😈";
    }
}

// ПЕРЕХОД ВО ВТОРУЮ ГЛАВУ
function showChapterTransition() {
    const transition = document.createElement("div");

    transition.className = "chapter-transition";

    transition.innerHTML = `
        <div class="transition-moon">☾</div>

        <p class="eyebrow">CHAPTER I — COMPLETED</p>

        <h2>One mystery ends...</h2>

        <p>
            За открытой дверью оказался старый коридор.
            На полу лежала книга с изображением луны.
            На её обложке было написано:
        </p>

        <p style="margin-top:20px; font-style:italic; color:#d9bd89;">
            «Если хочешь узнать, почему луна никогда не исчезает,
            найди библиотеку».
        </p>

        <button id="enterLibrary">
            ENTER THE LIBRARY →
        </button>
    `;

    document.body.appendChild(transition);

    document.getElementById("enterLibrary").addEventListener("click", () => {
        window.location.href = "library.html";
    });
}
