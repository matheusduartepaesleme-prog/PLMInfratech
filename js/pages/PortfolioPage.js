import services from '../data/ServicesCatalog.js';

export default class PortfolioPage {
    _openModal(service) {
        let modal = document.getElementById('plm-portfolio-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'plm-portfolio-modal';
            modal.className = 'portfolio-lightbox';
            document.body.appendChild(modal);
            modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('is-open'); });
            document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.classList.remove('is-open'); });
        }
        modal.innerHTML = `<article class="lightbox-card"><button class="lightbox-close" aria-label="Fechar">&times;</button><img src="./assets/images/${service.image}" alt="Imagem ilustrativa: ${service.title}"><div><span class="portfolio-tag">Imagem ilustrativa</span><h3>${service.title}</h3><p>${service.description}</p></div></article>`;
        modal.querySelector('.lightbox-close').addEventListener('click', () => modal.classList.remove('is-open'));
        modal.classList.add('is-open');
    }

    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        const requestedCategory = new URLSearchParams(window.location.search).get('categoria');
        const validCategory = services.some(service => service.id === requestedCategory) ? requestedCategory : 'all';

        page.innerHTML = `
            <section class="section portfolio-section"><div class="container">
                <div class="services-header">
                    <span class="eyebrow">GALERIAS POR SERVIÇO</span>
                    <h2>Portfólio <span class="text-gradient">PLM Infratech</span></h2>
                    <p>As imagens geradas por IA são ilustrativas e não representam projetos executados pela PLM. Cada categoria tem uma galeria separada e espaço reservado para fotografias reais.</p>
                </div>
                <div class="portfolio-filters" aria-label="Filtrar galeria por serviço">
                    <button class="filter-btn ${validCategory === 'all' ? 'active' : ''}" data-filter="all">Todos</button>
                    ${services.map(service => `<button class="filter-btn ${validCategory === service.id ? 'active' : ''}" data-filter="${service.id}">${service.title}</button>`).join('')}
                </div>
                <div class="portfolio-grid">
                    ${services.map(service => `
                        <article class="portfolio-item" data-category="${service.id}" data-title="${service.title}" tabindex="0" role="button" aria-label="Ampliar imagem ilustrativa: ${service.title}">
                            <div class="portfolio-image"><img src="./assets/images/${service.image}" alt="Imagem ilustrativa: ${service.title}" class="portfolio-img" loading="lazy"><span class="image-label">Imagem ilustrativa</span></div>
                            <div class="portfolio-content"><span class="portfolio-tag">${service.title}</span><h3>${service.title}</h3><p>${service.description}</p>
                                <div class="project-photo-slot"><i class="fa-regular fa-images" aria-hidden="true"></i><div><strong>Fotos reais de projetos</strong><span>Espaço reservado para registros da PLM nesta categoria.</span></div></div>
                            </div>
                        </article>`).join('')}
                </div>
            </div></section>`;

        const filterButtons = page.querySelectorAll('.filter-btn');
        const cards = page.querySelectorAll('.portfolio-item');
        filterButtons.forEach(button => button.addEventListener('click', () => {
            filterButtons.forEach(item => item.classList.remove('active'));
            button.classList.add('active');
            cards.forEach(card => { card.style.display = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter ? 'flex' : 'none'; });
        }));
        if (validCategory !== 'all') cards.forEach(card => { card.style.display = card.dataset.category === validCategory ? 'flex' : 'none'; });
        cards.forEach(card => {
            const service = services.find(item => item.id === card.dataset.category);
            const open = () => this._openModal(service);
            card.addEventListener('click', open);
            card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
        });
        return page;
    }
}
