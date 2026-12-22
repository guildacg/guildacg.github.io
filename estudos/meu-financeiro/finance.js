const en=location.search.includes('lang=en'),t=(a,b)=>en?b:a,lang=t('pt','en'),home='../../index.html?lang='+lang+'#projetos',app='../../projetos/Meu_Financeiro.html?lang='+lang
const $=q=>document.querySelector(q)
document.documentElement.lang=t('pt-BR','en')
const nav=t(['Projeto','Fluxo mensal','Galeria','Desenvolvimento'],['Project','Monthly flow','Gallery','Development'])
const media=[
['painel.png','Painel mensal','Monthly dashboard'],
['telefone.png','Visão no celular','Mobile overview'],
['../../assets/portfolio/finance.webp','Primeiro acesso • Sem lançamentos','First visit • No entries'],
['editor.png','Cadastro de uma despesa mensal','Recording a monthly expense'],
['mes.png','Receitas, despesas e vencimentos','Income, expenses and due dates'],
['categorias.png','Despesas por categoria','Expenses by category'],
['plano.png','Projeção de seis meses','Six-month forecast'],
['calc.png','Minicalculadora','Mini calculator'],
['dados.png','Exportação e restauração','Export and restore']]
const openApp='<a class="cta" href="'+app+'">'+t('Abrir aplicativo','Open app')+' <span>→</span></a>'
const note=t('Aplicativo em português • Dados salvos neste navegador','App in Portuguese • Data stored in this browser')
const steps=[
[t('Escolher o mês','Pick a month'),t('As setas e o seletor de data definem o período. O resumo separa receitas previstas, despesas totais, contas a pagar e saldo previsto.','Arrows and a date selector set the period. The summary separates expected income, total expenses, unpaid bills and the projected balance.')],
[t('Registrar e classificar','Record and categorise'),t('Cada lançamento tem descrição, tipo, valor e categoria. O vencimento é opcional. É possível indicar recorrência e marcar o que já foi pago ou recebido.','Each entry has a description, type, amount and category. A due date is optional. Entries can repeat and be marked as paid or received.')],
[t('Conferir pendências','Review outstanding bills'),t('Os filtros mostram contas a pagar, pagamentos e receitas. A barra de progresso acompanha a quitação. A divisão por categoria inclui despesas pagas e pendentes.','Filters show unpaid bills, payments and income. A progress bar tracks payments. The category breakdown includes paid and outstanding expenses.')]]
const title=i=>media[i][en?2:1],fig=i=>'<figure><button class="photo" data-i="'+i+'"><img loading="lazy" src="'+media[i][0]+'" alt="'+title(i)+'"><span>⤢</span></button><figcaption>'+title(i)+'</figcaption></figure>'
const heading=(n,p,e)=>'<small>'+n+' &nbsp; / &nbsp; '+t(p,e)+'</small>'
const group=(...ids)=>'<div class="tiles">'+ids.map(fig).join('')+'</div>'
document.body.innerHTML=`
<header><a class="brand" href="${home}"><img width="30" src="../../logo.svg" alt="">Guilda CG</a><nav>${nav.map((x,i)=>'<a href="#s'+i+'">'+x+'</a>').join('')}</nav><div class="languages"><a class="${en?'':'active'}" href="?lang=pt">PT</a><a class="${en?'active':''}" href="?lang=en">EN</a></div><a class="back" href="${home}">← ${t('Projetos','Projects')}</a><button id="menu" aria-label="Menu" aria-expanded="false">☰</button></header>
<main>
<div class="hero"><article><small>${t('Projeto','Project')} 08 / 08 &nbsp; · &nbsp; ${t('Design de serviços','Service design')}</small>
<h1><svg width="52" viewBox="0 0 56 56" aria-hidden="true"><rect width="56" height="56" fill="#103e39" rx="14"/><path fill="#96e6c2" fill-rule="evenodd" d="M28 7 49 28 28 49 7 28ZM28 14 14 28 28 42 42 28ZM28 19 37 28 28 37 19 28Z"/></svg>Meu Financeiro</h1>
<h2>${t('Clareza em um mês.','One month at a glance.')}</h2>
<p>${t('Quanto vai entrar? O que ainda falta pagar? Um painel mensal reúne os lançamentos e mostra o saldo previsto depois de todas as despesas.','What’s coming in? What still needs paying? A monthly dashboard brings entries together and shows the projected balance after all expenses.')}</p>
<div class="actions">${openApp}<a href="#s0">${t('Ver estudo','Case study')} ↓</a></div><div class="note">${note}</div></article>
<div class="visual"><button data-i="0" class="screen"><img src="painel.png" alt="${title(0)}"></button><button data-i="1" class="phone"><img src="telefone.png" alt="${title(1)}"></button><span>${t('Demonstração com dados fictícios','Illustrative data only')}</span></div></div>
<section id="s0"><div class="pair"><article>${heading('01','O problema','The problem')}<h2>${t('O que falta pagar?','What’s still due?')}</h2>
<p>${t('Uma conta já paga e outra que vence amanhã entram no custo do mês. Só uma delas ainda exige ação. O desafio de design é deixar essa diferença visível sem obrigar a pessoa a refazer as contas.','A bill already paid and one due tomorrow both count towards the month’s expenses. Only one still needs action. The design challenge is to make that distinction visible without making people redo the maths.')}</p>
<p>${t('O serviço começa com o mês vazio. Os registros alimentam o painel e a conferência de pagamentos. No mês seguinte, é possível copiar lançamentos do anterior ou gerar os recorrentes.','The service starts with an empty month. Entries feed the dashboard and payment review. Next month, users can copy previous entries or generate recurring ones.')}</p></article>${fig(2)}</div></section>
<section id="s1">${heading('02','Arquitetura da informação','Information architecture')}<h2>${t('Do mês ao detalhe','From month to detail')}</h2>
<div class="steps">${steps.map(([h,p],i)=>'<article><b>0'+(i+1)+'</b><h3>'+h+'</h3><p>'+p+'</p></article>').join('')}</div>
<div class="example"><article><small>${t('Dezembro de 2026 · Exemplo fictício','December 2026 · Fictional example')}</small><h3>${t('Duas contas em aberto','Two outstanding bills')}</h3>
<p>${t('Aluguel e mercado já foram pagos. Restam R$ 250 de transporte e R$ 120 de internet. Os R$ 370 pendentes já fazem parte das despesas totais.','Rent and groceries are paid. Transport of R$ 250 and internet of R$ 120 are outstanding. This R$ 370 is already included in total expenses.')}</p></article>
<dl>${[t('Receitas previstas','Expected income'),t('Despesas totais','Total expenses'),t('Das quais a pagar','Of which outstanding'),t('Saldo previsto','Projected balance')].map((v,i)=>'<div><dt>'+v+'</dt><dd>'+['+ R$ 4.800,00','− R$ 2.200,00','R$ 370,00','R$ 2.600,00'][i]+'</dd></div>').join('')}</dl></div></section>
<section id="s2">${heading('03','Galeria da interface','Interface gallery')}<h2>${t('Por dentro do aplicativo','Inside the app')}</h2>
<p>${t('Selecione uma tarefa para ver a tela correspondente. Amplie a imagem para ler os detalhes.','Select a task to see the corresponding screen. Enlarge the image for details. Screens are in Portuguese.')}</p>
<div class="gallery"><div class="list">${media.map((m,i)=>'<button data-tab="'+i+'">'+title(i)+' <span>›</span></button>').join('')}</div><div class="preview" aria-live="polite"></div></div>
<div class="tools">${[
[t('Seis meses à frente','Six months ahead'),t('A projeção combina recorrências do mês aberto e lançamentos futuros já cadastrados. Uma recorrência já presente no destino não é somada de novo. Ao gerar os registros, eles entram como pendentes.','The forecast combines recurring entries from the current month with existing future entries, counting each series once per month. Generated entries start as pending.')],
[t('Da conta ao lançamento','From calculation to entry'),t('A minicalculadora faz as quatro operações e calcula porcentagens. No exemplo, 10% de R$ 1.200 resultam em R$ 120. O resultado pode ser usado em um lançamento.','The mini calculator handles four basic operations and percentages. Here, 10% of R$ 1,200 equals R$ 120. The result can be used in an entry.')],
[t('Arquivos e transferência','Files and transfer'),t('O CSV exporta todos os meses. Para transferir os dados, use o backup JSON. Restaurar esse arquivo substitui os registros atuais após confirmação. Não há importação de CSV.','CSV exports all months. Use a JSON backup to transfer data. Restoring this file replaces the current records after confirmation. CSV import is unavailable.')]].map(([h,p],i)=>'<article><h3>'+h+'</h3><p>'+p+'</p><button data-i="'+(6+i)+'">'+t('Ver tela','View screen')+' ⤢</button></article>').join('')}</div></section>
<section id="s3"><div class="pair"><article>${heading('04','Desenvolvimento','Development')}<h2>${t('Prototipagem com IA','Prototyping with AI')}</h2>
<p>${t('A Guilda CG usou linguagem natural e modelos de linguagem para prototipar o software. A relação entre forma e função aparece no painel, que leva do resumo mensal à ação de marcar uma conta como paga.','Guilda CG used natural language and large language models to prototype the software. The dashboard connects form and function by taking users from a monthly overview to marking a specific bill as paid.')}</p>
<strong>${t('Interface e desenvolvimento','Interface and development')} · Guilda CG</strong></article><article class="access"><h3>${t('Antes de abrir','Before you open the app')}</h3><p>${note}. ${t('Não há integração bancária nem sincronização automática. Limpar os dados do navegador pode apagar os lançamentos. As telas fictícias deste estudo não são carregadas no aplicativo.','There is no bank connection or automatic sync. Clearing browser data can remove entries. The fictional records in this case study are not loaded into the app.')}</p>${openApp}</article></div></section>
</main><footer><a href="${home}">← Guilda CG</a><a href="#">${t('Voltar ao topo','Back to top')} ↑</a></footer>
<dialog aria-label="${nav[2]}"><button id="close" aria-label="${t('Fechar','Close')}">×</button><div id="viewport"><img id="big" alt=""></div><div class="bar"><button id="prev" aria-label="${t('Anterior','Previous')}">←</button><span id="caption"></span><button id="next" aria-label="${t('Próxima','Next')}">→</button></div></dialog>`
const d=$('dialog'),big=$('#big')
let pos=0
function show(i){pos=(i+media.length)%media.length;d.className='';big.className='';big.src=media[pos][0];big.alt=title(pos);$('#caption').textContent=(pos+1)+' / '+media.length+' · '+title(pos);if(!d.open)d.showModal()}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);$('#close').onclick=()=>d.close()
big.onclick=()=>big.classList.toggle('zoom')
document.onclick=e=>{const target=e.target.closest('[data-i]');if(target)show(+target.dataset.i);const nav=$('nav');nav.classList.toggle('open',e.target.id==='menu'&&!nav.classList.contains('open'));$('#menu').setAttribute('aria-expanded',nav.classList.contains('open'))}
document.onkeydown=e=>{if(d.open&&!d.className&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))}
document.querySelectorAll('.languages a').forEach(a=>a.onclick=()=>a.href=a.search+location.hash)

function tab(i){document.querySelectorAll('[data-tab]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));$('.preview').innerHTML=fig(i);const active=$('[aria-pressed=true]'),list=$('.list');list.scrollLeft+=active.getBoundingClientRect().left-list.getBoundingClientRect().left+(active.offsetWidth-list.clientWidth)/2}
document.querySelectorAll('[data-tab]').forEach((el,i)=>el.onclick=()=>tab(i))
tab(4);window.addEventListener("load",()=>{if(!document.querySelector(".list [aria-pressed=true]:focus")){const chosen=$(".list [aria-pressed=true]");tab(+chosen.dataset.tab)}})
