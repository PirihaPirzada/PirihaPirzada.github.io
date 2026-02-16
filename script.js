// Toggle Navbar Menu
const navbarToggler = document.getElementById('navbar-toggler');
const navbarLinks = document.getElementById('navbar-links');
const navbarButtons = document.querySelector('.navbar-buttons');

navbarToggler.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
    navbarButtons.classList.toggle('active');

    if (navbarLinks.classList.contains('active')) {
        navbarLinks.style.height = (navbarLinks.scrollHeight + 11 * 16) + 'px'; // Increase height by 10rem
    } else {
        navbarLinks.style.height = '0';
    }

    if (navbarButtons.classList.contains('active')) {
        navbarButtons.style.height = navbarButtons.scrollHeight + 'px';
    } else {
        navbarButtons.style.height = '0';
    }
});

// Toggle Cart Popup
const cartButton = document.getElementById('cartButton');
const cartPopup = document.getElementById('cartPopup');
const closeCart = document.getElementById('closeCart');

cartButton.addEventListener('click', () => {
    cartPopup.classList.toggle('active');
});

closeCart.addEventListener('click', () => {
    cartPopup.classList.remove('active');
});

// Toggle Search Popup
const searchButton = document.getElementById('searchButton');
const searchPopup = document.getElementById('searchPopup');

searchButton.addEventListener('click', () => {
    searchPopup.classList.toggle('active');
});

searchPopup.addEventListener('click', (event) => {
    if (event.target.classList.contains('close-search')) {
        searchPopup.classList.remove('active');
    }
});
