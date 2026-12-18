
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* toast */
var toastTimer;
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},3200)}

/* menu mobile */
var menuBtn=$("#menuBtn"),navLinks=$("#navLinks");
menuBtn.addEventListener("click",function(){
  var open=navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded",open);menuBtn.textContent=open?"✕":"☰";
});
$$("a",navLinks).forEach(function(a){a.addEventListener("click",function(){navLinks.classList.remove("open");menuBtn.textContent="☰";menuBtn.setAttribute("aria-expanded","false")})});

/* marquee */
var words=["Harmonização natural","Skinbooster","Bioestimulador de colágeno","Peeling renovador","Limpeza profunda","Contorno corporal"];
var track=$("#marquee");
track.innerHTML=words.concat(words).map(function(w){return "<span>"+w+"</span>"}).join("");

/* tratamentos */
var TREATMENTS=[
 {id:"harmonizacao",name:"Harmonização facial natural",cat:"facial",tag:"Facial · Assinatura",img:"assets/img-01-bb7b215ab716.jpg",alt:"Retrato de beleza natural",desc:"Equilíbrio de proporções e contorno com técnica conservadora, respeitando seus traços e sua expressão.",price:"R$ 1.490",time:"60 min"},
 {id:"skinbooster",name:"Skinbooster — hidratação profunda",cat:"facial",tag:"Facial · Glow",img:"assets/img-02-545b529a0a36.jpg",alt:"Tratamento facial hidratante em andamento",desc:"Hidratação de dentro para fora para pele mais viçosa, macia e luminosa, sem mudar seu rosto.",price:"R$ 690",time:"45 min"},
 {id:"peeling",name:"Peeling renovador",cat:"facial",tag:"Facial · Textura",img:"assets/img-04-0a9a6ad4f36d.jpg",alt:"Aplicação de produto facial por profissional",desc:"Renovação celular para suavizar textura, poros aparentes e manchas superficiais, com protocolo gradual.",price:"R$ 390",time:"50 min"},
 {id:"bioestimulador",name:"Bioestimulador de colágeno",cat:"tecnologia",tag:"Tecnologia · Firmeza",img:"assets/img-05-0a0d9606da9d.webp",alt:"Tecnologia estética em sala de atendimento",desc:"Estímulo à produção natural de colágeno para firmeza progressiva e aspecto descansado ao longo das semanas.",price:"R$ 1.890",time:"60 min"},
 {id:"limpeza",name:"Limpeza de pele premium",cat:"facial",tag:"Facial · Essencial",img:"assets/img-03-1e1f449b945e.png",alt:"Sala de atendimento da clínica",desc:"Limpeza profunda com extração cuidadosa, máscara calmante e orientação de rotina para casa.",price:"R$ 249",time:"75 min"},
 {id:"corporal",name:"Contorno corporal",cat:"corporal",tag:"Corporal · Medidas",img:"assets/img-02-545b529a0a36.jpg",alt:"Ambiente relaxante de tratamento corporal",desc:"Protocolo corporal personalizado para firmeza e contorno, combinado a hábitos e acompanhamento.",price:"R$ 590",time:"60 min / sessão"}
];
var grid=$("#treatGrid");
grid.innerHTML=TREATMENTS.map(function(t){
 return '<article class="card" data-cat="'+t.cat+'"><img src="'+t.img+'" alt="'+t.alt+'" loading="lazy">'
 +'<div class="card-body"><span class="tag">'+t.tag+'</span><h3>'+t.name+'</h3><p>'+t.desc+'</p>'
 +'<div class="card-meta"><div><small>a partir de</small><b>'+t.price+'</b></div><span>⏱ '+t.time+'</span></div>'
 +'<button type="button" class="btn ghost" data-pick="'+t.id+'">Quero este tratamento</button></div></article>';
}).join("");

$$(".filters button").forEach(function(btn){
 btn.addEventListener("click",function(){
  $$(".filters button").forEach(function(b){b.setAttribute("aria-pressed","false")});
  btn.setAttribute("aria-pressed","true");
  var f=btn.getAttribute("data-filter"),visible=0;
  $$(".card",grid).forEach(function(c){
    var show=f==="todos"||c.getAttribute("data-cat")===f;
    c.hidden=!show;if(show)visible++;
  });
  toast(visible+" tratamento(s) exibido(s).");
 });
});

/* select de tratamentos */
var fTreat=$("#fTreat");
fTreat.innerHTML='<option value="">Selecione…</option>'+TREATMENTS.map(function(t){return '<option value="'+t.id+'">'+t.name+'</option>'}).join("")
 +'<option value="avaliacao">Ainda não sei — quero uma avaliação</option>';
function treatmentName(id){
 if(id==="avaliacao")return "Avaliação inicial (ainda não sei o tratamento)";
 var t=TREATMENTS.filter(function(x){return x.id===id})[0];
 return t?t.name:id;
}
function pickTreatment(id,scroll){
 fTreat.value=id;clearErr("fTreat","eTreat");
 if(scroll!==false){document.getElementById("agendar").scrollIntoView({behavior:"smooth"})}
 toast("Tratamento selecionado: "+treatmentName(id));
}
grid.addEventListener("click",function(e){
 var b=e.target.closest("[data-pick]");if(b)pickTreatment(b.getAttribute("data-pick"));
});

/* ---------- QUIZ ---------- */
var QUESTIONS=[
 {q:"Qual é o seu objetivo principal hoje?",hint:"Escolha o que mais incomoda ou o que você mais quer melhorar.",options:[
   {label:"Pele mais luminosa e hidratada",sub:"Viço, maciez e aspecto descansado",scores:{skinbooster:3,limpeza:1,peeling:1}},
   {label:"Suavizar linhas e recuperar firmeza",sub:"Aspecto mais jovem, sem exagero",scores:{bioestimulador:3,harmonizacao:1}},
   {label:"Equilibrar traços e contorno do rosto",sub:"Proporção e harmonia facial",scores:{harmonizacao:3,bioestimulador:1}},
   {label:"Melhorar textura, poros ou manchas",sub:"Pele mais uniforme e lisinha",scores:{peeling:3,limpeza:2}},
   {label:"Cuidar do corpo e do contorno",sub:"Firmeza e medidas",scores:{corporal:4}}
 ]},
 {q:"Como você descreve sua pele hoje?",hint:"Isso ajuda a calibrar a intensidade do protocolo.",options:[
   {label:"Sensível, reage com facilidade",sub:"Prefiro abordagens suaves",scores:{skinbooster:2,limpeza:1}},
   {label:"Normal a mista, sem grandes queixas",sub:"Quero manter e prevenir",scores:{limpeza:2,peeling:1,skinbooster:1}},
   {label:"Oleosa, com poros aparentes",sub:"Textura é minha maior queixa",scores:{peeling:2,limpeza:2}},
   {label:"Seca ou opaca, sem viço",sub:"Parece cansada mesmo descansando",scores:{skinbooster:3,peeling:1}}
 ]},
 {q:"Quanto tempo de recuperação você aceita?",hint:"Alguns protocolos pedem alguns dias de cuidados extras.",options:[
   {label:"Quero voltar à rotina no mesmo dia",sub:"Zero downtime, por favor",scores:{limpeza:3,skinbooster:2}},
   {label:"Aceito 2–3 dias de cuidados",sub:"Um leve vermelhinho não me incomoda",scores:{peeling:2,skinbooster:1,harmonizacao:1}},
   {label:"Aceito até uma semana",sub:"Priorizo o resultado de longo prazo",scores:{bioestimulador:3,harmonizacao:2,corporal:1}}
 ]},
 {q:"Você tem algum prazo ou evento em vista?",hint:"Assim sugerimos algo compatível com o seu calendário.",options:[
   {label:"Evento em até 2 semanas",sub:"Preciso de algo rápido e seguro",scores:{limpeza:2,skinbooster:2}},
   {label:"Evento em 1–3 meses",sub:"Dá tempo de um protocolo completo",scores:{peeling:2,bioestimulador:2,corporal:2}},
   {label:"Sem prazo — é um cuidado contínuo",sub:"Quero construir resultado com calma",scores:{bioestimulador:2,harmonizacao:2,corporal:1}}
 ]}
];
var REASONS={
 harmonizacao:["Seu objetivo pede equilíbrio de proporções, não mudança de identidade.","A técnica conservadora permite ajustar aos poucos, em etapas.","A avaliação presencial define pontos e quantidades com segurança."],
 skinbooster:["Sua pele pede hidratação profunda para recuperar viço e maciez.","É um protocolo de recuperação rápida, ideal para a rotina corrida.","O efeito é de pele saudável — sem alterar seus traços."],
 peeling:["A renovação celular ataca diretamente textura, poros e manchas superficiais.","O protocolo gradual respeita a sensibilidade da sua pele.","Combina bem com uma rotina de cuidados em casa orientada pela equipe."],
 bioestimulador:["Firmeza de verdade vem do colágeno que seu corpo produz.","O resultado é progressivo e natural ao longo das semanas.","Ideal para quem pensa em longo prazo, não em efeito imediato."],
 limpeza:["É o primeiro passo perfeito: pele limpa responde melhor a tudo.","Recuperação imediata — você volta à rotina no mesmo dia.","Na sessão, você já recebe orientação de rotina para casa."],
 corporal:["Seu foco é contorno e firmeza corporal, com protocolo sob medida.","O acompanhamento próximo ajuda a manter a constância.","Combinamos tecnologia e hábitos para um plano realista."]
};
var quiz={step:0,answers:[null,null,null,null],done:false};
var quizBox=$("#quizBox");

function renderQuiz(){
 if(quiz.done){renderResult();return}
 var q=QUESTIONS[quiz.step],sel=quiz.answers[quiz.step];
 var pct=Math.round((quiz.step)/QUESTIONS.length*100);
 quizBox.innerHTML=
  '<div class="progress-row"><span>Pergunta '+(quiz.step+1)+' de '+QUESTIONS.length+'</span><span>'+pct+'%</span></div>'
 +'<div class="progress" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div>'
 +'<p class="quiz-q">'+q.q+'</p><p class="quiz-hint">'+q.hint+'</p>'
 +'<div class="options" role="radiogroup" aria-label="'+q.q+'">'
 +q.options.map(function(o,i){
    return '<button type="button" class="option" role="radio" aria-checked="'+(sel===i)+'" data-opt="'+i+'"><span>'+o.label+'<small>'+o.sub+'</small></span><span class="dot" aria-hidden="true"></span></button>';
   }).join("")
 +'</div><p class="quiz-error" id="quizError" role="alert"></p>'
 +'<div class="quiz-nav">'
 +'<button type="button" class="btn ghost" id="quizBack" '+(quiz.step===0?"disabled":"")+'>← Voltar</button>'
 +'<button type="button" class="btn light" id="quizNext">'+(quiz.step===QUESTIONS.length-1?"Ver minha sugestão ✦":"Continuar →")+'</button>'
 +'</div>';
 $$(".option",quizBox).forEach(function(b){
   b.addEventListener("click",function(){
     quiz.answers[quiz.step]=parseInt(b.getAttribute("data-opt"),10);
     $$(".option",quizBox).forEach(function(x){x.setAttribute("aria-checked","false")});
     b.setAttribute("aria-checked","true");
     $("#quizError").textContent="";
   });
 });
 $("#quizBack").addEventListener("click",function(){if(quiz.step>0){quiz.step--;renderQuiz()}});
 $("#quizNext").addEventListener("click",function(){
   if(quiz.answers[quiz.step]===null){
     $("#quizError").textContent="Escolha uma opção para continuar.";
     return;
   }
   if(quiz.step<QUESTIONS.length-1){quiz.step++;renderQuiz()}
   else{quiz.done=true;renderQuiz();quizBox.scrollIntoView({behavior:"smooth",block:"center"})}
 });
}
function computeResult(){
 var scores={};
 quiz.answers.forEach(function(a,qi){
   var s=QUESTIONS[qi].options[a].scores;
   Object.keys(s).forEach(function(k){scores[k]=(scores[k]||0)+s[k]});
 });
 var best=null,bestScore=-1;
 TREATMENTS.forEach(function(t){if((scores[t.id]||0)>bestScore){bestScore=scores[t.id]||0;best=t}});
 return best;
}
function renderResult(){
 var t=computeResult();
 var summary=quiz.answers.map(function(a,qi){
   return "<div><b>"+QUESTIONS[qi].q+"</b><br>"+QUESTIONS[qi].options[a].label+"</div>";
 }).join('<div style="height:10px"></div>');
 quizBox.innerHTML=
  '<span class="result-badge">Sua sugestão inicial</span>'
 +'<p class="quiz-q" style="margin-top:18px">'+t.name+'</p>'
 +'<p class="quiz-hint">'+t.desc+'</p>'
 +'<ul class="result-list">'+REASONS[t.id].map(function(r){return "<li>"+r+"</li>"}).join("")+'</ul>'
 +'<p style="color:#cdbda6">Investimento ilustrativo a partir de <b style="color:var(--cream)">'+t.price+'</b> · sessão de '+t.time+'. A indicação final é confirmada na avaliação presencial.</p>'
 +'<div class="quiz-nav" style="flex-wrap:wrap">'
 +'<button type="button" class="btn ghost" id="quizRestart">↺ Refazer avaliação</button>'
 +'<button type="button" class="btn light" id="quizBook">Agendar este tratamento →</button>'
 +'</div>'
 +'<div class="answers-summary"><b style="font-size:1rem">Suas respostas</b><div style="height:12px"></div>'+summary+'</div>';
 $("#quizRestart").addEventListener("click",function(){quiz={step:0,answers:[null,null,null,null],done:false};renderQuiz()});
 $("#quizBook").addEventListener("click",function(){
   pickTreatment(t.id);
   var notes=$("#fNotes");
   if(!notes.value)notes.value="Fiz a avaliação rápida no site e a sugestão foi: "+t.name+".";
 });
}
renderQuiz();

/* ---------- antes/depois ilustrativo ---------- */
var range=$("#compareRange"),afterWrap=$("#afterWrap"),divider=$("#divider"),handle=$("#handle"),compare=$("#compare");
function syncCompare(){
 var v=range.value;
 afterWrap.style.width=v+"%";
 divider.style.left=v+"%";handle.style.left=v+"%";
 var img=$("img",afterWrap);img.style.width=compare.clientWidth+"px";
}
range.addEventListener("input",syncCompare);
window.addEventListener("resize",syncCompare);
syncCompare();

/* ---------- depoimentos ---------- */
var TESTIS=[
 {text:"“Eu tinha medo de ficar com o rosto artificial. A avaliação foi tão cuidadosa que saí segura — e o resultado ficou exatamente como eu queria: eu, só que descansada.”",name:"Mariana S.",meta:"Harmonização natural · depoimento fictício"},
 {text:"“O plano foi apresentado com valores e etapas antes de qualquer procedimento. Sem pressão, sem surpresa. Minha pele nunca esteve tão viçosa.”",name:"Fernanda L.",meta:"Skinbooster · depoimento fictício"},
 {text:"“Agendei pelo WhatsApp em dois minutos, fui atendida no horário e recebi todas as orientações de pós-cuidado por mensagem. Experiência impecável.”",name:"Camila R.",meta:"Peeling renovador · depoimento fictício"}
];
var ti=0,timer;
var dots=$("#testiDots");
dots.innerHTML=TESTIS.map(function(_,i){return '<button type="button" data-dot="'+i+'" aria-label="Ir para depoimento '+(i+1)+'"><i></i></button>'}).join("");
function showTesti(i){
 ti=(i+TESTIS.length)%TESTIS.length;
 $("#testiText").textContent=TESTIS[ti].text;
 $("#testiName").textContent=TESTIS[ti].name;
 $("#testiMeta").textContent=TESTIS[ti].meta;
 $$("button",dots).forEach(function(d,j){d.setAttribute("aria-current",j===ti?"true":"false")});
}
function autoTesti(){clearInterval(timer);timer=setInterval(function(){showTesti(ti+1)},7000)}
$("#testiPrev").addEventListener("click",function(){showTesti(ti-1);autoTesti()});
$("#testiNext").addEventListener("click",function(){showTesti(ti+1);autoTesti()});
dots.addEventListener("click",function(e){var b=e.target.closest("[data-dot]");if(b){showTesti(parseInt(b.getAttribute("data-dot"),10));autoTesti()}});
showTesti(0);autoTesti();

/* ---------- FAQ ---------- */
var FAQS=[
 ["A primeira avaliação é gratuita?","Na Lumea (clínica fictícia deste exemplo), a primeira conversa de avaliação não tem custo nem compromisso. Nela entendemos seu objetivo e apresentamos o plano completo, com valores, para você decidir com calma."],
 ["Os resultados ficam naturais?","Esse é o princípio da casa: realçar, nunca transformar. Trabalhamos com técnica conservadora e etapas graduais, e você participa de cada decisão antes do procedimento."],
 ["Preciso de quantas sessões?","Depende do tratamento e da sua pele. Alguns protocolos são de sessão única; outros, como bioestimulador e contorno corporal, funcionam em ciclos. Isso é definido na avaliação, sem venda casada."],
 ["Como funciona o agendamento?","Você monta a mensagem nesta página (ou chama direto no WhatsApp), escolhe data e período, e a equipe confirma o horário. Reagendamentos são gratuitos com 24h de antecedência."],
 ["Quais formas de pagamento são aceitas?","Pix, cartão de crédito (com parcelamento nos protocolos) e transferência. As condições exatas são apresentadas junto ao plano, antes de qualquer compromisso."],
 ["Existe alguma contraindicação?","Alguns procedimentos não são indicados para gestantes, lactantes ou pessoas com certas condições de pele e saúde. Por isso a avaliação individual é obrigatória antes de qualquer indicação."]
];
$("#faqList").innerHTML=FAQS.map(function(f,i){
 return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="false" aria-controls="faqA'+i+'"><span>'+f[0]+'</span><span class="plus" aria-hidden="true">+</span></button>'
 +'<div class="faq-a" id="faqA'+i+'"><p>'+f[1]+'</p></div></div>';
}).join("");
$$(".faq-item").forEach(function(item){
 var btn=$(".faq-q",item),panel=$(".faq-a",item);
 btn.addEventListener("click",function(){
   var open=item.classList.contains("open");
   $$(".faq-item.open").forEach(function(o){o.classList.remove("open");$(".faq-a",o).style.maxHeight="0";$(".faq-q",o).setAttribute("aria-expanded","false")});
   if(!open){item.classList.add("open");panel.style.maxHeight=panel.scrollHeight+"px";btn.setAttribute("aria-expanded","true")}
 });
});

/* ---------- formulário ---------- */
var form=$("#bookForm");
var fDate=$("#fDate");
var today=new Date();today.setHours(0,0,0,0);
fDate.min=today.toISOString().slice(0,10);

function setErr(inputId,errId,bad){
 var inp=document.getElementById(inputId),err=document.getElementById(errId);
 if(inp)inp.classList.toggle("invalid",bad);
 if(err)err.classList.toggle("show",bad);
 return !bad;
}
function clearErr(inputId,errId){setErr(inputId,errId,false)}
["fName","fPhone","fTreat","fDate","fPeriod"].forEach(function(id){
 document.getElementById(id).addEventListener("input",function(){clearErr(id,"e"+id.slice(1))});
 document.getElementById(id).addEventListener("change",function(){clearErr(id,"e"+id.slice(1))});
});
$("#fPhone").addEventListener("input",function(e){
 var d=e.target.value.replace(/\D/g,"").slice(0,11),out=d;
 if(d.length>2)out="("+d.slice(0,2)+") "+d.slice(2);
 if(d.length>7)out="("+d.slice(0,2)+") "+d.slice(2,d.length===11?7:6)+"-"+d.slice(d.length===11?7:6);
 e.target.value=out;
});
$("#fConsent").addEventListener("change",function(){clearErr(null,"eConsent")});

form.addEventListener("submit",function(e){
 e.preventDefault();
 var name=$("#fName").value.trim();
 var digits=$("#fPhone").value.replace(/\D/g,"");
 var treat=fTreat.value,period=$("#fPeriod").value,notes=$("#fNotes").value.trim();
 var dateVal=fDate.value;
 var dateOk=false,dateLabel="";
 if(dateVal){
   var parts=dateVal.split("-"),d=new Date(+parts[0],+parts[1]-1,+parts[2]);
   dateOk=d>=today;
   dateLabel=d.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
 }
 var ok=true;
 ok=setErr("fName","eName",name.length<2)&&ok;
 ok=setErr("fPhone","ePhone",!(digits.length===10||digits.length===11))&&ok;
 ok=setErr("fTreat","eTreat",!treat)&&ok;
 ok=setErr("fDate","eDate",!dateOk)&&ok;
 ok=setErr("fPeriod","ePeriod",!period)&&ok;
 ok=setErr(null,"eConsent",!$("#fConsent").checked)&&ok;
 if(!ok){
   $("#msgPreview").classList.remove("show");
   $("#formSuccess").classList.remove("show");
   toast("Confira os campos destacados e tente de novo.");
   var firstBad=$(".invalid",form)||$("#fConsent");
   firstBad.focus({preventScroll:false});
   return;
 }
 var msg="Olá, Lumea! Sou "+name+" e gostaria de agendar uma avaliação.\n\n"
   +"• Tratamento de interesse: "+treatmentName(treat)+"\n"
   +"• Data preferida: "+dateLabel+"\n"
   +"• Período: "+period+"\n"
   +"• Meu WhatsApp: "+$("#fPhone").value
   +(notes?"\n• Observações: "+notes:"")
   +"\n\nPodem confirmar a disponibilidade? Obrigado(a)!";
 $("#msgText").textContent=msg;
 $("#msgPreview").classList.add("show");
 $("#formSuccess").classList.add("show");
 $("#msgPreview").scrollIntoView({behavior:"smooth",block:"center"});
 toast("Mensagem de agendamento gerada ✓");
});
$("#copyBtn").addEventListener("click",function(){
 var text=$("#msgText").textContent;
 function done(){toast("Mensagem copiada! É só colar no WhatsApp ✓")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(text).then(done,function(){fallback()});
 }else fallback();
 function fallback(){
   var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
   ta.select();try{document.execCommand("copy");done()}catch(err){toast("Não foi possível copiar automaticamente — selecione o texto acima.")}
   document.body.removeChild(ta);
 }
});
})();
