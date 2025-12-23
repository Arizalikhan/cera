let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartPanel=document.getElementById('cart-panel');
const cartToggle=document.getElementById('cart-toggle');
const cartItemsContainer=document.getElementById('cart-items');
const checkoutBtn=document.getElementById('checkout-btn');
const cartCounter=document.getElementById('cart-counter');

function updateCart(){
    cartItemsContainer.innerHTML='';
    if(cart.length===0){
        cartItemsContainer.innerHTML='<p class="empty">Cart is empty</p>';
    } else {
        cart.forEach((item,index)=>{
            const div=document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML=`<span>${item.title}</span><span>${item.price} <button onclick="removeItem(${index})" style="color:red;background:none;border:none;cursor:pointer;">x</button></span>`;
            cartItemsContainer.appendChild(div);
        });
    }
    cartCounter.textContent=cart.length;
    localStorage.setItem('cart',JSON.stringify(cart));
}

function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

cartToggle.addEventListener('click',()=>{ cartPanel.classList.toggle('active'); });

document.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.addEventListener('click',()=>{
        const card=btn.closest('.tile-card');
        const title=card.querySelector('h2').textContent;
        const price=card.querySelector('strong').textContent;
        cart.push({title,price});
        updateCart();
        btn.textContent='Added ✔'; btn.disabled=true;
        setTimeout(()=>{ btn.textContent='Add to Cart'; btn.disabled=false; },1500);
    });
});

document.querySelectorAll('.buy-now').forEach(btn=>{
    btn.addEventListener('click',()=>{
        const card=btn.closest('.tile-card');
        const title=card.querySelector('h2').textContent;
        const price=card.querySelector('strong').textContent;
        alert(`Thank you for buying "${title}" for ${price}!`);
    });
});

updateCart();
// Make sure your <body> has class "light-theme" by default
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});
