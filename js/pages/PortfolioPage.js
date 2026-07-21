export default class PortfolioPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        
        page.innerHTML = `
            <section class="section portfolio-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Nosso <span class="text-gradient">Portfólio de Projetos</span></h2>
                        <p>Clique em qualquer projeto abaixo para visualizar as fotos e detalhes em alta resolução na nossa galeria.</p>
                    </div>

                    <!-- Filtros por Categoria -->
                    <div class="portfolio-filters">
                        <button class="filter-btn active" data-filter="all">Todos</button>
                        <button class="filter-btn" data-filter="drywall">Drywall & Divisórias</button>
                        <button class="filter-btn" data-filter="dados">Dados & Telecom</button>
                        <button class="filter-btn" data-filter="eletrica">Elétrica</button>
                        <button class="filter-btn" data-filter="cftv">CFTV & Segurança</button>
                        <button class="filter-btn" data-filter="acesso">Controle de Acesso</button>
                    </div>

                    <!-- Grid de Projetos -->
                    <div class="portfolio-grid">
                        <!-- Projeto 1: Drywall Paredes e Forros -->
                        <div class="portfolio-item" data-category="drywall" data-title="Montagem de Paredes e Forros em Drywall" data-desc="Instalação de paredes, nichos e divisórias em drywall com acabamento de alta qualidade para pavimentos corporativos e comerciais." data-img="./assets/images/drywall_projects_1.jpg">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_1.jpg" alt="Instalação de Drywall - Paredes e Forros Corporativos" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall & Divisórias</span>
                                <h3>Montagem de Paredes e Forros em Drywall</h3>
                                <p>Instalação de paredes, nichos e divisórias em drywall com acabamento de alta qualidade para pavimentos corporativos e comerciais.</p>
                            </div>
                        </div>

                        <!-- Projeto 2: Drywall Estruturação -->
                        <div class="portfolio-item" data-category="drywall" data-title="Estruturação de Drywall e Passagem de Eletrocalhas" data-desc="Montagem de estrutura metálica para drywall combinada com passagem de eletrocalhas superiores e tubulações de infraestrutura." data-img="./assets/images/drywall_projects_2.jpg">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_2.jpg" alt="Estrutura de Drywall e Infraestrutura" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall & Divisórias</span>
                                <h3>Estruturação e Passagem de Eletrocalhas</h3>
                                <p>Montagem de estrutura metálica para drywall combinada com passagem de eletrocalhas superiores e tubulações de infraestrutura.</p>
                            </div>
                        </div>

                        <!-- Projeto 3: Data Center / Cabeamento -->
                        <div class="portfolio-item" data-category="dados" data-title="Organização de Racks e Cabeamento Cat6" data-desc="Estruturação completa de racks de servidores e patch panels para voz, dados e imagem com alta performance e certificação." data-icon="fa-solid fa-server">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-server"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Dados & Telecom</span>
                                <h3>Organização de Racks e Cabeamento Cat6</h3>
                                <p>Estruturação completa de racks de servidores e patch panels para voz, dados e imagem com alta performance e certificação.</p>
                            </div>
                        </div>

                        <!-- Projeto 4: Elétrica Industrial -->
                        <div class="portfolio-item" data-category="eletrica" data-title="Painel de Distribuição Elétrica" data-desc="Projeto e montagem de painel elétrico com barramentos isolados, disjuntores de segurança (DRs e DPS) para ambientes corporativos." data-icon="fa-solid fa-bolt">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-bolt"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Elétrica</span>
                                <h3>Painel de Distribuição Elétrica</h3>
                                <p>Projeto e montagem de painel elétrico com barramentos isolados, disjuntores de segurança (DRs e DPS) para ambientes corporativos.</p>
                            </div>
                        </div>

                        <!-- Projeto 5: CFTV -->
                        <div class="portfolio-item" data-category="cftv" data-title="Sistema de Monitoramento Integrado (CFTV)" data-desc="Instalação de câmeras de alta definição, DVR centralizado e acesso remoto com segurança para monitoramento contínuo." data-icon="fa-solid fa-video">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-video"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">CFTV & Segurança</span>
                                <h3>Sistema de Monitoramento Integrado</h3>
                                <p>Instalação de câmeras de alta definição, DVR centralizado e acesso remoto com segurança para monitoramento contínuo.</p>
                            </div>
                        </div>

                        <!-- Projeto 6: Controle de Acesso -->
                        <div class="portfolio-item" data-category="acesso" data-title="Controle Eletrônico de Acesso" data-desc="Instalação de leitores biométricos, fechaduras eletromagnéticas e controle de acesso integrado para portarias corporativas." data-icon="fa-solid fa-lock">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-lock"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Controle de Acesso</span>
                                <h3>Controle Eletrônico de Portarias</h3>
                                <p>Instalação de leitores biométricos, fechaduras eletromagnéticas e controle de acesso integrado para empresas.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Lightbox Modal da Galeria -->
            <div id="portfolio-modal" class="portfolio-modal" aria-hidden="true">
                <div class="modal-container">
                    <button class="modal-close-btn" aria-label="Fechar Galeria">&times;</button>
                    <div class="modal-media-wrapper" id="modal-media">
                        <!-- Imagem ou Ícone carregado dinamicamente -->
                    </div>
                    <div class="modal-details">
                        <span id="modal-tag" class="portfolio-tag"></span>
                        <h3 id="modal-title"></h3>
                        <p id="modal-desc"></p>
                    </div>
                </div>
            </div>
        `;

        // Manipulação dos Filtros de Categoria
        const filterBtns = page.querySelectorAll('.filter-btn');
        const items = page.querySelectorAll('.portfolio-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                items.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        // Manipulação do Modal Lightbox
        const modal = page.querySelector('#portfolio-modal');
        const modalClose = page.querySelector('.modal-close-btn');
        const modalMedia = page.querySelector('#modal-media');
        const modalTag = page.querySelector('#modal-tag');
        const modalTitle = page.querySelector('#modal-title');
        const modalDesc = page.querySelector('#modal-desc');

        items.forEach(item => {
            item.addEventListener('click', () => {
                const title = item.getAttribute('data-title');
                const desc = item.getAttribute('data-desc');
                const tag = item.querySelector('.portfolio-tag').textContent;
                const imgSrc = item.getAttribute('data-img');
                const iconClass = item.getAttribute('data-icon');

                modalTag.textContent = tag;
                modalTitle.textContent = title;
                modalDesc.textContent = desc;

                if (imgSrc) {
                    modalMedia.innerHTML = `<img src="${imgSrc}" alt="${title}">`;
                } else if (iconClass) {
                    modalMedia.innerHTML = `<i class="${iconClass} modal-icon-placeholder"></i>`;
                }

                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        };

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal();
                }
            });
        }

        return page;
    }
}
