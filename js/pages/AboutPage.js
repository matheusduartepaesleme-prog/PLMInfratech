export default class AboutPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section about-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Sobre a <span class="text-gradient">PLM Infratech</span></h2>
                        <p>Excelência e inovação em infraestrutura, redes e soluções elétricas para o seu negócio.</p>
                    </div>

                    <div class="about-grid">
                        <div class="about-image">
                            <i class="fa-solid fa-building-shield"></i>
                        </div>
                        <div class="about-content">
                            <h3>Nossa História e Missão</h3>
                            <p>A PLM Infratech Soluções nasceu com o propósito de entregar tecnologia de ponta e infraestrutura robusta para empresas que não podem parar.</p>
                            <p>Com anos de experiência no mercado de telecomunicações e elétrica predial/industrial, nossa equipe de especialistas é apaixonada por resolver problemas complexos com eficiência e segurança.</p>
                            <p>Nossa missão é <strong>conectar e proteger o seu negócio</strong> através de serviços estruturados, desde a instalação de um rack de servidores até o monitoramento avançado por CFTV.</p>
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
