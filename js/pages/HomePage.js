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
                        <div class="feature-box">
                            <i class="fa-solid fa-bolt feature-icon"></i>
                            <h3>Infraestrutura completa</h3>
                            <p>Elétrica, redes, cabeamento e infraestrutura predial integrados em um só projeto.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-network-wired feature-icon"></i>
                            <h3>Redes & Dados</h3>
                            <p>Cabeamento estruturado (UTP), organização de racks de servidores e redes corporativas estáveis.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-video feature-icon"></i>
                            <h3>Monitoramento & Vigilância</h3>
                            <p>CFTV, controle de acesso e vigilantes para apoiar a proteção de pessoas e patrimônio.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-layer-group feature-icon"></i>
                            <h3>Climatização</h3>
                            <p>Instalação de ar-condicionado com infraestrutura preparada para o ambiente e a operação.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="home-proof section">
                <div class="container home-proof-grid">
                    <div>
                        <span class="eyebrow">DO PLANEJAMENTO À ENTREGA</span>
                        <h2>Um só parceiro para <span class="text-gradient">toda a estrutura</span></h2>
                        <p>Nossa equipe própria acompanha cada etapa: infraestrutura, instalação, organização e entrega. Soluções coordenadas para reduzir retrabalho e facilitar a gestão do seu projeto.</p>
                        <a href="/servicos" class="btn btn-primary">Veja tudo o que fazemos</a>
                    </div>
                    <img src="./assets/images/equipe-infra.png" alt="Equipe técnica da PLM executando infraestrutura em ambiente corporativo" loading="lazy">
                </div>
            </section>
        `;

        return page;
    }
}
