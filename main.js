
// Drink lookup table
const drinks = {
    "drink-one": "Budweiser",
    "drink-two": "Shandy",
    "drink-three": "Guinness",
    "drink-four": "Jack & Coke",
    "drink-fife": "Hawkstone",
    "drink-six": "Gin & Tonic"
};

const days = document.querySelectorAll(".day");

// Highlight current day
const currentDay = new Date().toLocaleDateString("en-GB", {
    weekday: "long"
});

days.forEach(day => {
    const dayName = day.querySelector(".day-info h2")?.textContent;

    if (dayName === currentDay) {
        day.classList.add("active");
    }
});

let weekTotal = 0;

days.forEach(day => {

    // Skip the predictions section
    if (day.querySelector(".week-total")) return;

    let total = 0;

    const drinkElements = day.querySelectorAll(".day-info p");

    drinkElements.forEach(element => {

        const drinkClass = [...element.classList].find(className =>
            Object.hasOwn(drinks, className)
        );

        if (drinkClass) {
            const drinkName = drinks[drinkClass];

            element.textContent = `1x ${drinkName}`;

            total++;
        }
    });

    // Update daily total
    const totalElement = day.querySelector(".day-total p");

    if (totalElement) {
        totalElement.textContent = total;
    }

    // Add daily total to weekly total
    weekTotal += total;

});

// Update week total
const weekTotalElement = document.querySelector(".week-total p");

if (weekTotalElement) {
    weekTotalElement.textContent = weekTotal;
}
