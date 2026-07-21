export default class HomePage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1>Conectando sua Empresa ao <span class="text-gradient">Futuro da Tecnologia</span></h1>
                        <p>Especialistas em infraestrutura robusta, redes de alta velocidade, segurança por câmeras e montagem de painéis elétricos inteligentes.</p>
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
                            <i class="fa-solid fa-network-wired feature-icon"></i>
                            <h3>Redes Estruturadas</h3>
                            <p>Organização, desempenho e alta disponibilidade para o tráfego de dados na sua corporação.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-bolt feature-icon"></i>
                            <h3>Elétrica Inteligente</h3>
                            <p>Painéis elétricos projetados para segurança e eficiência energética em qualquer ambiente.</p>
                        </div>
                        <div class="feature-box">
                            <i class="fa-solid fa-video feature-icon"></i>
                            <h3>Monitoramento</h3>
                            <p>Instalação de câmeras de segurança de alta definição para monitoramento contínuo.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
