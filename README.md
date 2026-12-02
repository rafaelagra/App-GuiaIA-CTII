# 🤖 Guia IA — Mão na Massa 2

Catálogo de ferramentas de inteligência artificial organizadas por finalidade
(**Texto**, **Código** e **Imagem**), com explicações em português, para ajudar
estudantes e iniciantes a escolher a ferramenta certa para cada tarefa.

Projeto desenvolvido na disciplina **Programação para Dispositivos Móveis** do curso
**Técnico em Informática para Internet — IFSC**.

## 🎥 Vídeo de apresentação

LINK_DO_VIDEO

## 🌐 Acesse online (GitHub Pages)

| Fase | Link |
|------|------|
| 1. Bootstrap | https://rafaelagra.github.io/App-GuiaIA-CTII/bootstrap/ |
| 2. SPA | https://rafaelagra.github.io/App-GuiaIA-CTII/spa/ |
| 3. Web Services | https://rafaelagra.github.io/App-GuiaIA-CTII/ws/ |
| 4. PWA | https://rafaelagra.github.io/App-GuiaIA-CTII/pwa/ |

> ⚠️ **Sobre as fases 3 e 4:** elas buscam os dados no json-server, que roda no próprio
> computador (`http://localhost:3000`). Pelo link, o app abre normalmente, mas os cards só
> aparecem se o json-server estiver ligado na máquina de quem está acessando (veja
> "Como executar"). Sem ele, o app mostra o aviso "Não foi possível carregar as ferramentas".
> As fases 1 e 2 funcionam direto pelo link.

## 📱 Funcionalidades

- Lista das 9 ferramentas de IA em cards, com ícone, empresa e categoria
- Filtro por categoria no menu: Texto, Código e Imagem
- Tela de detalhes: descrição, para que serve, se tem plano gratuito e link para o site
- Tela Sobre com as informações do projeto
- Layout responsivo (celular e computador), com menu hambúrguer no celular
- Instalável como aplicativo (PWA), com botão "Instalar APP"
- Funciona offline com os dados já visitados

## 🛠️ Evolução do projeto (4 fases)

Cada fase está em uma pasta separada, para mostrar a evolução do app:

| Fase | Pasta | O que foi feito |
|------|-------|-----------------|
| 1 | `bootstrap/` | Layout com Bootstrap 5 em várias páginas HTML (MPA) |
| 2 | `spa/` | Transformação em SPA: uma página só, com a troca de telas feita por JavaScript |
| 3 | `ws/` | Os dados passam a vir de uma API (json-server), consumida com Axios |
| 4 | `pwa/` | App instalável e com funcionamento offline (manifest + service worker) |

## 💻 Tecnologias

- HTML5, CSS3 e JavaScript
- Bootstrap 5.3 e Bootstrap Icons
- Axios (requisições HTTP)
- json-server (API REST local)
- Web App Manifest e Service Worker (PWA)

## 📁 Estrutura de pastas

```
App-GuiaIA-CTII/
├── api/
│   └── db.json            → banco de dados da API (9 ferramentas)
├── bootstrap/             → Fase 1: 8 páginas HTML
├── spa/                   → Fase 2: index.html + script.js
├── ws/                    → Fase 3: index.html + script.js com Axios
├── pwa/                   → Fase 4
│   ├── imagens/           → ícones 192x192 e 512x512 do app
│   ├── index.html
│   ├── manifest.json
│   ├── script.js
│   └── service-worker.js
└── README.md
```

## ▶️ Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 22.12 ou mais nova (para o json-server)
- [VS Code](https://code.visualstudio.com/) com a extensão **Live Server**

### Passo a passo
1. Clone o repositório:
   ```bash
   git clone https://github.com/rafaelagra/App-GuiaIA-CTII.git
   ```
2. Abra a pasta do projeto no VS Code.
3. **Fases 3 e 4:** ligue a API em um terminal, na pasta do projeto:
   ```bash
   npx json-server@1.0.0-beta.15 api/db.json
   ```
   A API fica disponível em `http://localhost:3000/ferramentas`. Deixe esse terminal aberto.
4. Clique com o botão direito em um `index.html` e escolha **Open with Live Server**:
   - Fase 1: `http://127.0.0.1:5500/bootstrap/index.html`
   - Fase 2: `http://127.0.0.1:5500/spa/index.html`
   - Fase 3: `http://127.0.0.1:5500/ws/index.html`
   - Fase 4: `http://127.0.0.1:5500/pwa/index.html`

## 🔌 Rotas da API usadas

| Rota | O que devolve |
|------|---------------|
| `GET /ferramentas` | todas as ferramentas |
| `GET /ferramentas?categoria=Texto` | só as ferramentas de uma categoria |
| `GET /ferramentas/1` | uma ferramenta pelo id |

## 📲 Como funciona o PWA

- O `manifest.json` define o nome, as cores e os ícones do app instalado.
- O `service-worker.js` guarda os arquivos do app em cache na instalação.
- Arquivos do app (HTML, JS, CSS, ícones): estratégia **cache primeiro**, que abre rápido e funciona offline.
- Dados da API: estratégia **rede primeiro**. Online, busca os dados novos e guarda uma cópia; offline, entrega a última cópia guardada.
- Para testar offline: abra as categorias online, depois use **F12 → Network → Offline** e recarregue.

## 👤 Autor

**Rafael Agra** — Técnico em Informática para Internet, IFSC
Atividade **Mão na Massa 2** — Programação para Dispositivos Móveis