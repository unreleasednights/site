(function(){
/* Si le navigateur garde une ancienne page, on charge la nouvelle (une seule fois par version). */
try{var mv=document.querySelector('meta[name="version"]');if(mv)fetch("/version.txt",{cache:"no-store"}).then(function(x){return x.ok?x.text():""}).then(function(v){v=v.trim();if(/^\d+$/.test(v)&&+v>+mv.content&&sessionStorage.getItem("version")!==v+location.pathname){sessionStorage.setItem("version",v+location.pathname);return fetch(location.href,{cache:"reload"}).then(function(){location.reload()})}}).catch(function(){})}catch(e){}
var j=new Date(),p=function(n){return String(n).padStart(2,"0")},auj=j.getFullYear()+"-"+p(j.getMonth()+1)+"-"+p(j.getDate());
document.querySelectorAll(".agenda").forEach(function(l){var max=+l.dataset.max||999,n=0;l.querySelectorAll("li").forEach(function(li){if(li.dataset.date<auj||n>=max)li.hidden=true;else n++});if(!n){l.hidden=true;var v=l.parentNode.querySelector("[data-vide]");if(v)v.hidden=false}});
document.querySelectorAll("[data-partage]").forEach(function(b){b.addEventListener("click",function(){var u=location.href.split("#")[0],t=document.title.split(" | ")[0];if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});return}
if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){var a=b.textContent;b.textContent="Lien copié";setTimeout(function(){b.textContent=a},2000)})}else prompt("Copie ce lien :",u)})});
var r=document.querySelector(".resultats"),q=document.getElementById("q");
if(r&&q){var d=[],n=function(s){return(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()};
var f=function(){var m=n(q.value).trim().split(/\s+/).filter(Boolean);r.textContent="";if(!m.length)return;var o=d.filter(function(a){return m.every(function(x){return a.n.indexOf(x)>-1})});
if(!o.length){var e=document.createElement("p");e.className="vide";e.textContent="Rien pour « "+q.value+" ». Essaie un seul mot, ou un nom d’artiste.";r.appendChild(e);return}
o.slice(0,40).forEach(function(a){var l=document.createElement("a"),h=document.createElement("h2"),i=document.createElement("p");l.href=a.u;h.textContent=a.t;i.className="meta";i.textContent=a.r+", "+a.d;l.append(h,i);r.appendChild(l)})};
fetch(r.dataset.index).then(function(x){return x.json()}).then(function(x){d=x;d.forEach(function(a){a.n=n(a.t+" "+a.r+" "+a.x)});q.value=new URLSearchParams(location.search).get("q")||"";f();q.focus()});
q.addEventListener("input",f);q.form.addEventListener("submit",function(e){e.preventDefault();f()})}
})();
