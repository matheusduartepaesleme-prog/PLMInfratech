import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';
import WhatsAppButton from './components/WhatsAppButton.js';
import Router from './Router.js';
import HomePage from './pages/HomePage.js';
import ServicesPage from './pages/ServicesPage.js';
import ContactPage from './pages/ContactPage.js';
import AboutPage from './pages/AboutPage.js';
import PortfolioPage from './pages/PortfolioPage.js';

export default class App {
    constructor() {
        this.appElement = document.getElementById('app');
        
        // Definição das Rotas
        this.routes = [
            { path: '/', component: HomePage },
            { path: '/sobre', component: AboutPage },
            { path: '/servicos', component: ServicesPage },
            { path: '/portfolio', component: PortfolioPage },
            { path: '/contato', component: ContactPage }
        ];

        this.router = new Router(this.routes);
    }

    renderStructure() {
        // Render Navbar
        const navbar = new Navbar();
        this.appElement.appendChild(navbar.render());

        // Criar Container Principal
        const main = document.createElement('main');
        main.id = 'app-content';
        this.appElement.appendChild(main);

        // Render Footer
        const footer = new Footer();
        this.appElement.appendChild(footer.render());

        // Render Botão Flutuante do WhatsApp
        const whatsappBtn = new WhatsAppButton();
        this.appElement.appendChild(whatsappBtn.render());
    }


    init() {
        this.renderStructure();
        this.router.init(); // Inicia o roteador
    }
}
