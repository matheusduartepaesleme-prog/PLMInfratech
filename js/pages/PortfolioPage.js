export default class PortfolioPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section portfolio-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Nosso <span class="text-gradient">Portfólio</span></h2>
                        <p>Confira alguns dos projetos e soluções entregues pela nossa equipe com máxima qualidade.</p>
                    </div>

                    <div class="portfolio-grid">
                        <!-- Projeto 1 -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-server"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Data Center</span>
                                <h3>Montagem de Rack e Cabeamento</h3>
                                <p>Estruturação completa de rack de servidores para escritório corporativo, contemplando cabeamento Cat6 e organização de patch panels.</p>
                            </div>
                        </div>

                        <!-- Projeto 2 -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-bolt"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Elétrica</span>
                                <h3>Painel de Distribuição Industrial</h3>
                                <p>Projeto e montagem de painel elétrico de alta capacidade para galpão industrial, com barramentos isolados e dispositivos de segurança (DRs e DPS).</p>
                            </div>
                        </div>

                        <!-- Projeto 3 -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-video"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Segurança Eletrônica</span>
                                <h3>Sistema CFTV Integrado</h3>
                                <p>Instalação de 32 câmeras IP de alta definição, DVR centralizado e acesso remoto seguro para condomínio logístico.</p>
                            </div>
                        </div>
                        
                        <!-- Projeto 4 -->
                        <div class="portfolio-item">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-network-wired"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Infraestrutura</span>
                                <h3>Infraestrutura de Eletrocalhas</h3>
                                <p>Passagem de infraestrutura aparente em eletrocalhas e conduletes para expansão de postos de trabalho em um call center.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
