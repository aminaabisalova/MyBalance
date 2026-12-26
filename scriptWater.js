const addBtn = document.querySelector("#add-water");
const waterInput = document.querySelector("#water-input");
const mainBlock = document.querySelector("main");

let results = loadResults();

addBtn.addEventListener("click", function () {
    const water = Number(waterInput.value);

    if (waterInput.value === "" || water < 0) {
        return;
    }

    const hotRadio = document.querySelector('input[name="hot"]:checked');

    if (hotRadio === null) {
        return;
    }

    const isHot = hotRadio.value === "yes";
    const norm = isHot ? 1750 : 1500;

    let remained = norm - water;

    if (remained < 0) {
        remained = 0;
    }

    const result = {
        norm: norm,
        remained: remained,
        hot: isHot
    };

    results.unshift(result);

    saveResults();
    renderResults();

    waterInput.value = "";
    hotRadio.checked = false;
});

function saveResults() {
    localStorage.setItem("results", JSON.stringify(results));
}

function loadResults() {
    const saved = localStorage.getItem("results");

    if (saved === null) {
        return [];
    }

    try {
        const data = JSON.parse(saved);
        return Array.isArray(data) ? data : [];
    }

    catch (error) {
        return [];
    }
}

function renderResults() {
    mainBlock.querySelectorAll(".result").forEach(function (card) {
        card.remove();
    });

    results.forEach(function (result) {
        const card = document.createElement("div");
        card.classList.add("container", "result");

        const normBlock = document.createElement("div");
        normBlock.classList.add("result-item");

        const normTitle = document.createElement("p");
        normTitle.textContent = "Норма воды за день:";

        const normValue = document.createElement("h3");
        normValue.textContent = result.norm + " Мл";

        normBlock.append(normTitle, normValue);

        const remainedBlock = document.createElement("div");
        remainedBlock.classList.add("result-item");

        const remainedTitle = document.createElement("p");
        remainedTitle.textContent = "Осталось выпить:";

        const remainedValue = document.createElement("h3");
        remainedValue.textContent = result.remained + " Мл";

        remainedBlock.append(remainedTitle, remainedValue);

        const weatherBlock = document.createElement("div");
        weatherBlock.classList.add("result-item");

        const weatherTitle = document.createElement("p");
        weatherTitle.textContent = result.hot ? "Погода жаркая" : "Погода не жаркая";

        const weatherImg = document.createElement("img");

        if (result.hot) {
            weatherImg.src = "img/sun.png";
            weatherImg.alt = "Солнце";
        } else {
            weatherImg.src = "img/cloud.png";
            weatherImg.alt = "Облако";
        }

        weatherBlock.append(weatherTitle, weatherImg);

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("button", "delete-btn");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function () {
            results = results.filter(function (item) {
                return item !== result;
            });

            saveResults();
            renderResults();
        });

        card.append(normBlock, remainedBlock, weatherBlock, deleteBtn);

        mainBlock.append(card);
    });
}

renderResults();