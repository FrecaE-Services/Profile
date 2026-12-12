(function(){
"use strict";
var WA="256758099887",NAME="Adamz Watches";
var items=[{"id":"chenxi","n":"Chenxi Classic Watches","b":"Chenxi","c":["men"],"files":["01-1","01-2"],"p":100000,"specs":["Men's","Rubber band","Analog","Waterproof"],"note":"Waterproof business and casual watch."},{"id":"cartier-men","n":"Cartier Men's Watch","b":"Cartier","c":["men"],"files":["02-1","02-2","02-3"],"p":100000,"specs":["Men's","Stainless steel","Quartz","Analog"],"note":"Stainless and non-fading. Business, sport and casual style."},{"id":"cartier-women","n":"Cartier Watches","b":"Cartier","c":["women"],"files":["03-1","03-2","03-3"],"p":95000,"specs":["Women's","Stainless steel","Analog"],"note":"Stainless steel and non-fading."},{"id":"armani-ladies","n":"Emporio Armani Ladies Watches","b":"Emporio Armani","c":["women"],"files":["04-1","04-2","04-3","04-4","04-5","04-6"],"p":100000,"specs":["Women's","Stainless steel","Analog"],"note":"Non-fading and non-irritating. Choose your colour on WhatsApp."},{"id":"casio-digital","n":"Casio Digital Watches","b":"Casio","c":["men","women","digital"],"files":["05-1","05-2","05-3","05-4"],"p":62000,"specs":["Unisex","Digital","Polyurethane band","Waterproof","Alarm"],"note":"Waterproof digital watches with alarm."}];
var CATS=[["all","All"],["men","Men"],["women","Women"],["digital","Digital & Sport"]];
var WAICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0 12 12 0 0 0 1.6 17.9L0 24l6.3-1.6A12 12 0 1 0 20.5 3.5zM12 21.9a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 1 1 12 21.9zm5.4-7.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5a.6.6 0 0 0 0-.5c-.1-.1-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.8 3.8 0 0 0-1.2 2.8 6.5 6.5 0 0 0 1.4 3.5 14.8 14.8 0 0 0 5.7 5c2.1.9 2.9.8 3.4.7a2.9 2.9 0 0 0 1.9-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z"/></svg>';
var $=function(i){return document.getElementById(i)};
var state={cat:"all",q:"",sort:"def"};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function norm(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function ugx(n){return "UGX "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function link(it){
  var t=it.p==null?"Hello "+NAME+", what is the price of the "+it.n+"? Is it available?":"Hello "+NAME+", I'd like to order the "+it.n+" ("+ugx(it.p)+"). Is it available?";
  return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
items.forEach(function(it,i){it.idx=i;it.key=norm(it.n+" "+it.b+" "+it.specs.join(" ")+" "+(it.note||"")+" "+(it.c.indexOf("men")>-1?"mens gents male":"")+" "+(it.c.indexOf("women")>-1?"womens ladies female":""))});
function match(it){
  if(state.cat!=="all"&&it.c.indexOf(state.cat)<0)return false;
  if(state.q){var parts=norm(state.q).split(/\s+/).filter(Boolean);for(var i=0;i<parts.length;i++)if(it.key.indexOf(parts[i])<0)return false}
  return true}
function card(it){
  var n=it.files.length;
  var imgs=it.files.map(function(f,j){return '<img src="images/'+f+'.webp" width="720" height="900" '+(j?'loading="lazy" ':'')+'decoding="async" alt="'+esc(it.n)+' photo '+(j+1)+'">'}).join("");
  var dots=n>1?'<div class="dots">'+it.files.map(function(_,j){return '<i'+(j?'':' class="on"')+'></i>'}).join("")+'</div><span class="pc">'+n+' photos · swipe</span>':"";
  var pt=it.p==null?null:ugx(it.p);
  return '<article class="card" data-i="'+it.idx+'"><div class="ph"><span class="tag">'+esc(it.b)+'</span><div class="slides">'+imgs+'</div>'+dots+'</div><div class="bd"><p class="brandline">'+esc(it.b)+' · Brand new</p><h3>'+esc(it.n)+'</h3><div class="specs">'+it.specs.map(function(s){return '<span>'+esc(s)+'</span>'}).join("")+'</div>'+(it.note?'<p class="note">'+esc(it.note)+'</p>':"")+'<p class="price'+(pt?"":" ask")+'">'+(pt?esc(pt):"Ask for price")+'</p><a class="order" target="_blank" rel="noopener" href="'+link(it)+'">'+WAICON+(pt?"Order on WhatsApp":"Ask on WhatsApp")+'</a></div></article>'}
function render(){
  var list=items.filter(match);
  if(state.sort!=="def"){list=list.slice().sort(function(a,b){var x=a.p,y=b.p;if(x==null&&y==null)return a.idx-b.idx;if(x==null)return 1;if(y==null)return -1;return state.sort==="lo"?x-y:y-x})}
  $("grid").innerHTML=list.map(card).join("");
  $("empty").hidden=list.length>0;
  $("emptyWa").href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hello "+NAME+", do you have "+(state.q||"a watch")+"?");
  $("count").textContent=list.length+(list.length===1?" watch":" watches")}
function chips(){
  $("chips").innerHTML=CATS.map(function(c){var n=c[0]==="all"?items.length:items.filter(function(i){return i.c.indexOf(c[0])>-1}).length;
    return '<button type="button" role="tab" class="chip" data-c="'+c[0]+'" aria-selected="'+(c[0]===state.cat)+'">'+c[1]+'<small>'+n+'</small></button>'}).join("")}
$("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;state.cat=b.dataset.c;chips();render()});
$("q").addEventListener("input",function(e){state.q=e.target.value.trim();render()});
$("sort").addEventListener("change",function(e){state.sort=e.target.value;render()});
$("grid").addEventListener("scroll",function(e){
  var s=e.target;if(!s.classList||!s.classList.contains("slides"))return;
  var k=Math.round(s.scrollLeft/s.clientWidth),d=s.parentNode.querySelectorAll(".dots i");
  for(var i=0;i<d.length;i++)d[i].className=i===k?"on":""},true);
chips();render();
})();
