# VagaCerta 2.0 — Controle de Estacionamento com React

Projeto acadêmico de Desenvolvimento com React, desenvolvido como evolução do primeiro VagaCerta.

## Tecnologias

- React 18
- React Router DOM 6
- Vite
- JavaScript (ES6+)
- CSS3
- localStorage para persistência local

## Funcionalidades

- Dashboard com indicadores de vagas.
- Cadastro de reservas com placa, proprietário, apartamento, bloco, modelo, cor e vaga.
- Listagem de reservas cadastradas.
- Pesquisa por placa, proprietário, vaga, modelo, apartamento ou bloco.
- Remoção de reservas com confirmação.
- Painel visual responsivo com as 12 vagas, diferenciando vagas ocupadas e disponíveis.
- Cartões de vagas ocupadas com modelo, cor e placa do veículo.
- Detalhes do veículo em janela modal ao clicar em uma vaga ocupada.
- Fotografia opcional do veículo, com ícone automático quando não houver imagem.
- Registro automático do horário de entrada no momento do cadastro.
- Atalho da vaga livre para o formulário de cadastro.
- Validação de placa duplicada e vaga ocupada.
- Persistência dos registros no navegador com localStorage.
- Dados demonstrativos iniciais: cinco reservas em um total de doze vagas.

## Estrutura do projeto

```text
vagacerta-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   ├── Layout.jsx
    │   ├── StatCard.jsx
    │   └── EmptyState.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Cadastro.jsx
    │   ├── Reservas.jsx
    │   └── Disponiveis.jsx
    ├── controllers/
    │   └── estacionamentoController.js
    └── models/
        └── estacionamentoModel.js
```

## Organização inspirada em MVC

- **Model:** `models/estacionamentoModel.js` centraliza os dados, persistência e regras de negócio.
- **Controller:** `controllers/estacionamentoController.js` disponibiliza operações para listar, salvar, remover e filtrar reservas.
- **View:** os componentes React e as páginas em `components/` e `pages/` representam a interface. O React atualiza a tela por meio de estado e propriedades.

A aplicação usa `useState` e `useEffect` para gerenciar e sincronizar o estado da interface com o armazenamento local.

## Melhorias do painel visual

- O campo de cor permanece obrigatório e oferece opções comuns, incluindo “Outra”.
- A fotografia é opcional; imagens são redimensionadas no navegador antes de serem salvas no `localStorage`.
- Quando não existe fotografia, o painel e a janela de detalhes exibem um ícone de automóvel.
- Registros antigos sem cor ou horário continuam sendo exibidos com a indicação “Não informada” ou “Não registrada”.
- O horário de entrada é criado automaticamente ao salvar uma nova reserva.
- O projeto continua sem back-end: os dados ficam no `localStorage` do navegador utilizado.

## Como executar localmente

É necessário ter Node.js instalado em um computador que permita instalações:

1. Extraia o ZIP.
2. Abra a pasta no VS Code.
3. Abra o terminal nessa pasta.
4. Execute `npm install`.
5. Execute `npm run dev`.
6. Acesse o endereço local indicado pelo Vite no terminal.

Para gerar a versão de produção, execute `npm run build`. Os arquivos finais serão criados na pasta `dist/`.

## Como abrir sem instalar no computador: StackBlitz

1. Acesse https://stackblitz.com/.
2. Entre na sua conta, se solicitado.
3. Escolha a opção para importar um projeto ou fazer upload de arquivos.
4. Envie o ZIP do VagaCerta 2.0 ou importe o projeto conforme as opções disponíveis na plataforma.
5. Aguarde a instalação das dependências e a abertura da prévia.

A disponibilidade de importação de ZIP pode variar na interface do StackBlitz. Se a opção não aparecer, use a criação de um projeto React/Vite e envie os arquivos da pasta `src`, além de `package.json`, `index.html` e `vite.config.js`.

## Observação acadêmica

O projeto é exclusivamente front-end. O `localStorage` guarda os dados apenas no navegador e dispositivo utilizados. Não existe back-end nem banco de dados compartilhado. Os registros iniciais são fictícios, conforme permitido no enunciado.

## Entrega

O código-fonte deve ser enviado a um repositório GitHub. Antes da entrega, confira com o professor se também é necessário publicar uma demonstração online.
