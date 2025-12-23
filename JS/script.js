// Add-to-cart button
document.querySelector('.add-to-cart').addEventListener('click', () => {
    alert('Tile added to cart!');
});
// Make sure your <body> has class "light-theme" by default
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});
