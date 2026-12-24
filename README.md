# Meu portfólio

**[Abrir o site](https://jaum8800.github.io/Meu-portifolio/)**

Site pessoal em React, com projetos, estudos e demonstrações para mexer.

- Peças 3D que giram e mudam de cor
- Simulação de API: escolha uma rota e veja a resposta em JSON
- Estúdio com timeline e uma demonstração para cada programa de edição, até uma batida com som gerado no navegador
- Quem prefere menos movimento no sistema vê a versão sem animações

## Tecnologias

React, Vite, [Motion](https://motion.dev) para as animações e [Three.js](https://threejs.org) para o 3D.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 22 ou mais novo. No Windows, dois cliques em `abrir.bat` fazem tudo.

```bash
npm install
npm run dev
```

`npm run build` gera a versão final na pasta `docs`, que é a publicada pelo GitHub Pages.

## Estrutura

```
index.html        página principal
curriculo.html    currículo, pronto para imprimir
src/dados.js      textos, projetos e estudos: comece por aqui
src/App.jsx       ordem das seções
src/*.jsx         uma seção por arquivo
src/demos/        demonstrações do estúdio
docs/             versão publicada, gerada pelo build
```

## Autor

João Vitor Sousa, [@jaum8800](https://github.com/jaum8800)
