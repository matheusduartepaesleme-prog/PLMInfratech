export default class Router {
    constructor(routes) {
        this.routes = routes;
        this.rootElement = document.getElementById('app-content');
        
        // Escuta o evento de voltar/avançar do navegador
        window.addEventListener('popstate', () => this.handleRoute());

        // Intercepta cliques globais em links internos
        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a');
            if (anchor) {
                const href = anchor.getAttribute('href');

                // Se o link for um hash antigo (ex: #/sobre), redireciona limpo
                if (href && href.startsWith('#/')) {
                    e.preventDefault();
                    const cleanPath = href.replace('#', '') || '/';
                    this.navigate(cleanPath);
                    return;
                }

                // Se for um link interno relativo (ex: /sobre, /servicos)
                if (href && href.startsWith('/') && !href.startsWith('//')) {
                    e.preventDefault();
                    this.navigate(href);
                }
            }
        });
    }

    init() {
        // Trata a rota inicial no carregamento da página
        // Se houver um hash antigo como #/sobre na URL, converte para rota limpa
        if (window.location.hash && window.location.hash.startsWith('#/')) {
            const cleanPath = window.location.hash.replace('#', '') || '/';
            window.history.replaceState({}, '', cleanPath);
        }

        this.handleRoute();
    }

    navigate(path) {
        if (window.location.pathname !== path) {
            window.history.pushState({}, '', path);
        }
        this.handleRoute();
    }

    handleRoute() {
        let currentPath = window.location.pathname || '/';

        // Encontra a rota correspondente
        let route = this.routes.find(r => r.path === currentPath);
        
        if (!route) {
            // Se rota não for encontrada, usa a rota '/' (Home)
            route = this.routes.find(r => r.path === '/');
            window.history.replaceState({}, '', '/');
            currentPath = '/';
        }

        if (!this.rootElement) {
            this.rootElement = document.getElementById('app-content');
        }

        if (route) {
            this.renderPage(route.component);
            this.updateActiveLink(currentPath);
            window.scrollTo(0, 0); // Volta pro topo da página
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
            const href = link.getAttribute('href');
            if (href === currentPath || (href === '/' && currentPath === '/')) {
                link.classList.add('active');
            }
        });
    }
}
