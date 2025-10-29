// Lógica do Menu Hambúrguer (Mobile-First)
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            const isExpanded = navList.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
            
            // Troca o ícone do menu
            const icon = menuToggle.querySelector('i');
            if (isExpanded) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); // Ícone de fechar
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars'); // Ícone de menu
            }
        });
    }
});
