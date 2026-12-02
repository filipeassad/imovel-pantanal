# Imóveis Pantanal 🏡

Plataforma web de busca e anúncio de imóveis para **Corumbá e Ladário (MS)**, região do Pantanal. Quem procura um imóvel pode filtrar o catálogo, salvar favoritos e falar direto com o corretor pelo WhatsApp. O corretor tem um painel próprio para cadastrar, editar e organizar a galeria de fotos dos seus anúncios.

Este repositório é o **frontend** da aplicação, em React. Ele consome uma API REST separada, que cuida de autenticação, imóveis, fotos e favoritos.

<p>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white">
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white">
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white">
</p>

<!-- Dica: adicione aqui 2 ou 3 screenshots (home, detalhes do imóvel, cadastro com galeria) ou um GIF da navegação.
     Ex.: ![Home](docs/home.png) -->

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Rotas da aplicação](#rotas-da-aplicação)
- [Integração com a API](#integração-com-a-api)
- [Como rodar](#como-rodar)
- [Pontos de aprendizagem](#pontos-de-aprendizagem)
- [Próximos passos](#próximos-passos)

---

## Funcionalidades

**Para quem está procurando imóvel**

- Catálogo com **filtros combinados**: cidade, bairro (dependente da cidade), tipo, faixa de preço, faixa de área, quartos, suítes, vagas e comodidades como piscina e jardim.
- **Ordenação** e **paginação** feitas no servidor, com 9 imóveis por página.
- Páginas separadas para **Comprar** e **Alugar**, reaproveitando a mesma Home com a finalidade fixa.
- Página de detalhes com **galeria em tela cheia**, descrição, características e preço formatado em R$.
- Botão de **contato via WhatsApp** com mensagem pré-preenchida para o corretor do anúncio.
- **Favoritos** persistidos na API, com uma tela dedicada (`/favoritos`).
- Listagem de **corretores** e página de perfil de cada um com seus imóveis.

**Para o corretor**

- Painel **Meus Imóveis** com todos os anúncios do corretor logado.
- Formulário de **cadastro e edição** de imóvel (o mesmo componente atende os dois casos).
- **Galeria com arrastar e soltar** para reordenar fotos, escolher a foto de capa e remover imagens, tudo com preview antes de salvar.
- Edição de **perfil** com upload de foto.

**Geral**

- Login, cadastro e logout com sessão mantida entre recarregamentos.
- **Rotas protegidas por papel**: páginas de corretor só abrem para usuários com papel `CORRETOR`.
- Layout responsivo e interface toda em pt-BR.

---

## Tecnologias

| Tecnologia | Para que foi usada |
| --- | --- |
| **React 19** | Componentes funcionais e hooks (`useState`, `useEffect`, `useContext`, `useRef`) |
| **Vite 7** | Servidor de desenvolvimento com HMR e build de produção |
| **React Router DOM 7** | Rotas, parâmetros dinâmicos (`/property/:id`), redirecionamentos e navegação programática |
| **Context API** | Estado global de autenticação (usuário, token, login/logout) |
| **@dnd-kit** (`core`, `sortable`, `utilities`) | Reordenação da galeria de fotos por arrastar e soltar, com suporte a teclado |
| **lucide-react** | Ícones da interface |
| **CSS puro** com variáveis | Tema (cores, tipografia Inter) e media queries para responsividade |
| **Fetch API** + `FormData` | Chamadas REST e upload de imagens (multipart) |
| **ESLint 9** | Padronização do código, com regras para hooks e React Refresh |

---

## Estrutura do projeto

```
imoveis-pantanal/
├── index.html
├── vite.config.js
├── eslint.config.js
├── .env.example              # Modelo das variáveis de ambiente (VITE_API_URL)
└── src/
    ├── main.jsx              # Ponto de entrada; monta o AuthProvider
    ├── App.jsx
    ├── Routes.jsx            # Todas as rotas + componente PrivateRoute
    ├── index.css             # Estilos globais, variáveis de tema e responsividade
    ├── App.css
    ├── data.js               # Dados mockados usados no início do desenvolvimento
    │
    ├── context/
    │   └── AuthContext.jsx   # Sessão do usuário: login, logout, token, papel
    │
    ├── components/           # Peças reutilizáveis
    │   ├── Navbar.jsx        # Menu com estado do usuário e dropdown
    │   ├── Hero.jsx          # Banner da Home
    │   ├── Filters.jsx       # Painel lateral de filtros
    │   ├── PropertyGrid.jsx  # Grade de imóveis: busca, paginação, ordenação, favoritos
    │   └── Footer.jsx
    │
    └── pages/                # Uma página por rota
        ├── Home.jsx
        ├── PropertyDetails.jsx
        ├── Corretores.jsx
        ├── CorretorDetalhe.jsx
        ├── Login.jsx
        ├── Register.jsx
        ├── Perfil.jsx
        ├── MeusFavoritos.jsx
        ├── MeusImoveis.jsx
        ├── CadastroImovel.jsx   # Cadastro e edição + galeria drag and drop
        └── NotFound.jsx
```

A separação segue uma regra simples: **`pages/`** são telas ligadas a uma rota, **`components/`** são blocos reaproveitados entre telas e **`context/`** guarda o estado que a aplicação inteira precisa enxergar.

---

## Rotas da aplicação

| Rota | Página | Acesso |
| --- | --- | --- |
| `/` | Home com catálogo e filtros | Público |
| `/comprar` | Home filtrada por venda | Público |
| `/alugar` | Home filtrada por aluguel | Público |
| `/property/:id` | Detalhes do imóvel | Público |
| `/corretores` | Lista de corretores | Público |
| `/corretores/:id` | Perfil do corretor | Público |
| `/login` | Login | Público |
| `/cadastro` | Criar conta | Público |
| `/perfil` | Editar perfil | Logado |
| `/favoritos` | Meus favoritos | Logado |
| `/meus-imoveis` | Painel do corretor | Corretor |
| `/imoveis/novo` | Cadastrar imóvel | Corretor |
| `/imoveis/:id/editar` | Editar imóvel | Corretor |
| `*` | Página 404 | Público |

---

## Integração com a API

O frontend lê o endereço da API da variável `VITE_API_URL`. Os principais endpoints consumidos:

| Método | Endpoint | Uso |
| --- | --- | --- |
| `POST` | `/usuarios/login` | Autenticação, devolve usuário e token JWT |
| `POST` | `/usuarios` | Cadastro de usuário |
| `PUT` | `/usuarios/:id` | Atualização de perfil |
| `PUT` / `DELETE` | `/usuarios/:id/foto` | Foto de perfil |
| `GET` | `/imoveis?page=&limit=&sort=&...filtros` | Catálogo paginado e filtrado |
| `GET` | `/imoveis/:id` | Detalhes de um imóvel |
| `POST` / `PUT` | `/imoveis`, `/imoveis/:id` | Criar e editar imóvel |
| `PUT` | `/imoveis/:id/endereco` | Endereço do imóvel |
| `POST` | `/imoveis/:id/fotos` | Upload de fotos (multipart) |
| `DELETE` | `/imoveis/:id/fotos/:fotoId` | Remover foto |
| `PUT` | `/imoveis/:id/fotos/reorder` | Salvar ordem e foto de capa |
| `GET` | `/favoritos` | Favoritos do usuário |
| `POST` | `/favoritos/:id/toggle` | Favoritar ou desfavoritar |
| `GET` | `/corretores`, `/corretores/:id` | Corretores |

As rotas privadas enviam o token no cabeçalho `Authorization: Bearer <token>`.

---

## Como rodar

**Pré-requisitos:** Node.js 18+ e a API do projeto rodando localmente ou em algum servidor.

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd imoveis-pantanal

# 2. Instale as dependências
npm install

# 3. Crie o .env a partir do exemplo e ajuste o endereço da API se precisar
cp .env.example .env

# 4. Rode em modo desenvolvimento
npm run dev
```

A aplicação abre em `http://localhost:5173`.

**Outros scripts**

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve o build localmente para conferência |
| `npm run lint` | Roda o ESLint no projeto |

---

## Pontos de aprendizagem

Este projeto foi onde coloquei em prática vários conceitos que, separados, parecem simples, mas juntos exigem cuidado.

### 1. Autenticação com Context API

O [`AuthContext`](src/context/AuthContext.jsx) centraliza usuário, token e as funções de login e logout, e expõe tudo por um hook `useAuth()`. A sessão é salva no `localStorage` com chaves prefixadas (`@ImoveisPantanal:user`), então o usuário continua logado depois de recarregar a página.

O detalhe que mais ensinou: existe um estado `loading` enquanto o contexto lê o `localStorage`. Sem ele, o `PrivateRoute` via "usuário nulo" no primeiro render e mandava para o login alguém que já estava autenticado.

### 2. Rotas protegidas com controle por papel

O [`PrivateRoute`](src/Routes.jsx) recebe um `allowedRoles` opcional. Assim um único componente resolve dois casos: "precisa estar logado" e "precisa ser corretor". Quem não tem permissão é redirecionado com `<Navigate replace />`, sem deixar a página proibida no histórico.

### 3. Filtros em rascunho e filtros aplicados

Na [`Home`](src/pages/Home.jsx) existem dois estados: `filters` (o que o usuário está mexendo) e `appliedFilters` (o que de fato vai para a API). A busca só acontece quando ele clica em aplicar, o que evita uma requisição a cada tecla digitada no campo de preço.

### 4. Paginação, ordenação e query string

O [`PropertyGrid`](src/components/PropertyGrid.jsx) monta a URL com `URLSearchParams`, incluindo só os filtros preenchidos. Quando um filtro ou a ordenação muda, a página volta para 1; quando só a página muda, os filtros ficam como estão. Separar esses dois `useEffect` foi o que fez a paginação parar de "pular" de volta.

### 5. Galeria com arrastar e soltar

A parte mais trabalhosa foi o [`CadastroImovel`](src/pages/CadastroImovel.jsx). A galeria mistura fotos que **já estão no servidor** com fotos **novas, ainda só no navegador**, e o usuário pode reordenar, trocar a capa e remover qualquer uma antes de salvar.

Ao enviar, o fluxo é orquestrado em etapas:

1. Salva os dados do imóvel (`POST` ou `PUT`, conforme for cadastro ou edição).
2. Salva o endereço.
3. Apaga no servidor as fotos removidas, em paralelo com `Promise.all`.
4. Faz upload das fotos novas via `FormData` e recebe os IDs gerados pelo banco.
5. Envia a ordem final e a foto de capa já com os IDs reais.

Aprendizados dessa etapa:

- **@dnd-kit** com `PointerSensor` (com distância mínima, para um clique não virar arraste) e `KeyboardSensor`, para a galeria também funcionar pelo teclado.
- **`URL.createObjectURL`** para o preview instantâneo e **`URL.revokeObjectURL`** ao remover, para não vazar memória.
- **Um componente para criar e editar**: a presença de `:id` na rota define o modo, o método HTTP e o endpoint.

### 6. Upload de arquivos

Tanto na galeria quanto na foto de perfil, o envio usa `FormData` **sem** definir o `Content-Type` manualmente. O navegador precisa gerar o `boundary` do multipart sozinho; definir o cabeçalho na mão quebra o upload.

### 7. Detalhes de UX que fazem diferença

- Bairro dependente da cidade, que é limpo automaticamente quando a cidade muda.
- Preços formatados com `Intl.NumberFormat('pt-BR', { currency: 'BRL' })`.
- Link do WhatsApp gerado a partir do telefone do corretor, removendo tudo que não é dígito antes de montar o `wa.me`.
- Rolagem suave até o topo da grade ao trocar de página.

---

## Próximos passos

Melhorias que já identifiquei e quero fazer:

- [ ] Centralizar as chamadas à API em um módulo único (`services/api.js`), em vez de repetir `fetch` e `apiBaseUrl` em cada página.
- [ ] Unificar a URL padrão da API, que hoje varia entre os arquivos quando `VITE_API_URL` não está definida.
- [ ] Usar a mesma lista de bairros no filtro e no cadastro.
- [ ] Trocar os `alert()` por notificações (toasts) dentro da interface.
- [ ] Sincronizar filtros e página com a URL, para que uma busca possa ser compartilhada por link.
- [ ] Adicionar testes com Vitest e React Testing Library.
- [ ] Migrar para TypeScript.
- [ ] Deploy público com link de demonstração.

---

## Autor

Desenvolvido por **<seu nome>**.

<!-- Coloque aqui seus links: LinkedIn, GitHub, portfólio. -->
