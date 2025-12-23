const btn = document.getElementById('getLocationBtn');
const output = document.getElementById('locationOutput');

btn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        output.textContent = "Geolocation is not supported by your browser.";
    }
});

function success(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    output.textContent = `Your location: Latitude ${lat.toFixed(4)}, Longitude ${lon.toFixed(4)}`;
}

function error(err) {
    if (err.code === 1) {
        output.textContent = "Permission denied. Please allow location access.";
    } else {
        output.textContent = "Unable to retrieve your location.";
    }
}
// Make sure your <body> has class "light-theme" by default
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});
