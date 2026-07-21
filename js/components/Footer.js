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
                            <span class="footer-logo-text">PLM <span class="text-gradient">INFRATECH</span></span>
                        </div>
                        <p class="footer-desc">Soluções completas em elétrica, redes de dados estruturadas e tecnologia para impulsionar o seu negócio com segurança e alta performance.</p>
                        <div class="social-links">
                            <a href="#" class="social-icon" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                            <a href="#" class="social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" class="social-icon" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                        </div>
                    </div>

                    <!-- Col 2 -->
                    <div class="footer-col">
                        <h3>Nossos Serviços</h3>
                        <ul class="footer-links">
                            <li><a href="#/servicos">Redes Estruturadas</a></li>
                            <li><a href="#/servicos">Painel Elétrico</a></li>
                            <li><a href="#/servicos">Rack de Redes</a></li>
                            <li><a href="#/servicos">Câmeras de Segurança</a></li>
                            <li><a href="#/servicos">Infraestruturas em Geral</a></li>
                        </ul>
                    </div>

                    <!-- Col 3 -->
                    <div class="footer-col">
                        <h3>Contato</h3>
                        <ul class="contact-info">
                            <li>
                                <i class="fa-solid fa-location-dot"></i>
                                <span>Atendimento em todo o território nacional.</span>
                            </li>
                            <li>
                                <i class="fa-solid fa-phone"></i>
                                <span>(XX) XXXX-XXXX</span>
                            </li>
                            <li>
                                <i class="fa-solid fa-envelope"></i>
                                <span>contato@plminfratech.com.br</span>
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
