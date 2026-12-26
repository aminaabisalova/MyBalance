const addBtn = document.querySelector("#add-dish");
const nameInput = document.querySelector("#dish-name");
const weightInput = document.querySelector("#dish-weight");
const mainBlock = document.querySelector("main");

const products = [
    { name: "гречка", calories: 152, protein: 27, fat: 5, carbs: 0 },
    { name: "курица", calories: 140, protein: 20, fat: 8, carbs: 27 },
    { name: "рис", calories: 130, protein: 2, fat: 1, carbs: 28 },
    { name: "яйцо", calories: 155, protein: 13, fat: 11, carbs: 1 },
    { name: "овсянка", calories: 88, protein: 3, fat: 1, carbs: 15 },
    { name: "банан", calories: 89, protein: 1, fat: 0, carbs: 23 },
    { name: "яблоко", calories: 52, protein: 0, fat: 0, carbs: 14 },
    { name: "молоко", calories: 64, protein: 3, fat: 3, carbs: 5 },
    { name: "хлеб", calories: 265, protein: 9, fat: 3, carbs: 49 },
    { name: "сыр", calories: 350, protein: 25, fat: 27, carbs: 3 }
];

let dishes = loadDishes();

addBtn.addEventListener("click", function () {
    const dishName = nameInput.value.toLowerCase().trim();
    const weight = Number(weightInput.value);

    if (dishName === "" || weightInput.value === "" || weight <= 0) {
        return;
    }

    const product = products.find(function (item) {
        return item.name === dishName;
    });

    if (product === undefined) {
        return;
    }

    const calories = Math.round(product.calories * weight / 100);
    const protein = Math.round(product.protein * weight / 100);
    const fat = Math.round(product.fat * weight / 100);
    const carbs = Math.round(product.carbs * weight / 100);

    const dish = {
        name: product.name,
        calories: calories,
        protein: protein,
        fat: fat,
        carbs: carbs
    };

    dishes.unshift(dish);

    saveDishes();
    renderDishes();

    nameInput.value = "";
    weightInput.value = "";
});

function saveDishes() {
    localStorage.setItem("dishes", JSON.stringify(dishes));
}

function loadDishes() {
    const saved = localStorage.getItem("dishes");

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

function renderDishes() {
    mainBlock.querySelectorAll(".dish-card").forEach(function (card) {
        card.remove();
    });

    dishes.forEach(function (dish) {
        const card = document.createElement("div");
        card.classList.add("container", "dish-card");

        const nameBlock = document.createElement("div");
        nameBlock.classList.add("dish-item");

        const dishTitle = document.createElement("h3");
        dishTitle.textContent = dish.name;

        nameBlock.append(dishTitle);

        const caloriesBlock = document.createElement("div");
        caloriesBlock.classList.add("dish-item");

        const caloriesTitle = document.createElement("p");
        caloriesTitle.textContent = "Калории";

        const caloriesValue = document.createElement("p");
        caloriesValue.textContent = dish.calories;

        caloriesBlock.append(caloriesTitle, caloriesValue);

        const proteinBlock = document.createElement("div");
        proteinBlock.classList.add("dish-item");

        const proteinTitle = document.createElement("p");
        proteinTitle.textContent = "Белки";

        const proteinValue = document.createElement("p");
        proteinValue.textContent = dish.protein;

        proteinBlock.append(proteinTitle, proteinValue);

        const fatBlock = document.createElement("div");
        fatBlock.classList.add("dish-item");

        const fatTitle = document.createElement("p");
        fatTitle.textContent = "Жиры";

        const fatValue = document.createElement("p");
        fatValue.textContent = dish.fat;

        fatBlock.append(fatTitle, fatValue);

        const carbsBlock = document.createElement("div");
        carbsBlock.classList.add("dish-item");

        const carbsTitle = document.createElement("p");
        carbsTitle.textContent = "Углеводы";

        const carbsValue = document.createElement("p");
        carbsValue.textContent = dish.carbs;

        carbsBlock.append(carbsTitle, carbsValue);

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("button", "delete-btn");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function () {
            dishes = dishes.filter(function (item) {
                return item !== dish;
            });

            saveDishes();
            renderDishes();
        });

        card.append(nameBlock, caloriesBlock, proteinBlock, fatBlock, carbsBlock, deleteBtn);

        mainBlock.append(card);
    });
}

renderDishes();