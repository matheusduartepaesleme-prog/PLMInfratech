import services from '../data/ServicesCatalog.js';

export default class ServicesPage {
    render() {
        const page = document.createElement('div');
        page.className = 'page fade-in';
        page.innerHTML = `
            <section class="section services-section">
                <div class="container">
                    <div class="services-header">
                        <span class="eyebrow">PLM INFRATECH • SOLUÇÕES INTEGRADAS</span>
                        <h2>Serviços para <span class="text-gradient">toda a operação</span></h2>
                        <p>Infraestrutura, tecnologia, telecomunicações, segurança eletrônica e serviços operacionais, coordenados conforme a necessidade de cada projeto.</p>
                        <p class="illustration-note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> As fotografias desta página são ilustrações geradas para apresentar os serviços; não representam obras reais da PLM.</p>
                    </div>

                    <div class="services-list">
                        ${services.map(service => `
                            <article class="service-card service-card-detail" id="servico-${service.id}">
                                <div class="service-img-container has-image">
                                    <img src="./assets/images/${service.image}" alt="Imagem ilustrativa: ${service.title}" loading="lazy">
                                    <span class="image-label">Imagem ilustrativa</span>
                                </div>
                                <div class="service-content">
                                    <span class="service-category"><i class="fa-solid ${service.icon}" aria-hidden="true"></i> Serviço PLM</span>
                                    <h3>${service.title}</h3>
                                    <p>${service.description}</p>
                                    <ul class="service-deliverables">${service.deliverables.map(item => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${item}</li>`).join('')}</ul>
                                    <div class="service-actions">
                                        <a href="/portfolio?categoria=${service.id}" class="service-link">Ver portfólio da categoria <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                                        <a href="/contato?servico=${service.id}" class="btn btn-primary service-quote">Solicitar orçamento</a>
                                    </div>
                                </div>
                            </article>
                        `).join('')}
                    </div>

                    <div class="team-delivery">
                        <i class="fa-solid fa-people-group" aria-hidden="true"></i>
                        <div><h3>Coordenação com equipe própria</h3><p>A PLM coordena a execução e as etapas de infraestrutura com equipe própria, mantendo alinhamento desde a preparação do local até a finalização dos serviços contratados.</p></div>
                    </div>
                </div>
            </section>`;
        return page;
    }
}
