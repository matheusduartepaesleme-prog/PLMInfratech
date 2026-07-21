export default class Navbar {
    render() {
        const header = document.createElement('header');
        header.className = 'navbar';

        header.innerHTML = `
            <div class="container">
                <a href="#/" class="navbar-brand">
                    <img src="./assets/images/logo.png" alt="PLM Infratech Soluções" class="navbar-logo">
                    <span class="navbar-brand-text">
                        PLM <span class="text-gradient">INFRATECH</span>
                    </span>
                </a>

                <button class="mobile-toggle" aria-label="Abrir Menu">
                    <i class="fa-solid fa-bars"></i>
                </button>

                <nav class="navbar-nav">
                    <a href="#/" class="nav-link">Início</a>
                    <a href="#/sobre" class="nav-link">Sobre Nós</a>
                    <a href="#/servicos" class="nav-link">Serviços</a>
                    <a href="#/portfolio" class="nav-link">Portfólio</a>
                    <a href="#/contato" class="nav-link">Contato</a>
                    <a href="https://wa.me/5562985397044" target="_blank" class="nav-link btn btn-primary">
                        <i class="fa-brands fa-whatsapp"></i> Orçamento
                    </a>
                </nav>
            </div>
        `;

        const toggleBtn = header.querySelector('.mobile-toggle');
        const navMenu = header.querySelector('.navbar-nav');

        if (toggleBtn && navMenu) {
            toggleBtn.addEventListener('click', () => {
                navMenu.classList.toggle('show');
            });
        }

        return header;
    }
}