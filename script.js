function displayTime() {
    const timeDisplay = document.getElementById("clock");
    const date = new Date();
    const timeString = date.toLocaleTimeString();
    if(timeDisplay) {
        timeDisplay.innerHTML = "Local Time: " + timeString;
    }
}
setInterval(displayTime, 1000);