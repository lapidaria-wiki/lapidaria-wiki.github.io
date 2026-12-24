(function(){
'use strict';
var d=document,R=d.body.dataset.r||'',L=window.LAP||[],$=function(s,e){return(e||d).querySelector(s)},$$=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add('js');
function norm(s){return s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')}
function el(t,x,c){var e=d.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function finde(q){q=norm(q.trim());if(!q)return[];return L.map(function(a){var n=norm(a[1]),p=n===q?0:n.indexOf(q)===0?1:n.indexOf(q)>0?2:norm(a[4]).indexOf(q)>=0?3:norm(a[2]).indexOf(q)>=0?4:9;return[p,a]}).filter(function(x){return x[0]<9}).sort(function(a,b){return a[0]-b[0]||a[1][1].localeCompare(b[1][1],'de')}).map(function(x){return x[1]})}
// Bilder, die nicht laden
function fehlt(i){if(i.src.indexOf('https://thumb.wikimedia.org/')===0){i.src=i.src.replace('//thumb.','//upload.');return}if(i.dataset.feld){var f=el('i','','feld '+i.dataset.feld);i.replaceWith(f)}else if(i.closest('.fern'))i.closest('figure').hidden=true}
d.addEventListener('error',function(e){if(e.target.tagName==='IMG')fehlt(e.target)},true);$$('img').forEach(function(i){if(i.complete&&i.getAttribute('src')&&!i.naturalWidth)fehlt(i)});
// Menü
var m=$('.menue'),nav=$('#nav');m.addEventListener('click',function(){m.setAttribute('aria-expanded',nav.classList.toggle('auf'))});
// Suche
var q=$('#q'),v=$('#vorschlag'),akt=-1;
function zu(){v.hidden=true;akt=-1;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant')}
q.addEventListener('input',function(){var t=finde(q.value).slice(0,7);v.textContent='';akt=-1;if(!t.length)return zu();t.forEach(function(a,i){var l=el('li'),k=el('a');l.id='v'+i;l.setAttribute('role','option');k.href=R+'wiki/'+a[0]+'/';k.tabIndex=-1;k.append(el('b',a[1]),el('small',a[2]));l.append(k);v.append(l)});v.hidden=false;q.setAttribute('aria-expanded','true')});
q.addEventListener('keydown',function(e){var o=$$('li',v);if(e.key==='Escape')return zu();if(v.hidden||(e.key!=='ArrowDown'&&e.key!=='ArrowUp')){if(e.key==='Enter'&&akt>=0&&!v.hidden){e.preventDefault();location.href=$('a',o[akt]).href}return}e.preventDefault();akt=(akt+(e.key==='ArrowDown'?1:-1)+o.length)%o.length;o.forEach(function(x,i){x.setAttribute('aria-selected',i===akt)});q.setAttribute('aria-activedescendant','v'+akt);o[akt].scrollIntoView({block:'nearest'})});
d.addEventListener('click',function(e){if(!e.target.closest('.suche'))zu()});
$('.suche').addEventListener('submit',function(e){var t=finde(q.value);if(!q.value.trim())e.preventDefault();else if(t[0]&&norm(t[0][1])===norm(q.value.trim())){e.preventDefault();location.href=R+'wiki/'+t[0][0]+'/'}});
var P=new URLSearchParams(location.search),tr=$('#treffer');
if(tr&&P.get('q')){var w=P.get('q'),t=finde(w);q.value=w;tr.textContent='';if(t.length){tr.append(el('p',t.length+(t.length===1?' Treffer':' Treffer')+' für „'+w+'“'));var u=el('ul','','treffer');t.forEach(function(a){var l=el('li'),k=el('a',a[1]);k.href=R+'wiki/'+a[0]+'/';l.append(k,el('div',a[2]));u.append(l)});tr.append(u)}else{tr.append(el('p','Für „'+w+'“ gibt es keinen Artikel. Prüfe die Schreibweise oder sieh in der Übersicht nach.'));var k=el('a','Alle Artikel ansehen');k.href=R+'alle/';tr.append(k)}}
var ft=$('#ft');if(ft&&P.get('t')){ft.textContent=P.get('t');d.title=P.get('t')+' – Lapidaria'}
$$('[data-zufall]').forEach(function(a){a.addEventListener('click',function(e){if(!L.length)return;e.preventDefault();var o=L.filter(function(x){return x[3]!=='grund'});location.href=R+'wiki/'+o[Math.floor(Math.random()*o.length)][0]+'/'})});
// Inhaltsverzeichnis
var td=$('.toc details');if(td){if(matchMedia('(max-width:68rem)').matches)td.open=false;
var hs=$$('.text h2[id]'),mk=function(){var c=null;hs.forEach(function(h){if(h.getBoundingClientRect().top<140)c=h.id});$$('.toc a').forEach(function(a){a.classList.toggle('da',a.getAttribute('href')==='#'+c)})};addEventListener('scroll',mk,{passive:true});mk()}
// Linien
var c=$('.chronik');if(c){var li=$$('.linien li',c),le=$('.leser',c),pi=$$('.pin',c),n=0,bl=el('div','','blaettern'),z=el('button','Frühere Linie'),f=el('button','Spätere Linie');z.type=f.type='button';bl.append(z,f);le.after(bl);
var zeig=function(i){n=(i+li.length)%li.length;le.textContent='';le.append($('.jahr',li[n]).cloneNode(true));Array.prototype.forEach.call($('div',li[n]).children,function(x){le.append(x.cloneNode(true))});pi.forEach(function(p,j){p.setAttribute('aria-pressed',j===n)})};
pi.forEach(function(p,i){p.addEventListener('click',function(){zeig(i)})});z.addEventListener('click',function(){zeig(n-1)});f.addEventListener('click',function(){zeig(n+1)});zeig(0);
var la=$('.lampe',c);la.addEventListener('click',function(){var a=c.classList.toggle('an');la.setAttribute('aria-pressed',a);$('span',la).textContent=a?'UV-Licht ausschalten':'UV-Licht einschalten'})}
// Großansicht
var gr=$$('a.gross');if(gr.length&&window.HTMLDialogElement){var dl=el('dialog','','licht'),im=el('img'),bt=el('p'),x=el('button');x.type='button';x.setAttribute('aria-label','Schließen');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';dl.append(im,bt,x);d.body.append(dl);
gr.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var g=$('img',a);im.src=a.href;im.alt=g.alt;im.style.background=/foto|bilder|wikimedia/.test(a.href)||a.classList.contains('dunkel')?'none':'#fff';bt.textContent=g.alt;dl.showModal()})});dl.addEventListener('click',function(e){if(e.target!==im)dl.close()})}
// Tabelle
var so=$('.sort');if(so){var tb=so.tBodies[0];$$('thead th',so).forEach(function(th,i){$('button',th).addEventListener('click',function(){var ab=th.getAttribute('aria-sort')==='ascending';$$('thead th',so).forEach(function(o){o.removeAttribute('aria-sort')});th.setAttribute('aria-sort',ab?'descending':'ascending');var r=$$('tr',tb);r.sort(function(a,b){var p=a.cells[i],s=b.cells[i],y=p.dataset.w?p.dataset.w-s.dataset.w:p.textContent.localeCompare(s.textContent,'de');return ab?-y:y});r.forEach(function(e){tb.append(e)})})});
$('#filter').addEventListener('input',function(){var s=norm(this.value.trim()),k=0;$$('tr',tb).forEach(function(r){var j=norm(r.cells[0].textContent+' '+r.cells[4].textContent).indexOf(s)>=0;r.hidden=!j;k+=j});$('#leer').hidden=k>0})}
// Staub
function staub(){if($('.staub'))return;var e=el('p','Dogpiss-Staub nachgewiesen. Bitte Fenster öffnen.','meldung');e.setAttribute('role','status');d.body.append(e);var cv=el('canvas','','staub');d.body.append(cv);setTimeout(function(){e.remove();cv.remove()},6000);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var g=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,p=[],t0=performance.now();for(var i=0;i<170;i++)p.push([Math.random()*W,-Math.random()*H*.9,Math.random()*2+.7,Math.random()*6]);
(function z(t){if(!cv.isConnected)return;var s=(t-t0)/1000;g.clearRect(0,0,W,H);g.globalAlpha=Math.max(0,Math.min(1,6-s));p.forEach(function(o){var y=o[1]+s*H*.32*(.6+o[2]/3),x=o[0]+Math.sin(s*1.4+o[3])*18;g.fillStyle=Math.sin(s*5+o[3])>.3?'#f3cf45':'#b98a14';g.beginPath();g.arc(x,y,o[2],0,7);g.fill()});requestAnimationFrame(z)})(t0)}
var buf='';d.addEventListener('keydown',function(e){if(e.key.length===1){buf=(buf+e.key.toLowerCase()).slice(-7);if(buf==='dogpiss')staub()}});
var ta=0,tz;$$('.stand,.text h1').forEach(function(e){e.addEventListener('click',function(){ta++;clearTimeout(tz);tz=setTimeout(function(){ta=0},900);if(ta>=5){ta=0;staub()}})});
q.addEventListener('input',function(){if(norm(q.value)==='dogpiss')staub()});
})();
