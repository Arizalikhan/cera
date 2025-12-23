console.log("Expert Corner page loaded");
// Future interactivity (like expanding tips) can be added here
// Make sure your <body> has class "light-theme" by default
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});
