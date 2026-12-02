
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    if (!searchInput) return;

    function filterProducts() {
        const query = searchInput.value.toLowerCase().trim();

        productCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const category = card.querySelector('.box')?.textContent.toLowerCase() || '';
            const desc = card.querySelector('h5')?.textContent.toLowerCase() || '';

            if (title.includes(query) || category.includes(query) || desc.includes(query)) {
                card.style.removeProperty('display');
            } else {
                card.style.setProperty('display', 'none', 'important');
            }
        });
    }

    searchInput.addEventListener('input', filterProducts);
    searchInput.addEventListener('keyup', filterProducts);
    window.searchProduct = filterProducts;
});


const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

hamburger.addEventListener("click", function () {
    mobileNav.classList.toggle("active");
});
