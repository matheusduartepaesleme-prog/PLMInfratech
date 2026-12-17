export default class ServicesPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';

        const services = [
            ['fa-snowflake', 'Instalação de ar-condicionado', 'Instalação de equipamentos e preparação da infraestrutura necessária para climatizar ambientes comerciais, corporativos e residenciais.', 'climatizacao.png'],
            ['fa-user-shield', 'Monitoramento e vigilância', 'Soluções integradas de CFTV, acompanhamento de imagens e vigilantes para apoiar a segurança de pessoas, instalações e operações.', 'monitoramento.png'],
            ['fa-network-wired', 'Infraestrutura completa', 'Planejamento e execução de infraestrutura predial, eletrocalhas, tubulações, passagem de cabos e adequações para receber os sistemas do projeto.', 'equipe-infra.png'],
            ['fa-bolt', 'Instalações elétricas', 'Instalações e manutenções elétricas de baixa tensão, com foco em segurança, organização e eficiência para cada ambiente.', ''],
            ['fa-server', 'Redes, dados e cabeamento', 'Cabeamento estruturado, organização de racks, redes corporativas e conectividade para voz, dados e imagem.', 'server_rack_banner.jpg'],
            ['fa-door-open', 'CFTV e controle de acesso', 'Instalação de câmeras, gravadores, fechaduras e sistemas eletrônicos de acesso integrados à infraestrutura do local.', ''],
            ['fa-layer-group', 'Drywall e divisórias', 'Paredes, forros e divisórias em drywall para apoiar a implantação e adaptação de espaços comerciais e corporativos.', 'drywall_projects_1.jpg']
        ];

        page.innerHTML = `
            <section class="section">
                <div class="container">
                    <div class="services-header">
                        <h2>Serviços <span class="text-gradient">integrados</span></h2>
                        <p>Da infraestrutura à operação: uma equipe própria para planejar, instalar e entregar soluções coordenadas para o seu espaço.</p>
                    </div>
                    <div class="services-list">
                        ${services.map(([icon, title, desc, image]) => `
                            <article class="service-card">
                                <div class="service-img-container ${image ? 'has-image' : ''}">
                                    ${image ? `<img src="./assets/images/${image}" alt="${title}" loading="lazy">` : `<i class="fa-solid ${icon} service-icon-large" aria-hidden="true"></i>`}
                                </div>
                                <div class="service-content">
                                    <h3>${title}</h3>
                                    <p>${desc}</p>
                                    <a href="/contato" class="service-link">Solicitar orçamento <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                    <div class="team-delivery">
                        <i class="fa-solid fa-people-group" aria-hidden="true"></i>
                        <div><h3>Execução com equipe própria</h3><p>A PLM coordena as etapas do serviço com seus próprios profissionais, do preparo do local à finalização, trazendo mais alinhamento durante a execução.</p></div>
                    </div>
                </div>
            </section>`;
        return page;
    }
}
