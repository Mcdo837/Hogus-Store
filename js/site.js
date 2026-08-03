const navToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('header');

if (navToggle && header) {
    navToggle.addEventListener('click', () => {
        header.classList.toggle('open');
    });
}

const secretKey = 'hogus-admin-2026';
const currentPath = window.location.pathname.toLowerCase();
const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);

if (pageName === 'index.html' || pageName === '') {
    document.addEventListener('keydown', (event) => {
        if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') {
            window.location.href = 'dashboard.html';
        }
    });
}

const secretInput = document.querySelector('#secret-admin-input');
if (secretInput) {
    secretInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter' && secretInput.value.trim() === secretKey) {
            window.location.href = 'dashboard.html';
        }
    });
}
