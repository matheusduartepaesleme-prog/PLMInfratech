import services from '../data/ServicesCatalog.js';

export default class PortfolioPage {
    _openModal(service, image) {
        let modal = document.getElementById('plm-portfolio-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'plm-portfolio-modal';
            modal.className = 'portfolio-lightbox';
            document.body.appendChild(modal);
            modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('is-open'); });
            document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.classList.remove('is-open'); });
        }
        modal.innerHTML = `<article class="lightbox-card"><button class="lightbox-close" aria-label="Fechar">&times;</button><img src="./assets/images/${image}" alt="Imagem ilustrativa: ${service.title}"><div><span class="portfolio-tag">Imagem ilustrativa gerada por IA</span><h3>${service.title}</h3><p>${service.description}</p></div></article>`;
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
                    <p>Explore as galerias separadas por serviço. As imagens geradas por IA são ilustrativas e não representam projetos executados pela PLM; substitua-as por registros reais da equipe quando estiverem disponíveis.</p>
                </div>
                <div class="portfolio-filters" aria-label="Filtrar galeria por serviço">
                    <button class="filter-btn ${validCategory === 'all' ? 'active' : ''}" data-filter="all">Todos</button>
                    ${services.map(service => `<button class="filter-btn ${validCategory === service.id ? 'active' : ''}" data-filter="${service.id}">${service.title}</button>`).join('')}
                </div>
                <div class="portfolio-grid">
                    ${services.map(service => `
                        ${service.galleryImages.map((image, index) => `
                            <article class="portfolio-item" data-category="${service.id}" data-image="${image}" tabindex="0" role="button" aria-label="Ampliar imagem ${index + 1} de ${service.galleryImages.length}: ${service.title}">
                                <div class="portfolio-image"><img src="./assets/images/${image}" alt="Imagem ilustrativa ${index + 1}: ${service.title}" class="portfolio-img" loading="lazy"><span class="image-label">Imagem ilustrativa</span></div>
                                <div class="portfolio-content"><span class="portfolio-tag">${service.title}</span><h3>${service.title}</h3><p>${service.description}</p></div>
                            </article>`).join('')}
                        <div class="project-photo-slot portfolio-placeholder" data-category="${service.id}"><i class="fa-regular fa-images" aria-hidden="true"></i><div><strong>Fotos reais de projetos</strong><span>Espaço reservado para registros da PLM nesta categoria.</span></div></div>`).join('')}
                </div>
            </div></section>`;

        const filterButtons = page.querySelectorAll('.filter-btn');
        const entries = page.querySelectorAll('[data-category]');
        filterButtons.forEach(button => button.addEventListener('click', () => {
            filterButtons.forEach(item => item.classList.remove('active'));
            button.classList.add('active');
            entries.forEach(entry => { entry.style.display = button.dataset.filter === 'all' || entry.dataset.category === button.dataset.filter ? '' : 'none'; });
        }));
        if (validCategory !== 'all') entries.forEach(entry => { entry.style.display = entry.dataset.category === validCategory ? '' : 'none'; });
        page.querySelectorAll('.portfolio-item').forEach(card => {
            const service = services.find(item => item.id === card.dataset.category);
            const open = () => this._openModal(service, card.dataset.image);
            card.addEventListener('click', open);
            card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
        });
        return page;
    }
}
