const services = [
    {
        id: 'drywall', icon: 'fa-layer-group', title: 'Drywall e Construção a Seco',
        description: 'Execução de paredes, forros e divisórias em construção a seco para ambientes corporativos, comerciais e industriais, com atenção à compatibilização e ao acabamento.',
        deliverables: ['Montagem de estruturas e fechamento em placas', 'Forros, divisórias e adequações de ambientes', 'Integração com pontos e passagens de infraestrutura'],
        image: 'servico-drywall.jpg'
    },
    {
        id: 'climatizacao', icon: 'fa-snowflake', title: 'Instalação e Manutenção de Ar-Condicionado',
        description: 'Instalação e manutenção de equipamentos split e sistemas empresariais, incluindo preparação das rotas e infraestrutura de climatização conforme as características do ambiente.',
        deliverables: ['Instalação de equipamentos split', 'Infraestrutura frigorígena e drenagem', 'Manutenção preventiva e corretiva conforme escopo'],
        image: 'servico-climatizacao.jpg'
    },
    {
        id: 'cftv', icon: 'fa-video', title: 'CFTV e Videomonitoramento',
        description: 'Projeto e instalação de circuito fechado de televisão para visualizar, registrar e consultar imagens de áreas internas e externas.',
        deliverables: ['Instalação e posicionamento de câmeras', 'Cabeamento, gravação e configuração dos equipamentos', 'Integração e acesso remoto conforme sistema contratado'],
        image: 'servico-cftv.jpg'
    },
    {
        id: 'monitoramento', icon: 'fa-desktop', title: 'Monitoramento e Segurança Eletrônica',
        description: 'Operação de monitoramento 24 horas por dia, 7 dias por semana, com controladores de operação e integração de recursos de segurança eletrônica, incluindo reconhecimento facial quando previsto no projeto.',
        deliverables: ['Acompanhamento de eventos e alarmes', 'Operação de central e encaminhamento de ocorrências', 'Integração com reconhecimento facial conforme solução implantada'],
        image: 'servico-monitoramento.jpg'
    },
    {
        id: 'seguranca', icon: 'fa-user-shield', title: 'Vigilância, Portaria e Patrulhamento',
        description: 'Serviços operacionais de portaria e vigilância preventiva, com equipes capacitadas e controladores de operação, de acordo com o escopo e a cobertura contratados.',
        deliverables: ['Equipes capacitadas para serviços de portaria', 'Patrulhamento preventivo 24/7 conforme contrato', 'Rotinas de controle e comunicação de ocorrências'],
        image: 'servico-seguranca.jpg'
    },
    {
        id: 'dados-telecom', icon: 'fa-network-wired', title: 'Infraestrutura de Dados e Telecomunicações',
        description: 'Implantação de infraestrutura para redes de voz, dados e telecomunicações, com cabeamento organizado e adequado às necessidades de conectividade do ambiente.',
        deliverables: ['Cabeamento estruturado e identificação', 'Eletrocalhas, canaletas e pontos de rede', 'Organização de racks e conectividade'],
        image: 'servico-dados-telecom.jpg'
    },
    {
        id: 'controle-acesso', icon: 'fa-id-card', title: 'Instalação de Controle de Acesso e Identificação',
        description: 'Instalação, configuração e integração de dispositivos de controle de acesso para gerenciar a entrada de pessoas em ambientes corporativos.',
        deliverables: ['Instalação de leitores, controladoras e fechaduras', 'Configuração de credenciais, cartões ou biometria', 'Testes de operação e integração com a infraestrutura'],
        image: 'servico-controle-acesso.jpg'
    },
    {
        id: 'datacenter', icon: 'fa-server', title: 'Implantação e Infraestrutura de Data Centers',
        description: 'Implantação e organização de infraestrutura física de data centers, considerando racks, conectividade, energia e condições do ambiente conforme o projeto.',
        deliverables: ['Montagem e organização de racks', 'Infraestrutura de energia e cabeamento', 'Identificação e organização de conexões'],
        image: 'servico-datacenter.jpg'
    },
    {
        id: 'eletrica', icon: 'fa-bolt', title: 'Infraestrutura Elétrica',
        description: 'Execução e adequação de infraestrutura elétrica predial e comercial, com organização dos circuitos, distribuição e pontos de alimentação conforme projeto.',
        deliverables: ['Eletrodutos, eletrocalhas e passagem de cabos', 'Quadros e circuitos de distribuição', 'Adequações e manutenção conforme escopo técnico'],
        image: 'servico-eletrica.jpg'
    },
    {
        id: 'consultoria-ti', icon: 'fa-laptop-code', title: 'Consultoria em Tecnologia da Informação',
        description: 'Consultoria para levantamento de necessidades, planejamento de soluções e orientação técnica em redes, infraestrutura e operação de TI.',
        deliverables: ['Diagnóstico do ambiente e necessidades', 'Recomendações de arquitetura e melhorias', 'Planejamento de implantação e prioridades'],
        image: 'servico-consultoria-ti.jpg'
    },
    {
        id: 'site-survey', icon: 'fa-ruler-combined', title: 'Site Survey e Levantamento Técnico',
        description: 'Visita técnica para levantamento de condições do local, infraestrutura existente e requisitos de implantação, apoiando o planejamento e a estimativa do projeto.',
        deliverables: ['Inspeção e registro técnico do ambiente', 'Análise de rotas, pontos e infraestrutura existente', 'Recomendações para implantação'],
        image: 'servico-site-survey.jpg'
    },
    {
        id: 'gerenciamento-ti', icon: 'fa-gears', title: 'Gerenciamento Operacional em TI',
        description: 'Apoio à gestão das rotinas de infraestrutura e tecnologia, com acompanhamento de atividades, organização de chamados e coordenação operacional conforme o contrato.',
        deliverables: ['Acompanhamento de rotinas e demandas', 'Coordenação de atividades e fornecedores', 'Relatórios de status e encaminhamento de pendências'],
        image: 'servico-gerenciamento-ti.jpg'
    },
    {
        id: 'logistica', icon: 'fa-truck-fast', title: 'Logística em Geral',
        description: 'Apoio logístico para movimentação e entrega de materiais e equipamentos, com atendimento em toda a Região Centro-Oeste, conforme disponibilidade e escopo acordado.',
        deliverables: ['Coordenação de coleta e entrega', 'Movimentação de materiais e equipamentos', 'Atendimento regional no Centro-Oeste'],
        image: 'servico-logistica.jpg'
    },
    {
        id: 'pintura', icon: 'fa-paint-roller', title: 'Pintura Predial, Comercial e Industrial',
        description: 'Serviços de preparação e pintura de superfícies em edifícios, áreas comerciais e ambientes industriais, com proteção do local e atenção ao acabamento.',
        deliverables: ['Preparação e proteção das superfícies', 'Pintura de áreas internas e externas', 'Organização e limpeza da área de trabalho'],
        image: 'servico-pintura.jpg'
    },
    {
        id: 'infraestrutura', icon: 'fa-building', title: 'Infraestrutura Predial Integrada',
        description: 'Coordenação e execução de infraestrutura física para instalações, redes e sistemas prediais, com equipe própria e planejamento das etapas do projeto.',
        deliverables: ['Rotas, suportes, tubulações e passagens', 'Compatibilização de sistemas no ambiente', 'Execução coordenada até a finalização'],
        image: 'servico-infraestrutura.jpg'
    }
];

// Cinco imagens ilustrativas adicionais para cada galeria do portfólio.
services.forEach(service => {
    service.galleryImages = [
        service.image,
        ...Array.from({ length: 5 }, (_, index) => `galeria-${service.id}-${index + 1}.jpg`)
    ];
});

export default services;
