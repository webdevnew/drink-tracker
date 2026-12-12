
// Drink lookup table
const drinks = {
    "drink-one": "Budweiser",
    "drink-two": "Shandy",
    "drink-three": "Guinness",
    "drink-four": "Jack & Coke",
    "drink-fife": "Hawkstone",
    "drink-six": "Gin & Tonic",
    "drink-seven": "Corona & Grenadine",
    "drink-eight": "Thatchers",
    "drink-nine": "Corona Sunrise",
    "drink-ten": "Corona"
};

const days = document.querySelectorAll(".day");

let weekTotal = 0;

// Get current weekday
const currentDay = new Intl.DateTimeFormat("en-GB", {
    weekday: "long"
}).format(new Date());

// Loop through each day
days.forEach(day => {

    // Skip predictions section
    if (day.querySelector(".week-total")) return;

    // Check if this is the current day
    const dayHeading = day.querySelector(".day-info h2");

    if (dayHeading) {
        const dayName = dayHeading.textContent.trim();

        if (dayName.toLowerCase() === currentDay.toLowerCase()) {
            day.classList.add("active");
        }
    }

    let total = 0;

    // Find drinks for this day
    const drinkElements = day.querySelectorAll(".day-info p");

    drinkElements.forEach(element => {

        const drinkClass = [...element.classList].find(className =>
            Object.hasOwn(drinks, className)
        );

        if (drinkClass) {
            element.textContent = `1x ${drinks[drinkClass]}`;
            total++;
        }
    });

    // Update daily total
    const totalElement = day.querySelector(".day-total p");

    if (totalElement) {
        totalElement.textContent = total;
    }

    // Add to weekly total
    weekTotal += total;

});

// Update weekly total
const weekTotalElement = document.querySelector(".week-total p");

if (weekTotalElement) {
    weekTotalElement.textContent = weekTotal;
}
