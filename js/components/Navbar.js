export default class Navbar {
    render() {
        const header = document.createElement('header');
        header.className = 'navbar';
        
        header.innerHTML = `
            <div class="container">
                <a href="#/" class="navbar-brand">
                    <span class="navbar-brand-text">PLM <span class="text-gradient">INFRATECH</span></span>
                </a>
                
                <button class="mobile-toggle" aria-label="Abrir Menu">
                    <i class="fa-solid fa-bars"></i>
                </button>
                
                <nav class="navbar-nav">
                    <a href="#/" class="nav-link">Início</a>
                    <a href="#/sobre" class="nav-link">Sobre Nós</a>
                    <a href="#/servicos" class="nav-link">Serviços</a>
                    <a href="#/portfolio" class="nav-link">Portfólio</a>
                    <a href="#/contato" class="nav-link btn btn-primary">Fale Conosco</a>
                </nav>
            </div>
        `;

        // Lógica de Toggle do menu mobile
        const toggleBtn = header.querySelector('.mobile-toggle');
        const nav = header.querySelector('.navbar-nav');
        
        toggleBtn.addEventListener('click', () => {
            nav.classList.toggle('show');
            const icon = toggleBtn.querySelector('i');
            if (nav.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu ao clicar num link
        const links = header.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('show')) {
                    nav.classList.remove('show');
                    toggleBtn.querySelector('i').className = 'fa-solid fa-bars';
                }
            });
        });

        return header;
    }
}
