export default class Router {
    constructor(routes) {
        this.routes = routes;
        this.rootElement = document.getElementById('app-content');
        
        window.addEventListener('hashchange', this.handleRoute.bind(this));
    }

    init() {
        // Se não tiver hash, vai para home
        if (!window.location.hash) {
            window.location.hash = '#/';
        } else {
            this.handleRoute();
        }
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const route = this.routes.find(r => r.path === hash);
        
        if (!this.rootElement) {
            this.rootElement = document.getElementById('app-content');
        }

        if (route) {
            this.renderPage(route.component);
            this.updateActiveLink(hash);
            window.scrollTo(0, 0); // Volta pro topo da página
        } else {
            // Rota não encontrada -> Redireciona para home
            window.location.hash = '#/';
        }
    }

    renderPage(PageComponent) {
        const page = new PageComponent();
        this.rootElement.innerHTML = '';
        this.rootElement.appendChild(page.render());
    }

    updateActiveLink(currentPath) {
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentPath}`) {
                link.classList.add('active');
            }
        });
    }
}
