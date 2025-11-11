// --- Get DOM Elements ---
// Find the elements in the HTML that we need to update.
const timeEl = document.getElementById('time');
const dateEl = document.getElementById('date');

// --- Main Update Function ---
// This function will be called every second to update the clock.
function updateClock() {
    // 1. Get the current date and time.
    const now = new Date();

    // 2. Extract hours, minutes, and seconds.
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // 3. Format the time for 12-hour format with AM/PM.
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // The hour '0' should be '12'.

    // 4. Add leading zeros to minutes and seconds if they are less than 10.
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;

    // 5. Create the final time string.
    const timeString = `${hours}:${formattedMinutes}:${formattedSeconds} ${ampm}`;

    // 6. Format the date into a readable string (e.g., "Tuesday, December 25, 2024").
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, dateOptions);

    // 7. Update the HTML content.
    timeEl.textContent = timeString;
    dateEl.textContent = dateString;
}

// --- Start the Clock ---
// Run updateClock every 1000 milliseconds (1 second).
setInterval(updateClock, 1000);

// Call updateClock once immediately when the page loads so we don't have to wait 1 second to see the time.
updateClock();