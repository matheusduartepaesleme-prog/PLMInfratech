export default class ServicesPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section">
                <div class="container">
                    <div class="services-header">
                        <h2>Soluções <span class="text-gradient">Especializadas</span></h2>
                        <p>Nossa expertise cobre de ponta a ponta a infraestrutura da sua empresa, garantindo que tudo funcione com excelência e estabilidade.</p>
                    </div>

                    <div class="services-list">
                        <!-- Serviço 1 -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-network-wired service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Redes Estruturadas</h3>
                                <p>Projetamos e implementamos cabeamento estruturado para dados e voz seguindo as normas mais rigorosas. Garantimos organização, velocidade de transmissão e zero interferências.</p>
                                <a href="#/contato" class="service-link">Solicitar <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 2 -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-bolt service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Painel Elétrico</h3>
                                <p>Montagem, instalação e manutenção de quadros e painéis elétricos industriais e prediais. Segurança certificada e foco em distribuição eficiente de energia.</p>
                                <a href="#/contato" class="service-link">Solicitar <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 3 -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-server service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Rack de Redes</h3>
                                <p>Montagem limpa e otimizada de Data Centers e Telecom, proporcionando refrigeração correta e facilidade na gestão dos cabos e servidores.</p>
                                <a href="#/contato" class="service-link">Solicitar <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 4 -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-camera service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Câmeras (CFTV)</h3>
                                <p>Sistemas modernos de videomonitoramento, acesso via mobile e armazenamento seguro para proteger o seu patrimônio 24 horas por dia.</p>
                                <a href="#/contato" class="service-link">Solicitar <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>

                        <!-- Serviço 5 -->
                        <div class="service-card">
                            <div class="service-img-container">
                                <i class="fa-solid fa-building service-icon-large"></i>
                            </div>
                            <div class="service-content">
                                <h3>Infraestruturas em Geral</h3>
                                <p>Do projeto à execução, preparamos toda a infraestrutura física (eletrocalhas, conduítes, alvenaria) necessária para a passagem de cabeamentos lógicos e elétricos.</p>
                                <a href="#/contato" class="service-link">Solicitar <i class="fa-solid fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
