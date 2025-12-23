const form = document.getElementById('tilesCalculator');
const result = document.getElementById('result');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const tileSize = parseFloat(document.getElementById('tileSize').value);
    const price = parseFloat(document.getElementById('price').value);

    // Room area in sq ft → convert to sq inches
    const roomAreaInches = (length * 12) * (width * 12);
    const tileArea = tileSize * tileSize;

    const tilesNeeded = Math.ceil(roomAreaInches / tileArea);
    const totalPrice = tilesNeeded * price;

    result.textContent = `You need ${tilesNeeded} tiles. Total Price: Rs. ${totalPrice}`;
});
// Make sure your <body> has class "light-theme" by default
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});
