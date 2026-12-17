export default class HomePage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1>Infraestrutura completa para <span class="text-gradient">conectar, climatizar e proteger</span></h1>
                        <p>Da instalação de ar-condicionado à segurança com monitoramento e vigilantes: planejamos e executamos toda a infraestrutura com equipe própria.</p>
                        <div class="hero-buttons">
                            <a href="/servicos" class="btn btn-primary">Conheça Nossos Serviços</a>
                            <a href="/contato" class="btn btn-outline">Solicite um Orçamento</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="features-highlight">
                <div class="container">
                    <div class="features-grid">
                        <div class="feature-box"><i class="fa-solid fa-bolt feature-icon"></i><h3>Infraestrutura elétrica</h3><p>Instalações e adequações elétricas para ambientes corporativos e comerciais.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-network-wired feature-icon"></i><h3>Dados & Telecom</h3><p>Cabeamento estruturado, conectividade e organização de redes corporativas.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-video feature-icon"></i><h3>CFTV</h3><p>Instalação de câmeras e sistemas de circuito fechado de televisão.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-desktop feature-icon"></i><h3>Monitoramento eletrônico</h3><p>Operação e acompanhamento de eventos em sistemas de segurança eletrônica.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-user-shield feature-icon"></i><h3>Vigilância & Portaria</h3><p>Equipes operacionais, serviços de portaria e patrulhamento preventivo.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-id-card feature-icon"></i><h3>Instalação de controle de acesso</h3><p>Instalação e configuração de leitores, controladoras e fechaduras.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-snowflake feature-icon"></i><h3>Climatização</h3><p>Instalação e manutenção de ar-condicionado e infraestrutura associada.</p></div>
                        <div class="feature-box"><i class="fa-solid fa-layer-group feature-icon"></i><h3>Construção a seco</h3><p>Drywall, divisórias e adequação de ambientes comerciais.</p></div>
                    </div>
                </div>
            </section>

            <section class="home-proof section">
                <div class="container home-proof-grid">
                    <div>
                        <span class="eyebrow">DO PLANEJAMENTO À ENTREGA</span>
                        <h2>Um só parceiro para <span class="text-gradient">toda a estrutura</span></h2>
                        <p>Nossa equipe própria acompanha as etapas contratadas: infraestrutura, instalação, organização e entrega. Soluções coordenadas para facilitar a gestão do seu projeto.</p>
                        <a href="/servicos" class="btn btn-primary">Veja tudo o que fazemos</a>
                    </div>
                    <figure class="home-image-figure"><img src="./assets/images/servico-infraestrutura.jpg" alt="Imagem ilustrativa de técnicos instalando infraestrutura em ambiente corporativo" loading="lazy"><figcaption>Imagem ilustrativa gerada por IA</figcaption></figure>
                </div>
            </section>
        `;

        return page;
    }
}
