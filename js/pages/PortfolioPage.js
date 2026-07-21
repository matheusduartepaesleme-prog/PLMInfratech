export default class PortfolioPage {
    constructor() {
        this._closeModal = this._closeModal.bind(this);
        this._onKeyDown = this._onKeyDown.bind(this);
    }

    _closeModal() {
        const modal = document.getElementById('plm-portfolio-modal');
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 250);
        }
        document.body.style.overflow = '';
        document.removeEventListener('keydown', this._onKeyDown);
    }

    _onKeyDown(e) {
        if (e.key === 'Escape') this._closeModal();
    }

    _openModal(title, desc, tag, imgSrc, iconClass) {
        let modal = document.getElementById('plm-portfolio-modal');

        // Cria o modal uma vez e reutiliza
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'plm-portfolio-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0; left: 0;
                width: 100vw; height: 100vh;
                background: rgba(5, 7, 12, 0.92);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                z-index: 99999;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
                transition: opacity 0.25s ease;
            `;
            document.body.appendChild(modal);

            modal.addEventListener('click', (e) => {
                if (e.target === modal) this._closeModal();
            });
        }

        // Conteúdo de mídia
        let mediaHtml = '';
        if (imgSrc) {
            mediaHtml = `<img src="${imgSrc}" alt="${title}" style="max-width:100%;max-height:65vh;object-fit:contain;display:block;">`;
        } else if (iconClass) {
            mediaHtml = `<i class="${iconClass}" style="font-size:5rem;color:#007bff;padding:60px;"></i>`;
        }

        modal.innerHTML = `
            <div style="
                background: #141417;
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 16px;
                overflow: hidden;
                max-width: 900px;
                width: 100%;
                box-shadow: 0 25px 60px rgba(0,0,0,0.85);
                position: relative;
                animation: plmModalPop 0.3s cubic-bezier(0.25,0.8,0.25,1);
            ">
                <button id="plm-modal-close" style="
                    position: absolute; top: 14px; right: 14px;
                    background: rgba(0,0,0,0.7); border: 1px solid rgba(255,255,255,0.15);
                    color: white; width: 40px; height: 40px; border-radius: 50%;
                    font-size: 1.4rem; cursor: pointer; display: flex;
                    align-items: center; justify-content: center;
                    z-index: 10; line-height: 1;
                    transition: background 0.2s;
                " aria-label="Fechar">&times;</button>

                <div style="
                    min-height: 250px; background: #0a0a0c;
                    display: flex; align-items: center; justify-content: center;
                    max-height: 65vh; overflow: hidden;
                ">
                    ${mediaHtml}
                </div>

                <div style="padding: 25px 30px;">
                    <span style="
                        display: inline-block; padding: 5px 12px;
                        background: rgba(0,123,255,0.15); color: #4da3ff;
                        border-radius: 20px; font-size: 0.8rem; font-weight: 600;
                        margin-bottom: 12px; font-family: 'Outfit', sans-serif;
                    ">${tag}</span>
                    <h3 style="color: white; font-family: 'Outfit', sans-serif; font-size: 1.5rem; margin-bottom: 8px;">${title}</h3>
                    <p style="color: #a0a0a0; font-size: 0.97rem; line-height: 1.6;">${desc}</p>
                </div>
            </div>
        `;

        // Adiciona animação no keyframe via style tag
        if (!document.getElementById('plm-modal-keyframes')) {
            const style = document.createElement('style');
            style.id = 'plm-modal-keyframes';
            style.textContent = `
                @keyframes plmModalPop {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        modal.style.display = 'flex';
        modal.style.opacity = '0';
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
        });

        document.body.style.overflow = 'hidden';

        // Botão fechar dentro do modal
        const closeBtn = modal.querySelector('#plm-modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', this._closeModal);
            closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = '#007bff'; });
            closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = 'rgba(0,0,0,0.7)'; });
        }

        document.addEventListener('keydown', this._onKeyDown);
    }

    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';

        page.innerHTML = `
            <section class="section portfolio-section">
                <div class="container">
                    <div class="services-header">
                        <h2>Nosso <span class="text-gradient">Portfólio de Projetos</span></h2>
                        <p>Clique em qualquer projeto para visualizar as fotos em alta resolução.</p>
                    </div>

                    <!-- Filtros por Categoria -->
                    <div class="portfolio-filters">
                        <button class="filter-btn active" data-filter="all">Todos</button>
                        <button class="filter-btn" data-filter="drywall">Drywall &amp; Divisórias</button>
                        <button class="filter-btn" data-filter="dados">Dados &amp; Telecom</button>
                        <button class="filter-btn" data-filter="eletrica">Elétrica</button>
                        <button class="filter-btn" data-filter="cftv">CFTV &amp; Segurança</button>
                        <button class="filter-btn" data-filter="acesso">Controle de Acesso</button>
                    </div>

                    <!-- Grid de Projetos -->
                    <div class="portfolio-grid">

                        <div class="portfolio-item"
                            data-category="drywall"
                            data-title="Montagem de Paredes e Forros em Drywall"
                            data-desc="Instalação de paredes, nichos e divisórias em drywall com acabamento de alta qualidade para pavimentos corporativos e comerciais."
                            data-tag="Drywall &amp; Divisórias"
                            data-img="./assets/images/drywall_projects_1.jpg">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_1.jpg" alt="Drywall - Paredes e Forros" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall &amp; Divisórias</span>
                                <h3>Montagem de Paredes e Forros em Drywall</h3>
                                <p>Instalação de paredes, nichos e divisórias em drywall com acabamento de alta qualidade para pavimentos corporativos e comerciais.</p>
                            </div>
                        </div>

                        <div class="portfolio-item"
                            data-category="drywall"
                            data-title="Estruturação e Passagem de Eletrocalhas"
                            data-desc="Montagem de estrutura metálica para drywall combinada com passagem de eletrocalhas superiores e tubulações de infraestrutura."
                            data-tag="Drywall &amp; Divisórias"
                            data-img="./assets/images/drywall_projects_2.jpg">
                            <div class="portfolio-image">
                                <img src="./assets/images/drywall_projects_2.jpg" alt="Estrutura Drywall e Eletrocalhas" class="portfolio-img">
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Drywall &amp; Divisórias</span>
                                <h3>Estruturação e Passagem de Eletrocalhas</h3>
                                <p>Montagem de estrutura metálica para drywall combinada com passagem de eletrocalhas superiores e tubulações de infraestrutura.</p>
                            </div>
                        </div>

                        <div class="portfolio-item"
                            data-category="dados"
                            data-title="Organização de Racks e Cabeamento Cat6"
                            data-desc="Estruturação completa de racks de servidores e patch panels para voz, dados e imagem com alta performance e certificação."
                            data-tag="Dados &amp; Telecom"
                            data-icon="fa-solid fa-server">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-server"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Dados &amp; Telecom</span>
                                <h3>Organização de Racks e Cabeamento Cat6</h3>
                                <p>Estruturação completa de racks de servidores e patch panels para voz, dados e imagem com alta performance e certificação.</p>
                            </div>
                        </div>

                        <div class="portfolio-item"
                            data-category="eletrica"
                            data-title="Painel de Distribuição Elétrica"
                            data-desc="Projeto e montagem de painel elétrico com barramentos isolados, disjuntores de segurança (DRs e DPS) para ambientes corporativos."
                            data-tag="Elétrica"
                            data-icon="fa-solid fa-bolt">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-bolt"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">Elétrica</span>
                                <h3>Painel de Distribuição Elétrica</h3>
                                <p>Projeto e montagem de painel elétrico com barramentos isolados, disjuntores de segurança (DRs e DPS) para ambientes corporativos.</p>
                            </div>
                        </div>

                        <div class="portfolio-item"
                            data-category="cftv"
                            data-title="Sistema de Monitoramento Integrado (CFTV)"
                            data-desc="Instalação de câmeras de alta definição, DVR centralizado e acesso remoto com segurança para monitoramento contínuo."
                            data-tag="CFTV &amp; Segurança"
                            data-icon="fa-solid fa-video">
                            <div class="portfolio-image">
                                <i class="fa-solid fa-video"></i>
                            </div>
                            <div class="portfolio-content">
                                <span class="portfolio-tag">CFTV &amp; Segurança</span>
                                <h3>Sistema de Monitoramento Integrado</h3>
                                <p>Instalação de câmeras de alta definição, DVR centralizado e acesso remoto com segurança para monitoramento contínuo.</p>
                            </div>
                        </div>

                        <div class="portfolio-item"
                            data-category="acesso"
                            data-title="Controle Eletrônico de Acesso"
                            data-desc="Instalação de leitores biométricos, fechaduras eletromagnéticas e controle de acesso integrado para portarias corporativas."
                            data-tag="Controle de Acesso"
                            data-icon="fa-solid fa-lock">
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
        `;

        // Filtros
        const filterBtns = page.querySelectorAll('.filter-btn');
        const items = page.querySelectorAll('.portfolio-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                items.forEach(item => {
                    item.style.display = (filter === 'all' || item.getAttribute('data-category') === filter) ? 'flex' : 'none';
                });
            });
        });

        // Lightbox — clique em cada card
        items.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                const title   = item.getAttribute('data-title') || '';
                const desc    = item.getAttribute('data-desc')  || '';
                const tag     = item.getAttribute('data-tag')   || '';
                const imgSrc  = item.getAttribute('data-img')   || '';
                const icon    = item.getAttribute('data-icon')  || '';
                this._openModal(title, desc, tag, imgSrc, icon);
            });
        });

        return page;
    }
}
