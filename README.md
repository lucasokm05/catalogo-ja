# Catálogo Já — Consulta de Produtos

## Sobre o projeto

O **Catálogo Já** é uma aplicação web de consulta e gerenciamento de produtos, desenvolvida como projeto da Prova Prática Final de Desenvolvimento JavaScript.

O projeto tem como objetivo apresentar um catálogo digital integrado a uma API, permitindo que o usuário consulte produtos, pesquise itens específicos, filtre categorias e organize os resultados de maneira simples e intuitiva.

A interface foi desenvolvida em português brasileiro, com valores apresentados em reais (R$), proporcionando uma experiência adaptada ao público nacional.

## Funcionalidades

- **Consulta de produtos:** exibição de produtos obtidos por meio de uma API externa.
- **Pesquisa:** busca de produtos pelo nome.
- **Filtros por categoria:** organização dos produtos conforme suas categorias.
- **Ordenação:** classificação dos produtos por diferentes critérios.
- **Favoritos:** possibilidade de marcar e consultar produtos favoritos.
- **Gerenciamento de produtos:** cadastro de novos produtos na lista.
- **Indicadores:** apresentação de informações como quantidade de produtos, preço médio, unidades em estoque e maior preço.
- **Internacionalização:** interface configurada em português brasileiro.
- **Conversão de moeda:** apresentação dos valores em reais brasileiros.
- **Armazenamento local:** utilização de recursos de armazenamento do navegador para preservar informações da aplicação.

## Tecnologias utilizadas

- **HTML5:** estruturação dos elementos e conteúdos da aplicação.
- **CSS3:** estilização, identidade visual e responsividade da interface.
- **JavaScript:** implementação das funcionalidades e interações.
- **Node.js:** execução do servidor local.
- **API DummyJSON:** fornecimento de dados para consulta de produtos.
- **Git e GitHub:** versionamento e hospedagem do código-fonte.

## Estrutura do projeto

```text
Catalogo-Prova-Final/
│
├── css/
│   └── style.css
│
├── js/
│   ├── api.js
│   ├── i18n.js
│   ├── main.js
│   ├── storage.js
│   ├── ui.js
│   └── utils.js
│
├── index.html
├── package.json
└── server.js
```

## Como executar o projeto

1. Instale o Node.js em seu computador.
2. Faça o download ou clone este repositório.
3. Abra a pasta do projeto no terminal.
4. Execute o comando para instalar as dependências:

```bash
npm install
```

5. Inicie o servidor local:

```bash
node server.js
```

6. Acesse a aplicação pelo navegador no endereço:

```text
http://localhost:8000
```

## Integração com API

A aplicação utiliza a API DummyJSON para obter informações de produtos e alimentar o catálogo.

A integração permite trabalhar com dados externos, demonstrando a utilização de JavaScript para realizar requisições, processar respostas e apresentar informações dinamicamente na interface.

## Objetivo acadêmico

Este projeto foi desenvolvido com a finalidade de aplicar, na prática, os conhecimentos adquiridos durante os estudos de desenvolvimento web e programação JavaScript, contemplando estruturação HTML, estilização CSS, lógica de programação, manipulação de dados, integração com API e controle de versão com Git.

---

**Projeto acadêmico — Prova Prática Final de Desenvolvimento JavaScript.**

Desenvolvido por: **Lucas Gomes**.
