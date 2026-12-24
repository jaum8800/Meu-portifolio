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
    cor: 'verde',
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
    cor: 'roxo',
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

export const grupos = ['Código', 'Em estudo', 'Suporte e redes', 'Vídeo e áudio'];

// [nome, índice do grupo]
export const conhecimentos = [
  ['JavaScript', 0], ['Java', 1], ['Python', 0], ['TCP/IP', 2], ['SQL', 0], ['Spring Boot', 1], ['After Effects', 3],
  ['Git e GitHub', 0], ['Linux', 2], ['HTML', 0], ['React', 1], ['DHCP e DNS', 2], ['Electron', 0], ['Blender', 3],
  ['CSS', 0], ['C#', 1], ['Manutenção de computadores', 2], ['Premiere Pro', 3], ['Redes', 1], ['LAN e WAN', 2],
  ['FL Studio', 3], ['Inglês técnico', 1], ['DaVinci Resolve', 3], ['Atendimento', 2], ['Photoshop', 3], ['Excel', 2],
  ['Motion design', 3]
];

// Usado na seção que simula uma API
export const respostas = {
  '/sobre': {
    nome: 'João Vitor Sousa',
    cidade: 'São Paulo, SP',
    curso: 'Engenharia de Software',
    foco: 'back-end',
    antes: '6 anos de edição de vídeo'
  },
  '/estudos': {
    agora: ['Java', 'redes', 'Spring Boot', 'React'],
    objetivo: 'back-end e, depois, full stack',
    proximaArea: 'cibersegurança'
  },
  '/projetos': projetos.map(({ nome, tecnologias, link }) => ({ nome, tecnologias, github: link })),
  '/contato': { email: EMAIL, github: GITHUB, disponivel: true }
};

export const caminho = [
  ['Agora', 'verde', 'Base forte', 'Engenharia de Software, Java, lógica, banco de dados e redes.'],
  ['Em seguida', 'azul', 'Back-end', 'APIs com Spring Boot, SQL e projetos com servidor de verdade.'],
  ['Depois', 'laranja', 'Full stack', 'Juntar o back-end com React e entregar o sistema inteiro.'],
  ['Mais à frente', 'roxo', 'Cibersegurança', 'Usar redes e código para proteger sistemas.']
];

export const trajetoria = [
  ['Engenharia de Software', 'Desde 2026', 'Bacharelado na Cruzeiro do Sul. Por fora, estudo Java, back-end e redes. Antes, fiz o técnico na ETEC Jaraguá.'],
  ['Auxiliar administrativo', 'Março a junho de 2026', 'Automatizei rotinas do sistema da empresa com Python. Também cuidei de cadastros, planilhas e atendimento.'],
  ['Técnico de informática', 'Autônomo', 'Diagnóstico e reparo de computadores, instalação de sistemas, rede doméstica e atendimento direto a clientes.'],
  ['Editor de vídeo', '6 anos', 'Corte, motion, cor, 3D e som com After Effects, Premiere, DaVinci, Blender, Photoshop e FL Studio.']
];
