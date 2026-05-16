let count = 0;

// ищем элементы
const value = document.querySelector("#value");
const btns = document.querySelectorAll("button");

// обычно в setup кнопки идут в таком порядке:
const decrease = btns[0];
const reset = btns[1];
const increase = btns[2];

// обработчики
decrease.addEventListener("click", () => {
    count--;
    update();
});

increase.addEventListener("click", () => {
    count++;
    update();
});

reset.addEventListener("click", () => {
    count = 0;
    update();
});

// обновление UI
function update() {
    value.textContent = count;

    if (count > 0) {
        value.style.color = "green";
    } else if (count < 0) {
        value.style.color = "red";
    } else {
        value.style.color = "#222";
    }
}

// стартовое обновление
update();