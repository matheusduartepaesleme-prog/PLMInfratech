export default class Footer {
    render() {
        const footer = document.createElement('footer');
        footer.className = 'footer';
        
        footer.innerHTML = `
            <div class="container">
                <div class="footer-content">
                    <!-- Col 1 -->
                    <div class="footer-col">
                        <div class="footer-logo">
                            <img src="./assets/images/logo.png" alt="PLM Infratech" class="footer-logo-img">
                            <span class="footer-logo-text">PLM <span class="text-gradient">INFRATECH</span></span>
                        </div>
                        <p class="footer-desc">Soluções completas em elétrica, redes de dados estruturadas, CFTV, controle de acesso e instalações em drywall para impulsionar o seu negócio com segurança e alta performance.</p>
                        <div class="social-links">
                            <a href="https://instagram.com/plm.infratech" target="_blank" class="social-icon" aria-label="Instagram @plm.infratech"><i class="fa-brands fa-instagram"></i></a>
                            <a href="https://linkedin.com" target="_blank" class="social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                            <a href="https://facebook.com" target="_blank" class="social-icon" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                        </div>
                    </div>

                    <!-- Col 2 -->
                    <div class="footer-col">
                        <h3>Nossos Serviços</h3>
                        <ul class="footer-links">
                            <li><a href="#/servicos">Redes Elétricas</a></li>
                            <li><a href="#/servicos">Cabeamento Estruturado (UTP)</a></li>
                            <li><a href="#/servicos">CFTV & Videomonitoramento</a></li>
                            <li><a href="#/servicos">Controle de Acesso Eletrônico</a></li>
                            <li><a href="#/servicos">Drywall & Divisórias</a></li>
                        </ul>
                    </div>

                    <!-- Col 3 -->
                    <div class="footer-col">
                        <h3>Fale Conosco</h3>
                        <ul class="contact-info">
                            <li>
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>Matheus: (62) 98539-7044</span>
                            </li>
                            <li>
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>Araújo: (62) 98108-4927</span>
                            </li>
                            <li>
                                <i class="fa-brands fa-instagram"></i>
                                <span>@plm.infratech</span>
                            </li>
                            <li>
                                <i class="fa-solid fa-envelope"></i>
                                <span>plminfratech@plminfratech.com.br</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} PLM Infratech Soluções. Todos os direitos reservados.</p>
                </div>
            </div>
        `;

        return footer;
    }
}
