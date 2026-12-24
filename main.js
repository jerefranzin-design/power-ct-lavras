{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5535991588328?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Power e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// a corrente corre pelas letras de novo com o mouse ou o toque
const lg=$(".topo__l"),t0=performance.now(),corre=()=>{if(performance.now()-t0<3400||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),1200)};lg.onpointerenter=corre;lg.onclick=corre;
// quadro de força
const ch=$$(".chave"),junta=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l.at(-1);
const conta=()=>{const on=ch.filter(c=>c.getAttribute("aria-pressed")=="true").map(c=>c.dataset.m),t=junta(on);$(".carga").style.setProperty("--n",on.length?.14+.86*on.length/ch.length:0);
$("[data-lig]").textContent=on.length==ch.length?"Força total: os oito treinos ligados.":on.length?"Ligado: "+t+".":"Tudo desligado. Ligue uma chave.";
liga($("[data-envia]"),on.length?`Olá! Vi o site da Power e quero saber sobre ${t}. Como funciona?`:"Olá! Vi o site da Power e quero saber como começar a treinar.")};
ch.forEach(c=>c.onclick=()=>{c.setAttribute("aria-pressed",c.getAttribute("aria-pressed")!="true");conta()});conta();
// horário de Lavras
const S=[5,22.5],H={0:[8,12],1:S,2:S,3:S,4:S,5:[5,21.5],6:[7,13]},D=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],f=h=>(h|0)+"h"+(h%1?"30":"");
let hoje=0,agora=0,sel=null;
const bateria=()=>{const d=sel??hoje,[a,z]=H[d],c=$("[data-cel]"),n=Math.ceil(z-a),k=d==hoje;$("[data-dia]").textContent=D[d]+(k?", hoje":"");$("[data-hh]").textContent=f(a)+" às "+f(z);
c.replaceChildren(...Array.from({length:n},(_,i)=>{const ini=a+i,fim=Math.min(z,ini+1),e=document.createElement("span"),q=k?Math.min(1,Math.max(0,(fim-Math.max(agora,ini))/(fim-ini))):1;e.className="cel";e.style.cssText=`--i:${i};--f:${fim-ini};--q:${q.toFixed(3)}`;e.append(document.createElement("i"));return e}));
$$(".dias button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d==d))};
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
hoje=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday);agora=+p.hour+p.minute/60;const[a,z]=H[hoje],on=agora>=a&&agora<z;
const e=on?"Aberta agora":"Fechada agora",s=on?`até as ${f(z)} de hoje`:agora<a?`abre hoje às ${f(a)}`:`abre amanhã às ${f(H[(hoje+1)%7][0])}`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;bateria()};
hora();setInterval(hora,6e4);$$(".dias button").forEach(b=>b.onclick=()=>{sel=+b.dataset.d;bateria()});
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,sobe=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(sobe)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
