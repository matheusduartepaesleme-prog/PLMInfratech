export default class AboutPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section about-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Sobre a <span class="text-gradient">PLM Infratech</span></h2>
                        <p>Infraestrutura, climatização e segurança coordenadas para acompanhar cada etapa do seu projeto.</p>
                    </div>

                    <div class="about-grid">
                        <figure class="about-image about-image-photo">
                            <img src="./assets/images/servico-infraestrutura.jpg" alt="Imagem ilustrativa de equipe técnica executando infraestrutura predial" loading="lazy">
                            <figcaption>Imagem ilustrativa gerada por IA</figcaption>
                        </figure>
                        <div class="about-content">
                            <h3>Nossa História e Missão</h3>
                            <p>A PLM Infratech Soluções nasceu com o propósito de entregar tecnologia de ponta e infraestrutura robusta para empresas que não podem parar.</p>
                            <p>Com equipe própria, coordenamos serviços de infraestrutura, elétrica, redes e instalação de ar-condicionado para ambientes corporativos e comerciais.</p>
                            <p>Nossa missão é <strong>conectar, climatizar e proteger o seu negócio</strong>, com soluções de CFTV, monitoramento e vigilância, da preparação do espaço à entrega do serviço.</p>
                        </div>
                    </div>

                    <div class="values-grid">
                        <div class="value-card">
                            <i class="fa-solid fa-handshake"></i>
                            <h4>Compromisso</h4>
                            <p>Entregamos nossos projetos no prazo, com transparência e qualidade impecável.</p>
                        </div>
                        <div class="value-card">
                            <i class="fa-solid fa-shield-halved"></i>
                            <h4>Segurança</h4>
                            <p>Seguimos rigorosamente todas as normas técnicas (NRs, ABNT) em nossas instalações.</p>
                        </div>
                        <div class="value-card">
                            <i class="fa-solid fa-microchip"></i>
                            <h4>Inovação</h4>
                            <p>Sempre atualizados com as melhores tecnologias de redes e automação do mercado.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
