// --- Fitness Tips Generator ---
const tips = [
    "Do 10 minutes of stretching when you wake up.",
    "Drink water before every meal.",
    "Take the stairs instead of the elevator.",
    "Don’t skip leg day!",
    "Do push-ups or squats during TV commercials.",
    "Meal prep on Sundays for a healthier week.",
    "Walk at least 8,000 steps a day.",
    "Add protein to every meal.",
    "Try a new workout once a week.",
    "Keep your workouts short but intense."
];

document.getElementById("tipBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    document.getElementById("tip-box").innerText = tips[randomIndex];
});

// --- Bulking Meal Plans Random Generator ---
const mealPlans = [
    {
        breakfast: "Oats with banana, peanut butter, and whole milk",
        snack1: "Greek yogurt with honey and almonds",
        lunch: "Grilled chicken breast, brown rice, and steamed broccoli",
        snack2: "Protein shake with banana and oats",
        dinner: "Beef stir-fry with sweet potatoes",
        bedtime: "Cottage cheese with berries"
    },
    {
        breakfast: "Scrambled eggs, whole grain toast, and avocado",
        snack1: "Smoothie with whey, milk, banana, and peanut butter",
        lunch: "Turkey sandwich with cheese, lettuce, and quinoa salad",
        snack2: "Trail mix and boiled eggs",
        dinner: "Salmon, mashed potatoes, and mixed veggies",
        bedtime: "Greek yogurt and almonds"
    },
    {
        breakfast: "Pancakes with syrup, eggs, and whole milk",
        snack1: "Protein bar and apple",
        lunch: "Grilled steak, white rice, and peas",
        snack2: "Peanut butter sandwich on whole wheat bread",
        dinner: "Chicken pasta with olive oil and spinach",
        bedtime: "Casein protein shake"
    }
];

document.getElementById("mealBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * mealPlans.length);
    const plan = mealPlans[randomIndex];
    const mealPlanHTML = `
        <strong>Breakfast:</strong> ${plan.breakfast}<br>
        <strong>Morning Snack:</strong> ${plan.snack1}<br>
        <strong>Lunch:</strong> ${plan.lunch}<br>
        <strong>Afternoon Snack:</strong> ${plan.snack2}<br>
        <strong>Dinner:</strong> ${plan.dinner}<br>
        <strong>Before Bed:</strong> ${plan.bedtime}
    `;
    document.getElementById("meal-plan").innerHTML = mealPlanHTML;
});

// --- Custom Meal Plan Creator & Saver ---
const form = document.getElementById("customMealForm");
const customPlanDisplay = document.getElementById("customPlanDisplay");
const plansList = document.getElementById("plansList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const mealPlan = {
        breakfast: document.getElementById("breakfast").value,
        snack1: document.getElementById("snack1").value || "—",
        lunch: document.getElementById("lunch").value,
        snack2: document.getElementById("snack2").value || "—",
        dinner: document.getElementById("dinner").value,
        bedtime: document.getElementById("bedtime").value || "—"
    };

    // Get current plans or empty array
    const savedPlans = JSON.parse(localStorage.getItem("mealPlans")) || [];

    // Add new plan
    savedPlans.push(mealPlan);

    // Save back to localStorage
    localStorage.setItem("mealPlans", JSON.stringify(savedPlans));

    // Show the new one right away
    displayMealPlan(mealPlan);
    showSavedPlans();

    form.reset();
});

function displayMealPlan(plan) {
    const html = `
        <h3>Your Custom Meal Plan:</h3>
        <strong>Breakfast:</strong> ${plan.breakfast}<br>
        <strong>Morning Snack:</strong> ${plan.snack1}<br>
        <strong>Lunch:</strong> ${plan.lunch}<br>
        <strong>Afternoon Snack:</strong> ${plan.snack2}<br>
        <strong>Dinner:</strong> ${plan.dinner}<br>
        <strong>Before Bed:</strong> ${plan.bedtime}
    `;
    customPlanDisplay.innerHTML = html;
}

function showSavedPlans() {
    const savedPlans = JSON.parse(localStorage.getItem("mealPlans")) || [];
    plansList.innerHTML = "";

    savedPlans.forEach((plan, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>Plan ${index + 1}:</strong><br>
            Breakfast: ${plan.breakfast}<br>
            Morning Snack: ${plan.snack1}<br>
            Lunch: ${plan.lunch}<br>
            Afternoon Snack: ${plan.snack2}<br>
            Dinner: ${plan.dinner}<br>
            Before Bed: ${plan.bedtime}
        `;
        plansList.appendChild(li);
    });
}

// Load saved plans on page load
window.onload = showSavedPlans;
