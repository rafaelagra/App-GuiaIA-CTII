//================ ENDEREÇO DA API ================

//guardei o endereço da minha API numa constante. Se um dia ele mudar,
//eu troco só aqui e não preciso procurar em todo o código.
//esse endereço só funciona com o json-server ligado (npx json-server api/db.json)
const API_URL = 'http://localhost:3000/ferramentas'

//================ NAVEGAÇÃO ENTRE TELAS (igual à Fase 2) ================
let telaAnterior = 'tela-lista'
let telaAtual = 'tela-lista'

//guardo a última categoria pedida, para o botão "Tente novamente" saber qual carregar de novo
let categoriaAtual = 'todos' 

function navegar(destino) {
    let telas = document.getElementsByClassName('tela')

    Array.from(telas).forEach(tela => {
        tela.classList.remove('show')
        tela.classList.add('collapse')
    })

    document.getElementById(destino).classList.remove('collapse')
    document.getElementById(destino).classList.add('show')

    window.scrollTo(0,0)

    telaAnterior = telaAtual
    telaAtual = destino
}

function voltar() {
    navegar(telaAnterior)
}

//essa função descobre a cor do Bootstrap de cada categoria.
//agora tem a categoria Imagem, que ganhou a cor vermelha (danger)
function corDaCategoria(categoria) {
    if(categoria === 'Texto') {
        return 'primary'
    }
    if(categoria === 'Código') {
        return 'success'
    }
    if(categoria === 'Imagem') {
        return 'danger'
    }
    return 'secondary'
}

//================ LISTA DE FERRAMENTAS VINDO DA API ================

//essa função busca na API as ferramentas de uma categoria (ou todas) e monta os cards.
//"async" avisa que dentro dela eu vou usar "await", ou seja, vou esperar a resposta da API
async function carregarPorCategoria(categoria) {

    const lista = document.getElementById('lista-ferramentas')
    const titulo = document.getElementById('titulo-lista')

    //guardo a categoria pedida, para poder tentar de novo se der erro
    categoriaAtual = categoria 

    //troco o título da tela. Se for 'todos' mostro "Guia IA", senão "Ferramentas de Texto", "Ferramentas de Código"...
    if(categoria === 'todos') {
        titulo.textContent = 'Guia IA'
    } else {
        titulo.textContent = 'Ferramentas de ' + categoria 
    }

    //mostro a tela da lista e um spinner do Bootstrap, porque a resposta da API demora um pouco.
    //o w-100 faz o aviso ocupar a largura inteira, em vez de ficar espremido numa coluna do grid
    navegar('tela-lista')
    lista.innerHTML = `
        <div class="w-100 text-center my-5">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-2">Carregando ferramentas...</p>
        </div>
    `
    //try/catch: tento buscar os dados; se qualquer coisa der errado (json-server desligado,
    //sem internet), o código pula direto para o catch, em vez de travar o app
    try {
        let response

        if(categoria === 'todos') {
           //GET http://localhost:3000/ferramentas -> devolve as 9 ferramentas
           response = await axios.get(API_URL) 
        } else {
            //GET http://localhost:3000/ferramentas?categoria=Texto -> devolve só as da categoria.
            //em vez de escrever o ?categoria=... na mão, passo em "params" e o Axios monta a URL,
            //já tratando o acento de "Código" (que na URL vira C%C3%B3digo)
            response = await axios.get(API_URL, { params: { categoria: categoria } })
        }

        //o Axios coloca o conteúdo da resposta (já convertido de JSON) em response.data
        const ferramentas = response.data 

        //limpo a vitrine (tiro o spinner) antes de colocar os cards
        lista.innerHTML = ''

        //para cada ferramenta que veio da API, crio uma coluna com um card dentro.
        //é o MESMO card da Fase 2, mas agora escrito uma vez só: os ${ } trocam os dados de cada ferramenta
        ferramentas.forEach(f => {
            const cor = corDaCategoria(f.categoria)

            const coluna = document.createElement('div')
            coluna.className = 'col'
            coluna.innerHTML = `
                <div class="card h-100 text-center" style="cursor: pointer" onclick="abrirDetalhes(${f.id})">
                    <div class="card-body">
                        <i class="bi ${f.icone} display-4 text-${cor}"></i>
                        <h5 class="card-title mt-3">${f.nome}</h5>
                        <p class="card-text text-muted mb-2">${f.empresa}</p>
                        <span class="badge text-bg-${cor}">${f.categoria}</span>
                    </div>
                </div>
            `

            //coloco a coluna pronta dentro da vitrine
            lista.appendChild(coluna)
        })
    } catch (error) {
        //se a requisição falhar, registro o erro no console (para eu investigar)
        //e mostro para o usuário um alerta vermelho com o botão "Tente novamente"
        console.error('Erro ao carregar ferramentas:', error)
        lista.innerHTML = `
            <div class="w-100">
                <div class="alert alert-danger text-center">
                    <p class="mb-2">Não foi possível carregar as ferramentas. Verifique se o json-server está ligado.</p>
                    <button class="btn btn-danger" onclick="carregarPorCategoria(categoriaAtual)">Tente novamente</button>
                </div>
            </div>
        `
    }
}

//================ DETALHES VINDO DA API ================

//essa função busca na API UMA ferramenta pelo id e mostra os detalhes
async function abrirDetalhes(id) {
    const detalhes = document.getElementById('detalhes-ferramenta')

    //primeiro mostro a tela e um aviso de carregamento
    navegar('tela-detalhes')
    detalhes.innerHTML = '<p class="text-center my-4">Carregando...</p>'

    try {
        //GET http://localhost:3000/ferramentas/5 -> devolve só a ferramenta de id 5
        const response = await axios.get(`${API_URL}/${id}`)
        const f = response.data 

        const cor = corDaCategoria(f.categoria)

        const plano = f.gratuito
            ? '<i class="bi bi-check-circle-fill text-success"></i> Sim'
            : '<i class="bi bi-x-circle-fill text-danger"></i> Não'

        detalhes.innerHTML = `
            <div class="row g-3 align-items-center">
                <div class="col-md-4 text-center">
                    <i class="bi ${f.icone} display-1 text-${cor}"></i>
                </div>
                <div class="col-md-8">
                    <h2>${f.nome}</h2>
                    <p class="text-muted mb-2">${f.empresa}</p>
                    <p><span class="badge text-bg-${cor}">${f.categoria}</span></p>
                    <p><strong>Descrição:</strong> ${f.descricao}</p>
                    <p><strong>Melhor para:</strong> ${f.melhorPara}</p>
                    <p><strong>Plano gratuito:</strong> ${plano}</p>
                    <a class="btn btn-dark" href="${f.site}" target="_blank" rel="noopener">
                        Visitar site <i class="bi bi-box-arrow-up-right"></i>
                    </a>
                </div>
            </div>
        `
    } catch (error) {
        console.error('Erro ao carregar detalhes:', error)
        detalhes.innerHTML = `
             <div class="alert alert-danger text-center m-0">
                <p class="mb-2">Não foi possível carregar esta ferramenta.</p>
                <button class="btn btn-danger" onclick="abrirDetalhes(${id})">Tente novamente</button>
            </div>
        `
    }
}

//quando o app abre, já busca todas as ferramentas na API
carregarPorCategoria('todos')

//================ PWA: REGISTRO DO SERVICE WORKER ================

//verifico se o navegador suporta service worker. Se suportar, registro o meu arquivo
//service-worker.js, e ele passa a funcionar em segundo plano, cuidando do cache
if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
}

//================ PWA: BOTÃO DE INSTALAÇÃO ================

//aqui guardo o "convite de instalação" que o navegador me entrega.
//começa vazio (null) porque o navegador só entrega quando o app pode ser instalado
let pedidoInstalacao = null

//o navegador dispara o evento "beforeinstallprompt" quando o app pode ser instalado
window.addEventListener('beforeinstallprompt', function (evento) {
    //impeço o navegador de mostrar a sugestão dele na hora,
    //porque quero que a instalação aconteça quando o usuário clicar no botão
    evento.preventDefault()

    //guardo o convite para usar depois, no clique
    pedidoInstalacao = evento

    //mostro o item "Instalar APP" no menu (tiro o collapse colocando o show)
    document.getElementById('installAppBt').classList.add('show')
}) 

//essa função roda quando o usuário clica em Instalar APP
function installApp() {
    //se eu tenho o convite guardado, abro a janela de instalação do navegador
    if(pedidoInstalacao) {
        pedidoInstalacao.prompt()
    }
}

//depois que o app é instalado, escondo o botão e descarto o convite, que só pode ser usado uma vez
window.addEventListener('appinstalled', function () {
    document.getElementById('installAppBt').classList.remove('show')
    pedidoInstalacao = null
})