const navLinks = document.querySelectorAll('header nav a');
const menuBar = document.querySelector('#menu-bar');
const navbar = document.querySelector('header nav');

if (menuBar && navbar) {
    menuBar.addEventListener('click', () => {
        navbar.classList.toggle('active');
        menuBar.classList.toggle('fa-xmark');
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');

        if (navbar) {
            navbar.classList.remove('active');
        }
    });
});

const resumeBtns = document.querySelectorAll('.resume-btn');
const resumeDetails = document.querySelectorAll('.resume-detail');

resumeBtns.forEach((btn, index) => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');

    btn.addEventListener('click', () => {
        resumeBtns.forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
        });
        resumeDetails.forEach((detail) => detail.classList.remove('active'));

        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        resumeDetails[index]?.classList.add('active');
    });
});
