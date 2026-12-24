# Meu portfólio

**[Abrir o site](https://jaum8800.github.io/Meu-portifolio/)**

Site pessoal em React, com projetos, trajetória em TI e um jogo.

- Abertura com parallax: uma noite estrelada desenhada por código
- Computador 3D com física, para pegar e jogar
- Simulação de API: escolha uma rota e veja a resposta em JSON
- Carreira de TI do nível 1 ao 100
- **Cidade da TI**, um jogo 2D em Canvas e JavaScript puro, em um arquivo só (`public/jogo.html`)

## Tecnologias

React, Vite, [Motion](https://motion.dev) para as animações, [Three.js](https://threejs.org) para o 3D e [cannon-es](https://github.com/pmndrs/cannon-es) para a física.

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
src/paisagem.js   montanhas, cidade e pinheiros da abertura
public/jogo.html  jogo Cidade da TI
docs/             versão publicada, gerada pelo build
```

## Autor

João Vitor Sousa, [@jaum8800](https://github.com/jaum8800)
