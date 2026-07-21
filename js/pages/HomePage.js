export default class HomePage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1>Soluções Inteligentes em <span class="text-gradient">Elétrica, Dados & Drywall</span></h1>
                        <p>Especialistas em infraestrutura elétrica, redes estruturadas de alta velocidade, CFTV, controle de acesso e soluções em drywall para empresas e empreendimentos.</p>
                        <div class="hero-buttons">
                            <a href="#/servicos" class="btn btn-primary">Conheça Nossos Serviços</a>
                            <a href="#/contato" class="btn btn-outline">Solicite um Orçamento</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="features-highlight">
                <div class="container">
                    <div class="features-grid">
                        <div class="feature-box">
                            <i class="fa-solid fa-bolt feature-icon"></i>
                            <h3>Redes Elétricas</h3>
                            <p>Instalação e manutenção elétrica de baixa tensão com foco em eficiência energética e segurança.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-network-wired feature-icon"></i>
                            <h3>Redes & Dados</h3>
                            <p>Cabeamento estruturado (UTP), organização de racks de servidores e redes corporativas estáveis.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-video feature-icon"></i>
                            <h3>CFTV & Acesso</h3>
                            <p>Videomonitoramento em HD e sistemas eletrônicos de controle de acesso para proteção 24h.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-layer-group feature-icon"></i>
                            <h3>Drywall</h3>
                            <p>Montagem de paredes, divisórias e forros em drywall com agilidade e acabamento de alto padrão.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
