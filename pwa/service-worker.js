//================ VERSÃO DO CACHE ================

//dou um nome com versão ao meu cache. Se eu mudar algum arquivo do app,
//aumento a versão (v2, v3...) para os usuários receberem os arquivos novos:
//o navegador cria um cache novo e o evento "activate" apaga o antigo
const version = 2 
const cachename = 'guia-ia-cache-v' + version 

//endereço da minha API (json-server). Os pedidos para ela são tratados de um jeito diferente, mais abaixo
const API ='http://localhost:3000'

//================ ARQUIVOS GUARDADOS NA INSTALAÇÃO ================

//lista de arquivos que eu guardo no cache logo na instalação do service worker.
//usei caminhos relativos (./) para funcionar no Live Server e no GitHub Pages.
//também coloquei os arquivos das CDNs (Bootstrap, Bootstrap Icons e Axios),
//porque sem eles o app abriria offline sem estilo e sem conseguir rodar o Axios
const arquivos = [
    './',
    './index.html',
    './script.js',
    './manifest.json',
    './imagens/icone192.png',
    './imagens/icone512.png',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js',
    'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css',
    //o CSS dos ícones carrega este arquivo de fonte, que é onde os desenhos dos ícones estão de verdade
    'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/fonts/bootstrap-icons.woff2?dd67030699838ea613ee6dbda90effa6',
    'https://cdn.jsdelivr.net/npm/axios@1.7.9/dist/axios.min.js'
]

//================ INSTALAÇÃO ================

//quando o navegador instala o service worker, abro o cache e guardo todos os arquivos da lista.
//waitUntil diz ao navegador: "só termine a instalação depois que o cache estiver pronto"
self.addEventListener('install', function (event) {
    //ativo este service worker na hora, sem esperar as abas antigas do app fecharem
    self.skipWaiting()
    event.waitUntil(
        caches.open(cachename).then(function (cache) {
            return cache.addAll(arquivos)
        })
    )
})

//================ ATIVAÇÃO ================

//roda quando este service worker novo assume o lugar do antigo.
//apago todos os caches que não têm o nome da versão atual, para não sobrar arquivo velho
self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (nomes) {
            return Promise.all(
                nomes
                    .filter(function (nome) { return nome !== cachename })
                    .map(function (nome) { return caches.delete(nome) })
            ).then(function () {
                //assumo o controle das páginas já abertas, para o app funcionar offline já na primeira visita
                return self.clients.claim()
            })
        })
    )
})

//================ EXECUÇÃO: CADA PEDIDO DO APP PASSA POR AQUI ================
self.addEventListener('fetch', function (event) {

    //1) PEDIDOS PARA A API (dados das ferramentas): estratégia "rede primeiro".
    //tento buscar na API para ter os dados mais novos. Se der certo, guardo uma cópia no cache.
    //se falhar (offline ou json-server desligado), entrego a última cópia guardada
    if(event.request.url.startsWith(API)) {
        event.respondWith(
            fetch(event.request).then(function (response) {
                if(response.ok) {
                    //clone() porque a resposta só pode ser lida uma vez: uma cópia vai para o cache e a outra para o app
                    let responseClone = response.clone()
                    caches.open(cachename).then(function (cache) {
                        cache.put(event.request, responseClone)
                    })
                }
                return response 
            }).catch(function () {
                return caches.match(event.request)
            })
        )
        //o return encerra aqui, para o pedido da API não cair na regra de baixo
        return 
    }

    //2) TODO O RESTO (HTML, JS, CSS, ícones, fontes): estratégia "cache primeiro", igual ao MN1.
    //procuro no cache; se achar, entrego na hora (rápido e funciona offline).
    //se não achar, busco na internet e guardo uma cópia para a próxima vez 
    event.respondWith(
        caches.match(event.request).then(function (response) {
            if(response !== undefined) {
                return response 
            }

            return fetch(event.request).then(function (response) {
                //só guardo no cache se a resposta for de sucesso (status 200 a 299),
                //para nunca guardar uma página de erro
                if(response.ok) {
                    let responseClone = response.clone()
                    caches.open(cachename).then(function (cache) {
                        cache.put(event.request, responseClone)
                    })
                }
                return response
            }).catch(function () {
                //sem cache e sem internet: entrego a página principal guardada
                return caches.match('./index.html')
            })
        })
    )
})