document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navMenu = document.querySelector('nav ul');
    const dropdowns = document.querySelectorAll('.dropdown');

    if (mobileMenuButton && navMenu) {
        // Toggle mobile menu
        mobileMenuButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !navMenu.classList.contains('active');

            mobileMenuButton.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Toggle menu icon
            mobileMenuButton.querySelector('i').className = isOpen ? 'fas fa-times' : 'fas fa-bars';
            mobileMenuButton.setAttribute('aria-expanded', isOpen);
        });

        // Handle dropdowns
        dropdowns.forEach(dropdown => {
            const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
            if (dropdownToggle) {
                dropdownToggle.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        e.stopPropagation();
                        dropdown.classList.toggle('active');
                    }
                });
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                mobileMenuButton.classList.remove('active');
                navMenu.classList.remove('active');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenuButton.querySelector('i').className = 'fas fa-bars';
                dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                mobileMenuButton.classList.remove('active');
                navMenu.classList.remove('active');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenuButton.querySelector('i').className = 'fas fa-bars';
                dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                mobileMenuButton.classList.remove('active');
                navMenu.classList.remove('active');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenuButton.querySelector('i').className = 'fas fa-bars';
                dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            }
        });
    }
});