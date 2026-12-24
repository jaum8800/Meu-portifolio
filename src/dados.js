import medclinPainel from './imagens/medclin-painel.webp';
import medclinMedicos from './imagens/medclin-medicos.webp';
import medclinOrientacao from './imagens/medclin-orientacao.webp';
import medclinEscuro from './imagens/medclin-escuro.webp';
import mistInicio from './imagens/mist-inicio.webp';
import mistFinancas from './imagens/mist-financas.webp';
import mistAgenda from './imagens/mist-agenda.webp';
import mistEscuro from './imagens/mist-escuro.webp';

export const EMAIL = 'jvfsousa2006@gmail.com';
export const GITHUB = 'https://github.com/jaum8800';
export const LINKEDIN = 'https://www.linkedin.com/in/jo%C3%A3o-vitor-sousa-963783334/';

export const projetos = [
  {
    nome: 'MedClin',
    cor: 'vermelho',
    resumo: 'A equipe de um hospital acha o médico certo em segundos.',
    texto: 'Trabalhei como auxiliar administrativo e vi quanto tempo se perde procurando informação em papel. O MedClin junta médicos, encaixes, clínicas e orientações em um só lugar.',
    detalhe: 'Projeto de estudo, com dados fictícios.',
    tecnologias: ['Electron', 'JavaScript', 'HTML', 'CSS'],
    link: `${GITHUB}/MedClin`,
    telas: [
      ['Painel', medclinPainel],
      ['Médicos', medclinMedicos],
      ['Orientações', medclinOrientacao],
      ['Tema escuro', medclinEscuro]
    ]
  },
  {
    nome: 'Mist',
    cor: 'escuro',
    resumo: 'Dinheiro, agenda, notas e treino na mesma tela.',
    texto: 'Um painel para organizar o dia, no celular ou no computador. Não pede conta: tudo fica no navegador e pode virar um arquivo de backup.',
    detalhe: 'Primeira versão no ar.',
    tecnologias: ['JavaScript', 'HTML', 'CSS'],
    link: `${GITHUB}/Mist-Projeto`,
    telas: [
      ['Início', mistInicio],
      ['Finanças', mistFinancas],
      ['Agenda', mistAgenda],
      ['Tema escuro', mistEscuro]
    ]
  }
];

export const grupos = ['Código', 'Em estudo', 'Suporte e redes', 'Complemento criativo'];

// [nome, índice do grupo]
export const conhecimentos = [
  ['JavaScript', 0], ['Java', 1], ['Python', 0], ['TCP/IP', 2], ['SQL', 0], ['Spring Boot', 1], ['Linux', 2],
  ['Git e GitHub', 0], ['Redes', 1], ['HTML', 0], ['React', 1], ['Manutenção de computadores', 2], ['CSS', 0],
  ['DHCP e DNS', 2], ['Electron', 0], ['C#', 1], ['LAN e WAN', 2], ['Inglês técnico', 1], ['Atendimento', 2],
  ['Excel', 2], ['After Effects', 3], ['Blender', 3], ['Premiere', 3], ['Photoshop', 3], ['DaVinci', 3], ['FL Studio', 3]
];

// Usado na seção que simula uma API
export const respostas = {
  '/sobre': {
    nome: 'João Vitor Sousa',
    cidade: 'São Paulo, SP',
    curso: 'Engenharia de Software',
    foco: 'back-end',
    tambem: ['suporte', 'redes'],
    complemento: 'edição de vídeo'
  },
  '/estudos': {
    agora: ['Java', 'redes', 'Spring Boot', 'React'],
    objetivo: 'back-end e, depois, full stack',
    proximaArea: 'cibersegurança'
  },
  '/projetos': projetos.map(({ nome, tecnologias, link }) => ({ nome, tecnologias, github: link })),
  '/contato': { email: EMAIL, github: GITHUB, disponivel: true }
};

// [cargo, é uma meta minha?]
export const mundos = [
  {
    nome: 'Base operacional', niveis: '1 a 10', situacao: 'É o meu objetivo agora.',
    texto: 'Atender pessoas, resolver chamados e manter computadores e redes funcionando. Já faço parte disso por conta própria.',
    cargos: [['Help Desk N1', true], ['Service Desk N2', true], ['QA e UI'], ['Suporte N3']]
  },
  {
    nome: 'Construção e conexão', niveis: '12 a 25', situacao: 'Estou estudando.',
    texto: 'Escrever sistemas e ligar tudo pela rede. É aqui que entram o Java, o SQL e a faculdade.',
    cargos: [['Back-end', true], ['Front-end'], ['Redes e SysAdmin', true], ['Banco de dados e BI'], ['Automação e IoT']]
  },
  {
    nome: 'Domínio técnico', niveis: '28 a 45', situacao: 'Próxima fase.',
    texto: 'Entregar o sistema inteiro e aprender a proteger o que foi construído.',
    cargos: [['Full stack', true], ['Analista de SOC', true], ['ERP e CRM'], ['Governança e LGPD'], ['Product Owner']]
  },
  {
    nome: 'Nuvem e dados', niveis: '48 a 65', situacao: 'Mais à frente.',
    texto: 'Sistemas grandes, no ar o tempo todo, e testes de invasão para achar falhas antes dos criminosos.',
    cargos: [['Pentester', true], ['Cloud'], ['DevOps e SRE'], ['Engenharia de dados'], ['Embarcados e games']]
  },
  {
    nome: 'Arquitetura', niveis: '70 a 85', situacao: 'Longo prazo.',
    texto: 'Decidir como os sistemas são desenhados e defendidos.',
    cargos: [['Arquiteto de software', true], ['Arquiteto de cibersegurança', true], ['Platform Engineer'], ['IA e ciência de dados'], ['Blockchain']]
  },
  {
    nome: 'Liderança', niveis: '88 a 100', situacao: 'O chefão final.',
    texto: 'Cuidar de pessoas, orçamento e estratégia de tecnologia.',
    cargos: [['Tech Lead'], ['Agile Coach'], ['Gerente de TI'], ['CTO']]
  }
];

export const experiencia = [
  ['Engenharia de Software', 'Desde 2026', 'Bacharelado na Cruzeiro do Sul. Por fora, estudo Java, back-end e redes. Antes, fiz o técnico na ETEC Jaraguá.'],
  ['Auxiliar administrativo', 'Março a junho de 2026', 'Automatizei rotinas do sistema da empresa com Python. Também cuidei de cadastros, planilhas e atendimento.'],
  ['Técnico de informática', 'Autônomo', 'Diagnóstico e reparo de computadores, instalação de sistemas, rede doméstica e atendimento direto a clientes.'],
  ['Editor de vídeo', '6 anos', 'Corte, motion, cor, 3D e som com After Effects, Premiere, DaVinci, Blender, Photoshop e FL Studio.']
];
