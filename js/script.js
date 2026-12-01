// Contador sencillo de productos agregados al carrito.
const cartCount = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-button');

let totalProducts = 0;

addButtons.forEach((button) => {
    button.addEventListener('click', () => {
        totalProducts += 1;
        cartCount.textContent = totalProducts;

        const productName = button.dataset.product;
        alert(`${productName} agregado al carrito. Total de productos: ${totalProducts}`);
    });
});
