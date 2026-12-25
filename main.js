(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],W="https://wa.me/5532999562235?text=",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-wa]").forEach(a=>{a.href=W+encodeURIComponent("Olá! Vim pelo site da Academia Roma e quero começar a treinar.");a.target="_blank";a.rel="noopener"});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const cam=$(".cam");const rola=()=>{const c=cam.getBoundingClientRect();nav.classList.toggle("on",scrollY>40);$(".wa").classList.toggle("off",scrollY<innerHeight*.7||(c.top<innerHeight*.6&&c.bottom>innerHeight*.5))};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.2});$$("[data-v]:not(.viva)").forEach(e=>io.observe(e));
// caminhos
const LEG={casa:"Da porta de casa à porta da Roma.",trabalho:"Uma esquina depois da outra, e o dia fica para trás.",faculdade:"Da aula direto para o treino.",sofa:"É o caminho mais enrolado. O primeiro passo é levantar."},DE={casa:"Vou sair de casa",trabalho:"Vou direto do trabalho",faculdade:"Vou direto da faculdade",sofa:"Vou levantar do sofá"},TR={musculacao:"musculação",bike:"bike indoor",danca:"dança"};
let de="",tr="musculacao",raf=0;const palco=$(".palco");
const msg=()=>{$("[data-envia]").href=W+encodeURIComponent("Olá! Vim pelo site da Academia Roma. "+(de?DE[de]+" e quero fazer ":"Quero fazer ")+TR[tr]+". Como faço para começar?")};
const a=$("[data-envia]");a.target="_blank";a.rel="noopener";msg();
const vai=k=>{de=k;cancelAnimationFrame(raf);palco.classList.remove("chegou");$$(".ori").forEach(b=>b.setAttribute("aria-pressed",b.dataset.o==k));$("[data-leg]").textContent=LEG[k];msg();
$$(".viva").forEach(g=>{g.classList.toggle("sel",g.dataset.v==k);g.classList.remove("ok");g.style.setProperty("--o",1)});
const pistas=$$(`.viva[data-v=${k}]`).map(g=>{const p=$(".rua",g);return{g,p,n:p.getTotalLength(),c:$(".corredor",g.parentNode)}}),T=k=="sofa"?2600:1700;let t0=0;
const em=x=>pistas.forEach(({g,p,n,c})=>{g.style.setProperty("--o",1-x);const q=p.getPointAtLength(n*x);c.setAttribute("transform",`translate(${q.x} ${q.y})`);c.classList.toggle("sel",x<1)});
const fim=()=>{pistas.forEach(({g})=>g.classList.add("ok"));palco.classList.add("chegou")};
if(calmo){em(1);fim();return}
const passo=t=>{t0||=t;const u=Math.min(1,(t-t0)/T),x=u<.5?2*u*u:1-2*(1-u)*(1-u);em(x);u<1?raf=requestAnimationFrame(passo):fim()};raf=requestAnimationFrame(passo)};
$$(".ori").forEach(b=>b.onclick=()=>vai(b.dataset.o));
$$("[data-t]").forEach(b=>b.onclick=()=>{tr=b.dataset.t;$$("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x==b));msg()});
// horário
const S=[[5,22]],H=[[[8,12]],S,S,S,S,S,[[7,12],[15,18]]],N=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],R=n=>{let r="";for(const[v,s]of[[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])while(n>=v){r+=s;n-=v}return r};
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+p.minute/60}};
let dia=agora().d;
const pinta=()=>{const n=agora();$$("[data-d]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d==dia));$$("[data-h]").forEach(s=>{const h=+s.dataset.h;s.classList.toggle("ab",H[dia].some(([a,z])=>h>=a&&h<z));s.classList.toggle("ja",dia==n.d&&h==Math.floor(n.h))});
$("[data-rom]").textContent=H[dia].map(([a,z])=>`Das ${R(a)} às ${R(z)}`).join(" e ").replace(/ e Das/," e das")+".";$("[data-ara]").textContent="Ou seja, "+H[dia].map(([a,z])=>`${a}h às ${z}h`).join(" e ")+"."};
const estado=()=>{const{d,h}=agora(),b=H[d].find(([a,z])=>h>=a&&h<z),q=H[d].find(([a])=>h<a),f=b?`Hoje até ${b[1]}h`:q?`Abre hoje às ${q[0]}h`:`Abre amanhã às ${H[(d+1)%7][0][0]}h`;
$("[data-est]").textContent=b?"Aberta agora":"Fechada agora";$("[data-status]").textContent=f;$("[data-status2]").textContent=b?`Aberta agora, até ${b[1]}h`:`Fechada agora. ${f}`;$$(".luz").forEach(l=>l.classList.toggle("on",!!b));pinta()};
$$("[data-d]").forEach(b=>b.onclick=()=>{dia=+b.dataset.d;pinta()});$$("[data-h]").forEach(s=>s.onclick=()=>s.classList.toggle("vira"));
estado();setInterval(estado,3e4);
})();
