
const timeDisplay = document.getElementById("time");
const dateDisplay = document.getElementById("date");
const periodDisplay = document.getElementById("period");
const greetingDisplay = document.getElementById("greeting");

// Update the clock.
function updateClock() {

    // Get the current date and time.
    const now = new Date();

    // Get hours, minutes and seconds.
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Decide whether it is AM or PM.
    const period = hours >= 12 ? "PM" : "AM";

    // Convert from 24-hour to 12-hour format.
    hours = hours % 12 || 12;

    // Add a zero before single-digit numbers.
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    // Display the time.
    timeDisplay.textContent =
        `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;

    periodDisplay.textContent = period;

    // Display the date.
    const dateOptions = {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    dateDisplay.textContent = now
        .toLocaleDateString("en-GB", dateOptions)
        .toUpperCase();

    // Change the greeting according to the time.
    if (now.getHours() < 12) {
        greetingDisplay.textContent = "GOOD MORNING!";
    } else if (now.getHours() < 17) {
        greetingDisplay.textContent = "GOOD AFTERNOON!";
    } else {
        greetingDisplay.textContent = "GOOD EVENING!";
    }
}

// Run once immediately.
updateClock();

// Update every 1000 milliseconds = 1 second.
setInterval(updateClock, 1000);
