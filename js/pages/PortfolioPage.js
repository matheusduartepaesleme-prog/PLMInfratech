export default class PortfolioPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section portfolio-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Nosso <span class="text-gradient">Portfólio de Projetos</span></h2>
                        <p>Soluções inteligentes em infraestrutura elétrica, redes estruturadas, CFTV, controle de acesso e instalações em drywall.</p>
                    </div>

                    <div class="portfolio-grid">
                        <!-- Projeto 1: Drywall Paredes e Divisórias -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_1.jpg" alt="Instalação de Drywall - Paredes e Forros Corporativos" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall & Divisórias</span>
                                <h3>Montagem de Paredes e Forros em Drywall</h3>
                                <p>Instalação de paredes, nichos e divisórias em drywall com acabamento de alta qualidade para pavimentos corporativos e comerciais.</p>
                            </div>
                        </div>

                        <!-- Projeto 2: Drywall Estrutura Metálica -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_2.jpg" alt="Estrutura de Drywall e Infraestrutura" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall & Infraestrutura</span>
                                <h3>Estruturação e Passagem de Eletrocalhas</h3>
                                <p>Montagem de estrutura metálica para drywall combinada com passagem de eletrocalhas superiores e tubulações de infraestrutura.</p>
                            </div>
                        </div>

                        <!-- Projeto 3: Data Center / Cabeamento -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <img src="./assets/images/server_rack_banner.jpg" alt="Montagem de Rack e Cabeamento Estruturado" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Dados & Telecom</span>
                                <h3>Organização de Racks e Cabeamento Cat6</h3>
                                <p>Estruturação completa de racks de servidores e patch panels para voz, dados e imagem com alta performance e certificação.</p>
                            </div>
                        </div>

                        <!-- Projeto 4: Elétrica Industrial -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-bolt"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Elétrica</span>
                                <h3>Painel de Distribuição Elétrica</h3>
                                <p>Projeto e montagem de painel elétrico com barramentos isolados, disjuntores de segurança (DRs e DPS) para ambientes corporativos.</p>
                            </div>
                        </div>

                        <!-- Projeto 5: CFTV -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-video"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">CFTV & Segurança</span>
                                <h3>Sistema de Monitoramento Integrado</h3>
                                <p>Instalação de câmeras de alta definição, DVR centralizado e acesso remoto com segurança para monitoramento contínuo.</p>
                            </div>
                        </div>

                        <!-- Projeto 6: Controle de Acesso -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-lock"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Controle de Acesso</span>
                                <h3>Controle Eletrônico de Portarias</h3>
                                <p>Instalação de leitores biométricos, fechaduras eletromagnéticas e controle de acesso integrado para empresas.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
