export default class PortfolioPage {
    _openModal(title, desc, tag, imgSrc) {
        let modal = document.getElementById('plm-portfolio-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'plm-portfolio-modal';
            modal.className = 'portfolio-lightbox';
            document.body.appendChild(modal);
            modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('is-open'); });
            document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.classList.remove('is-open'); });
        }
        modal.innerHTML = `<article class="lightbox-card"><button class="lightbox-close" aria-label="Fechar">&times;</button><img src="${imgSrc}" alt="${title}"><div><span class="portfolio-tag">${tag}</span><h3>${title}</h3><p>${desc}</p></div></article>`;
        modal.querySelector('.lightbox-close').addEventListener('click', () => modal.classList.remove('is-open'));
        modal.classList.add('is-open');
    }

    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        const projects = [
            ['climatizacao', 'Instalação de ar-condicionado', 'Climatização', 'Instalação de ar-condicionado em ambiente corporativo, com atenção à infraestrutura e ao acabamento.', 'climatizacao.png'],
            ['monitoramento', 'Monitoramento e vigilância', 'Segurança', 'Soluções de monitoramento eletrônico integradas à atuação de profissionais de vigilância.', 'monitoramento.png'],
            ['infra', 'Infraestrutura com equipe própria', 'Infraestrutura', 'Equipe técnica coordenada na execução de infraestrutura e passagem organizada de sistemas.', 'equipe-infra.png'],
            ['drywall', 'Paredes e forros em drywall', 'Drywall', 'Instalação de paredes, nichos e divisórias em drywall para espaços comerciais e corporativos.', 'drywall_projects_1.jpg'],
            ['drywall', 'Estruturação e eletrocalhas', 'Infraestrutura', 'Montagem de estrutura metálica e passagem de eletrocalhas para a infraestrutura do ambiente.', 'drywall_projects_2.jpg'],
            ['dados', 'Rack e cabeamento estruturado', 'Dados & Telecom', 'Organização de racks e infraestrutura de cabeamento para redes corporativas.', 'server_rack_banner.jpg']
        ];
        page.innerHTML = `
            <section class="section portfolio-section"><div class="container">
                <div class="services-header"><h2>Portfólio <span class="text-gradient">PLM Infratech</span></h2><p>Conheça as frentes de trabalho e soluções que a PLM pode levar ao seu projeto. As imagens são ilustrativas; substitua por registros de obras da PLM quando estiverem disponíveis.</p></div>
                <div class="portfolio-filters" aria-label="Filtrar projetos">
                    <button class="filter-btn active" data-filter="all">Todos</button><button class="filter-btn" data-filter="climatizacao">Climatização</button><button class="filter-btn" data-filter="monitoramento">Monitoramento</button><button class="filter-btn" data-filter="infra">Infraestrutura</button><button class="filter-btn" data-filter="drywall">Drywall</button><button class="filter-btn" data-filter="dados">Dados &amp; Telecom</button>
                </div>
                <div class="portfolio-grid">${projects.map(([category, title, tag, desc, image]) => `
                    <article class="portfolio-item" data-category="${category}" data-title="${title}" data-desc="${desc}" data-tag="${tag}" data-img="./assets/images/${image}" tabindex="0" role="button" aria-label="Ver ${title}">
                        <div class="portfolio-image"><img src="./assets/images/${image}" alt="${title}" class="portfolio-img" loading="lazy"></div>
                        <div class="portfolio-content"><span class="portfolio-tag">${tag}</span><h3>${title}</h3><p>${desc}</p></div>
                    </article>`).join('')}</div>
            </div></section>
            <section class="section video-section"><div class="container">
                <div class="services-header"><h2>Vídeos de <span class="text-gradient">referência</span></h2><p>Exemplos públicos relacionados aos serviços. Estes vídeos são de terceiros e não representam gravações de obras da PLM.</p></div>
                <div class="video-grid">
                    <article class="video-card"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/I3kCDJgN6-A" title="Vídeo de referência: instalação de ar-condicionado split" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div><span class="portfolio-tag">Climatização</span><h3>Instalação de ar-condicionado</h3><p>Conteúdo demonstrativo público sobre instalação split.</p></div></article>
                    <article class="video-card"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/iCAPk7UYISk" title="Vídeo de referência: central de monitoramento CFTV" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div><span class="portfolio-tag">Segurança</span><h3>Central de monitoramento CFTV</h3><p>Conteúdo demonstrativo público sobre monitoramento por câmeras.</p></div></article>
                </div>
            </div></section>`;

        const buttons = page.querySelectorAll('.filter-btn');
        const cards = page.querySelectorAll('.portfolio-item');
        buttons.forEach(button => button.addEventListener('click', () => {
            buttons.forEach(item => item.classList.remove('active'));
            button.classList.add('active');
            cards.forEach(card => { card.style.display = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter ? 'flex' : 'none'; });
        }));
        cards.forEach(card => {
            const open = () => this._openModal(card.dataset.title, card.dataset.desc, card.dataset.tag, card.dataset.img);
            card.addEventListener('click', open);
            card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
        });
        return page;
    }
}
