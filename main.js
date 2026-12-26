(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],W="https://wa.me/5532999562235?text=",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-wa]").forEach(a=>{a.href=W+encodeURIComponent("Olá! Vim pelo site da Academia Roma e quero começar a treinar.");a.target="_blank";a.rel="noopener"});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{nav.classList.toggle("on",scrollY>40);$(".wa").classList.toggle("off",scrollY<innerHeight*.7)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.2});$$("[data-v]:not(.viva)").forEach(e=>io.observe(e));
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
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
