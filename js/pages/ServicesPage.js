export default class ServicesPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section">
                <div class="container">
                    <div class="services-header">
                        <h2>Soluções <span class="text-gradient">Especializadas</span></h2>
                        <p>Soluções completas em infraestrutura elétrica e tecnologia para conectar, proteger e otimizar o que é mais importante para o seu negócio.</p>
                    </div>

                    <div class="services-list">
                        <!-- Serviço 1: Elétrica -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-bolt service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Redes Elétricas</h3>
                                <p>Instalações, manutenções e projetos elétricos de baixa tensão com segurança, eficiência energética e total conformidade técnica.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 2: Cabeamento Estruturado -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-network-wired service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Cabeamento Estruturado (UTP)</h3>
                                <p>Infraestrutura de rede certificada para voz, dados e imagem, com organização impecável, identificação de cabos e alta performance.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 3: Redes e Internet -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-server service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Redes de Dados e Internet</h3>
                                <p>Projetos, montagem de racks de servidores e instalação de redes corporativas estáveis e de alto desempenho.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 4: CFTV -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-video service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>CFTV & Videomonitoramento</h3>
                                <p>Sistemas de circuito fechado de TV para monitoramento e segurança 24h de ambientes residenciais, comerciais e industriais.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 5: Controle de Acesso -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-lock service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Controle de Acesso Eletrônico</h3>
                                <p>Instalação de sistemas inteligentes de controle de acesso eletrônico (biometria, cartões e fechaduras) com praticidade e segurança.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 6: Drywall -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-layer-group service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Drywall & Divisórias</h3>
                                <p>Instalação de paredes, forros e divisórias em drywall com acabamento de qualidade, agilidade e versatilidade para seu projeto corporativo.</p>
                                <a href="#/contato" class="service-link">Solicitar Orçamento <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
