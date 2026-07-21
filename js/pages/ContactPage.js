export default class ContactPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section contact-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Canais de <span class="text-gradient">Atendimento</span></h2>
                        <p>Especialistas em infraestrutura elétrica, redes, CFTV e tecnologia. Entre em contato e solicite um orçamento.</p>
                    </div>

                    <div class="contact-grid">
                        <div class="contact-card">
                            <div class="contact-icon">
                                <i class="fa-brands fa-whatsapp"></i>
                            </div>
                            <h3>Matheus</h3>
                            <p>Atendimento Comercial e Técnico</p>
                            <a href="https://wa.me/5562985397044" target="_blank" class="btn btn-primary">
                                (62) 98539-7044
                            </a>
                        </div>

                        <div class="contact-card">
                            <div class="contact-icon">
                                <i class="fa-brands fa-whatsapp"></i>
                            </div>
                            <h3>Araújo</h3>
                            <p>Atendimento Comercial e Projetos</p>
                            <a href="https://wa.me/556281084927" target="_blank" class="btn btn-primary">
                                (62) 98108-4927
                            </a>
                        </div>
                    </div>

                    <div class="contact-details-box">
                        <div class="info-item">
                            <i class="fa-solid fa-envelope"></i>
                            <div>
                                <strong>E-mail</strong>
                                <p>contato@plminfratech.com.br</p>
                            </div>
                        </div>

                        <div class="info-item">
                            <i class="fa-solid fa-globe"></i>
                            <div>
                                <strong>Website</strong>
                                <p>www.plminfratech.com.br</p>
                            </div>
                        </div>

                        <div class="info-item">
                            <i class="fa-solid fa-clock"></i>
                            <div>
                                <strong>Horário de Funcionamento</strong>
                                <p>Segunda a Sexta: 08:00 às 18:00</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}