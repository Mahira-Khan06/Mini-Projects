
const API = "https://www.themealdb.com/api/json/v1/1";

const $ = selector => document.querySelector(selector);

const grid = $("#recipeGrid");
const modal = $("#modal");
const details = $("#details");

let recipes = [];
let saved = JSON.parse(localStorage.getItem("savedRecipes") || "[]");
let view = "discover";
let toastTimer;

// Fetch data from API
async function fetchMeals(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Recipe service unavailable. Try again.");
    }

    const data = await response.json();

    return data.meals || [];
}

// Prevent HTML from being interpreted as markup
function safe(value = "") {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[c]));
}

// Display messages
function message(text) {
    grid.innerHTML = `<p class="message">${safe(text)}</p>`;
    $("#resultCount").textContent = "";
}

function toast(text) {
    $("#toast").textContent = text;
    $("#toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("#toast").classList.remove("show");
    }, 2000);
}

function isSaved(id) {
    return saved.some(item => item.idMeal === id);
}

// Display recipe cards
function render(list) {

    if (!list.length) {
        message(
            view === "saved"
                ? "No saved recipes yet. Tap a heart to save one."
                : "No recipes found. Try another search or clear filters."
        );
        return;
    }

    $("#resultCount").textContent = `${list.length} recipes`;

    grid.innerHTML = list.map(meal => `
        <article class="card" data-open="${meal.idMeal}">

            <div class="image-wrap">

                <img
                    class="food-image"
                    src="${safe(meal.strMealThumb)}"
                    alt="${safe(meal.strMeal)}"
                    loading="lazy"
                >

                <button
                    class="heart ${isSaved(meal.idMeal) ? "saved" : ""}"
                    data-heart="${meal.idMeal}"
                    aria-label="Toggle favourite"
                >
                    ${isSaved(meal.idMeal) ? "♥" : "♡"}
                </button>

            </div>

            <div class="card-body">

                <h3>${safe(meal.strMeal)}</h3>

                <div class="meta">
                    <span>${safe(meal.strArea || "Cuisine")}</span>
                    <span>${safe(meal.strCategory || "Recipe")}</span>
                </div>

                <div class="tags">
                    <span class="tag">${safe(meal.strArea || "Recipe")}</span>
                    <span class="tag">${safe(meal.strCategory || "Food")}</span>
                </div>

            </div>

        </article>
    `).join("");

    // Open recipe details
    grid.querySelectorAll("[data-open]").forEach(card => {

        card.addEventListener("click", event => {

            if (event.target.closest("[data-heart]")) {
                return;
            }

            openRecipe(card.dataset.open);

        });

    });

    // Favourite buttons
    grid.querySelectorAll("[data-heart]").forEach(button => {

        button.addEventListener("click", () => {
            toggleSaved(button.dataset.heart);
        });

    });
}

// Apply filters and sorting
function filterAndRender() {

    let list = [...(view === "saved" ? saved : recipes)];

    const area = $("#areaFilter").value;
    const category = $("#categoryFilter").value;

    if (area) {
        list = list.filter(item => item.strArea === area);
    }

    if (category) {
        list = list.filter(item => item.strCategory === category);
    }

    list.sort((a, b) => {

        return $("#sortFilter").value === "za"
            ? b.strMeal.localeCompare(a.strMeal)
            : a.strMeal.localeCompare(b.strMeal);

    });

    render(list);
}

// Load initial recipes
async function loadHome() {

    view = "discover";

    $("#pageTitle").textContent = "Find your next recipe";
    $("#sectionTitle").textContent = "Popular recipes";

    message("Loading recipes...");

    try {

        recipes = await fetchMeals(`${API}/search.php?s=chicken`);

        filterAndRender();

    } catch (error) {

        message(error.message);

    }
}

// Search recipes
async function searchRecipes(query) {

    if (!query.trim()) {
        return loadHome();
    }

    view = "discover";

    $("#sectionTitle").textContent =
        `Search results for “${query.trim()}”`;

    message("Searching...");

    try {

        recipes = await fetchMeals(
            `${API}/search.php?s=${encodeURIComponent(query.trim())}`
        );

        filterAndRender();

    } catch (error) {

        message(error.message);

    }
}

// Open individual recipe
async function openRecipe(id) {

    modal.classList.remove("hidden");

    details.innerHTML = `<p class="message">Loading recipe details...</p>`;

    try {

        const [meal] = await fetchMeals(
            `${API}/lookup.php?i=${encodeURIComponent(id)}`
        );

        if (!meal) {
            throw new Error("Recipe not found.");
        }

        // Extract ingredients and measurements
        const ingredients = [];

        for (let i = 1; i <= 20; i++) {

            const ingredient = meal[`strIngredient${i}`]?.trim();
            const measure = meal[`strMeasure${i}`]?.trim();

            if (ingredient) {
                ingredients.push(`${measure || ""} ${ingredient}`);
            }

        }

        // Split instructions into steps
        const steps = (meal.strInstructions || "")
            .split(/\r?\n/)
            .map(step => step.trim())
            .filter(Boolean);

        details.innerHTML = `

            <img
                class="detail-image"
                src="${safe(meal.strMealThumb)}"
                alt="${safe(meal.strMeal)}"
            >

            <h2 class="detail-title">${safe(meal.strMeal)}</h2>

            <p class="detail-meta">
                ${safe(meal.strArea || "Cuisine")}
                ·
                ${safe(meal.strCategory || "Recipe")}
            </p>

            <div class="detail-columns">

                <section>
                    <h3>Ingredients</h3>

                    <ul class="ingredients">

                        ${ingredients.map(item => `
                            <li>
                                <label>
                                    <input type="checkbox">
                                    <span>${safe(item)}</span>
                                </label>
                            </li>
                        `).join("")}

                    </ul>
                </section>

                <section>
                    <h3>Instructions</h3>

                    <ol class="instructions">

                        ${steps.map(step => `
                            <li>${safe(step)}</li>
                        `).join("")}

                    </ol>
                </section>

            </div>

            ${meal.strSource ? `
                <a
                    class="source"
                    href="${safe(meal.strSource)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Original recipe ↗
                </a>
            ` : ""}

        `;

    } catch (error) {

        details.innerHTML = `<p class="message">${safe(error.message)}</p>`;

    }
}

// Add or remove favourites
function toggleSaved(id) {

    const found = saved.some(item => item.idMeal === id);

    if (found) {

        saved = saved.filter(item => item.idMeal !== id);
        toast("Removed from saved recipes");

    } else {

        const item = recipes.find(r => r.idMeal === id);

        if (!item) return;

        saved.push(item);
        toast("Recipe saved");

    }

    localStorage.setItem("savedRecipes", JSON.stringify(saved));

    filterAndRender();
}

// Show saved recipes
function showSaved() {

    view = "saved";

    $("#pageTitle").textContent = "Your saved recipes";
    $("#sectionTitle").textContent = "Your collection";

    $("#areaFilter").value = "";
    $("#categoryFilter").value = "";

    filterAndRender();
}

// Event listeners

$("#searchForm").addEventListener("submit", event => {

    event.preventDefault();

    searchRecipes($("#searchInput").value);

});

["areaFilter", "categoryFilter", "sortFilter"].forEach(id => {

    $(`#${id}`).addEventListener("change", filterAndRender);

});

// Clear filters
$("#clearFilters").addEventListener("click", () => {

    $("#searchInput").value = "";
    $("#areaFilter").value = "";
    $("#categoryFilter").value = "";
    $("#sortFilter").value = "az";

    loadHome();

});

// Sidebar navigation
document.querySelectorAll(".nav").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav").forEach(b => {
            b.classList.remove("active");
        });

        button.classList.add("active");

        if (button.dataset.view === "saved") {
            showSaved();
        } else {
            loadHome();
        }

    });

});

// Browse by cuisine
document.querySelectorAll("[data-cuisine]").forEach(button => {

    button.addEventListener("click", async () => {

        view = "discover";

        $("#areaFilter").value = "";
        $("#categoryFilter").value = "";

        $("#sectionTitle").textContent =
            `${button.dataset.cuisine} recipes`;

        message("Loading cuisine...");

        try {

            const basic = await fetchMeals(
                `${API}/filter.php?a=${encodeURIComponent(button.dataset.cuisine)}`
            );

            // Fetch full details for each recipe
            recipes = await Promise.all(
                basic.slice(0, 18).map(async item => {

                    const [full] = await fetchMeals(
                        `${API}/lookup.php?i=${item.idMeal}`
                    );

                    return full || item;

                })
            );

            filterAndRender();

        } catch (error) {

            message(error.message);

        }

    });

});

// Close popup
document.querySelectorAll("[data-close]").forEach(element => {

    element.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        modal.classList.add("hidden");
    }

});

// Start application
loadHome();
