export default class ContactPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        // Estilos específicos para a página de contato injetados diretamente na tag style (Pode ser abstraído para css depois, mas pela rapidez, vamos manter no padrão global/modulado)
        // Como pedimos css modular, vou usar classes e estilizar no global ou criar a classe aqui.
        // Vou criar as classes inline mas referenciando o css já existente global.css (container, btn, section)

        page.innerHTML = `
            <style>
                .contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; }
                .contact-info-box { padding: 40px; background: var(--bg-panel); border: 1px solid var(--glass-border); border-radius: 12px; }
                .contact-info-box h3 { font-size: 1.8rem; margin-bottom: 20px; }
                .contact-form { display: flex; flex-direction: column; gap: 20px; }
                .form-group { display: flex; flex-direction: column; gap: 8px; }
                .form-group label { color: var(--text-muted); font-size: 0.9rem; }
                .form-group input, .form-group textarea { padding: 15px; border-radius: 8px; border: 1px solid var(--glass-border); background: var(--bg-dark); color: white; font-family: inherit; font-size: 1rem; }
                .form-group input:focus, .form-group textarea:focus { outline: none; border-color: var(--primary-blue); box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2); }
                .info-item { display: flex; align-items: center; gap: 15px; margin-bottom: 25px; font-size: 1.1rem; }
                .info-item i { color: var(--primary-blue); font-size: 1.5rem; }
                @media (max-width: 768px) { .contact-layout { grid-template-columns: 1fr; } }
            </style>
            
            <section class="section">
                <div class="container">
                    <div class="services-header">
                        <h2>Fale com a <span class="text-gradient">PLM Infratech</span></h2>
                        <p>Preencha o formulário abaixo ou utilize nossos canais de atendimento direto.</p>
                    </div>

                    <div class="contact-layout">
                        <!-- Info Box -->
                        <div class="contact-info-box">
                            <h3>Canais de <span class="text-gradient">Atendimento</span></h3>
                            <p style="margin-bottom: 30px; color: var(--text-muted);">Prontos para desenvolver o projeto ideal para sua infraestrutura. Entre em contato.</p>
                            
                            <div class="info-item">
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>(XX) XXXXX-XXXX</span>
                            </div>
                            <div class="info-item">
                                <i class="fa-solid fa-envelope"></i>
                                <span>contato@plminfratech.com.br</span>
                            </div>
                            <div class="info-item">
                                <i class="fa-solid fa-clock"></i>
                                <span>Seg a Sex: 08:00 às 18:00</span>
                            </div>
                        </div>

                        <!-- Form -->
                        <div class="contact-info-box">
                            <form class="contact-form" onsubmit="event.preventDefault(); alert('Mensagem simulada enviada com sucesso!');">
                                <div class="form-group">
                                    <label>Nome Completo / Empresa</label>
                                    <input type="text" placeholder="Seu nome" required>
                                </div>
                                <div class="form-group">
                                    <label>E-mail</label>
                                    <input type="email" placeholder="seuemail@exemplo.com" required>
                                </div>
                                <div class="form-group">
                                    <label>Assunto / Serviço Desejado</label>
                                    <input type="text" placeholder="Ex: Cotação de Rack de Redes" required>
                                </div>
                                <div class="form-group">
                                    <label>Mensagem</label>
                                    <textarea rows="4" placeholder="Descreva sua necessidade..." required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary" style="width: 100%;">Enviar Mensagem</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;

        return page;
    }
}
