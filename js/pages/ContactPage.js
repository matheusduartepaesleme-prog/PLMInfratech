import services from '../data/ServicesCatalog.js';

export default class ContactPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section contact-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Fale com a <span class="text-gradient">PLM Infratech</span></h2>
                        <p>Preencha o formulário abaixo para solicitar um orçamento ou entre em contato diretamente pelos nossos canais oficiais de atendimento.</p>
                    </div>

                    <div class="contact-layout">
                        <!-- Formulário de Contato / Orçamento -->
                        <div class="contact-form-card">
                            <h3>Solicitar Orçamento</h3>
                            <form id="contact-form">
                                <div class="form-group">
                                    <label for="name">Nome Completo</label>
                                    <input type="text" id="name" required placeholder="Seu nome ou nome da empresa">
                                </div>

                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="email">E-mail</label>
                                        <input type="email" id="email" required placeholder="seu@email.com">
                                    </div>

                                    <div class="form-group">
                                        <label for="phone">Telefone / WhatsApp</label>
                                        <input type="tel" id="phone" required placeholder="(62) 90000-0000">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="service">Serviço Desejado</label>
                                    <select id="service" required>
                                        <option value="">Selecione um serviço</option>
                                        ${services.map(service => `<option value="${service.id}">${service.title}</option>`).join('')}
                                    </select>
                                </div>

                                <div class="form-group">
                                    <label for="message">Mensagem ou Detalhes do Projeto</label>
                                    <textarea id="message" rows="4" required placeholder="Descreva brevemente sua necessidade..."></textarea>
                                </div>

                                <button type="submit" class="btn btn-primary btn-submit">
                                    <i class="fa-solid fa-paper-plane"></i> Enviar Solicitação
                                </button>
                            </form>
                        </div>

                        <!-- Info Box -->
                        <div class="contact-info-box">
                            <h3>Canais de <span class="text-gradient">Atendimento</span></h3>

                            <p class="contact-desc">
                Soluções integradas em infraestrutura, tecnologia, telecomunicações e serviços operacionais.
                                Entre em contato e solicite um orçamento rápido via WhatsApp.
                            </p>

                            <div class="contact-items">
                                <div class="info-item">
                                    <i class="fa-brands fa-whatsapp"></i>
                                    <div>
                                        <strong>Matheus</strong>
                                        <p>(62) 98539-7044</p>
                                    </div>
                                </div>

                                <div class="info-item">
                                    <i class="fa-brands fa-whatsapp"></i>
                                    <div>
                                        <strong>Araújo</strong>
                                        <p>(62) 98108-4927</p>
                                    </div>
                                </div>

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
                                        <strong>Horário</strong>
                                        <p>Segunda a Sexta: 08:00 às 18:00</p>
                                    </div>
                                </div>
                            </div>

                            <div class="contact-buttons-group">
                                <a href="https://wa.me/5562985397044" target="_blank" class="btn btn-primary">
                                    <i class="fa-brands fa-whatsapp"></i> WhatsApp Matheus
                                </a>

                                <a href="https://wa.me/556281084927" target="_blank" class="btn btn-secondary">
                                    <i class="fa-brands fa-whatsapp"></i> WhatsApp Araújo
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        const requestedService = new URLSearchParams(window.location.search).get('servico');
        const serviceSelect = page.querySelector('#service');
        if (requestedService && services.some(service => service.id === requestedService)) {
            serviceSelect.value = requestedService;
        }

        // Manipulação do Formulário
        const form = page.querySelector('#contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = page.querySelector('#name').value;
                const service = page.querySelector('#service').selectedOptions[0].textContent;
                const email = page.querySelector('#email').value;
                const phone = page.querySelector('#phone').value;
                const details = page.querySelector('#message').value;
                const whatsappText = `Olá! Gostaria de solicitar um orçamento.\n\nNome: ${name}\nServiço: ${service}\nE-mail: ${email}\nTelefone: ${phone}\n\nDetalhes: ${details}`;
                window.open(`https://wa.me/5562985397044?text=${encodeURIComponent(whatsappText)}`, '_blank', 'noopener');
                alert('O WhatsApp foi aberto com os dados da solicitação. Revise a mensagem e toque em Enviar para concluir o contato.');
                form.reset();
            });
        }

        return page;
    }
}
