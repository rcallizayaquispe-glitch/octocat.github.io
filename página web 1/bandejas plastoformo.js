document.addEventListener('DOMContentLoaded', () => {
    const menuCheckbox = document.getElementById('menu_hamburguesa');

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            menuCheckbox.checked = false;
        }
    });
});