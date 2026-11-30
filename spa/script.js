//================ DADOS DAS FERRAMENTAS ================

//guardei os dados das 4 ferramentas numa lista (array) de objetos.
//cada objeto { } é uma ferramenta, e cada "chave: valor" é uma informação dela.
//usei "const" porque a lista em si não vai ser trocada por outra.
//é o mesmo formato que vou usar no db.json da Fase 3, então lá eu só vou mudar DE ONDE os dados vêm
const ferramentas = [
    {
    id: 1,
    nome: 'ChatGPT',
    empresa:'OpenAI',
    categoria:'Texto',
    icone: 'bi-chat-dots',
    descricao:'Assistente de inteligência artificial que conversa com o usuário, responde perguntas, explica assuntos, resume documentos e ajuda na escrita.',
    melhorPara:'pesquisas, produção de textos, tirar dúvidas e organizar ideias.',
    gratuito: true,
    site:'https://chatgpt.com/'
    },
    {
    id: 2,
    nome: 'Gemini',
    empresa: 'Google',
    categoria: 'Texto',
    icone: 'bi-stars',
    descricao: 'Assistente de inteligência artificial do Google que interpreta perguntas, analisa informações e trabalha com diferentes tipos de conteúdo, como textos e imagens.',
    melhorPara: 'estudos, pesquisas e explicações de conteúdos.',
    gratuito: true,
    site:'https://gemini.google.com/' 
    },
    {
    id: 3,
    nome: 'GitHub Copilot',
    empresa: 'GitHub',
    categoria:'Código',
    icone: 'bi-github',
    descricao:'Ferramenta de inteligência artificial para programação, que sugere códigos, completa linhas, explica trechos e ajuda a encontrar erros.',
    melhorPara:'escrever código, aprender programação e identificar erros.',
    gratuito: true,
    site:'https://github.com/features/copilot'
    },
    {
    id: 4,
    nome: 'Claude',
    empresa:'Anthropic',
    categoria:'Código',
    icone: 'bi-terminal',
    descricao:'Assistente de inteligência artificial da Anthropic que compreende instruções, analisa documentos, explica conceitos e ajuda a escrever e revisar código.',
    melhorPara:'programação, análise de documentos e explicações detalhadas.',
    gratuito: true,
    site:'https://claude.ai/'
    }
]

//================ NAVEGAÇÃO ENTRE TELAS ================

//guardo em duas variáveis qual tela está aparecendo agora e qual apareceu antes.
//preciso disso para o botão "Voltar" saber para onde voltar.
//usei "let" porque esses valores vão mudar
let telaAnterior = 'tela-home'
let telaAtual = 'tela-home'

//essa função troca a tela visível. O destino é o id da tela que eu quero mostrar
function navegar(destino) {
    //pego todas as telas de uma vez pela classe "tela".
    //getElementsByClassName devolve uma coleção, e eu uso Array.from para transformar em array e poder usar o forEach
    let telas = document.getElementsByClassName('tela')

    //percorro cada tela e escondo todas: tiro "show" e coloco "collapse"
    Array.from(telas).forEach(tela => {
        tela.classList.remove('show')
        tela.classList.add('collapse')
    })

    //agora mostro só a tela de destino: tiro "collapse" e coloco "show"
    document.getElementById(destino).classList.remove('collapse')
    document.getElementById(destino).classList.add('show')

    //volto a página para o topo. Sem isso, se o usuário rolou a home até o fim no celular
    //e tocou num card, a tela nova apareceria já rolada para baixo
    window.scrollTo(0, 0)

    //atualizo o "histórico": a tela atual vira a anterior, e o destino vira a atual
    telaAnterior = telaAtual
    telaAtual = destino 
}

//essa função volta para a tela anterior, reaproveitando a função navegar
function voltar() {
    navegar(telaAnterior)
}

//================ DETALHES DA FERRAMENTA ================

//essa função descobre a cor do Bootstrap de cada categoria.
//assim eu não preciso escrever "primary" ou "success" em vários lugares
function corDaCategoria(categoria) {
    if(categoria === 'Texto') {
        return 'primary'
    }
    if (categoria === 'Código') {
        return 'success'
    }
    //se aparecer uma categoria que eu ainda não tratei, uso cinza
    return 'secondary'
}

//essa função mostra os detalhes de uma ferramenta. Recebe só o id (um número).
//no MN1 eu passava todos os dados no onclick, mas textos com apóstrofo quebravam o código.
//passando só o id, o onclick fica curto e os dados ficam todos aqui no JavaScript
function mostrarDetalhes(id) {

    //find percorre a lista e devolve a PRIMEIRA ferramenta cujo id é igual ao id recebido
    const f = ferramentas.find(ferramenta => ferramenta.id === id) 

    //descubro a cor da categoria dessa ferramenta (primary ou success)
    const cor = corDaCategoria(f.categoria)

    //monto o texto do plano gratuito. "? :" é um if de uma linha (operador ternário):
    //se f.gratuito for true, usa o primeiro valor (check verde + Sim); se for false, usa o segundo (X vermelho + Não)
    const plano = f.gratuito
        ? '<i class="bi bi-check-circle-fill text-success"></i> Sim'
        : '<i class="bi bi-x-circle-fill text-danger"></i> Não'

    //pego a área vazia que deixei preparada na tela de detalhes
    const detalhes = document.getElementById('detalhes-ferramenta')

    //preencho essa área com innerHTML. Uso crases (`) para escrever várias linhas
    //e ${ } para colocar o valor das variáveis no meio do HTML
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

    //depois de preencher, mostro a tela de detalhes
    navegar('tela-detalhes')
}