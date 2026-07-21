export default class WhatsAppButton {
    render() {
        const wrapper = document.createElement('div');
        wrapper.className = 'whatsapp-float-container';

        wrapper.innerHTML = `
            <a href="https://wa.me/5562985397044" target="_blank" class="whatsapp-float-btn" aria-label="Falar no WhatsApp com Matheus">
                <i class="fa-brands fa-whatsapp"></i>
                <span class="whatsapp-tooltip">Fale Conosco no WhatsApp</span>
            </a>
        `;

        return wrapper;
    }
}
