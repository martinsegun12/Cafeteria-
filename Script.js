// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cafeteria_cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.padding = '30px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
        });
    }
    
    updateCartCount();
});

// Add to cart function (global)
window.addToCart = function(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cafeteria_cart') || '[]');
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, image, quantity: 1 });
    localStorage.setItem('cafeteria_cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
};
