const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobileMenu");
const navbar = document.getElementById("navbar");

let menuOpen = false;

menuBtn.addEventListener("click", () => {
    menuOpen = !menuOpen;

    if (menuOpen) {
        mobileMenu.classList.remove("menu-closed");
        mobileMenu.classList.add("menu-open");
        menuBtn.innerHTML = "✕";
    } else {
        mobileMenu.classList.remove("menu-open");
        mobileMenu.classList.add("menu-closed");
        menuBtn.innerHTML = "☰";
    }
});

// Navbar scroll animation
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
});


// 

//    animation loading
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
    }, 2500); // 2.5 seconds loader
});



// FAQs

 
const accordionBtns = document.querySelectorAll('.accordion-btn');

accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector('span:last-child');
        content.classList.toggle('hidden');
        icon.textContent = content.classList.contains('hidden') ? '+' : '-';
    });
});

