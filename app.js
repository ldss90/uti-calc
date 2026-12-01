(function(){
var AV="1",KAV='uti-aviso',KW='uti-peso',AVISO="<h2>Aviso</h2><p>Material de apoio ao estudo e à consulta rápida, feito para internos em estágio na UTI, <b>sob supervisão médica</b>.</p><ul><li>Não substitui a prescrição médica, o protocolo da instituição, a bula nem a orientação da farmácia.</li><li>Confira dose, diluição e vazão antes de qualquer administração. Erros de digitação ou de cálculo são possíveis, e as fontes podem ter sido atualizadas.</li><li>As diluições marcadas como padrão seguem a padronização local e podem mudar.</li><li>A decisão e a responsabilidade pela conduta são de quem prescreve e de quem administra.</li></ul><p>Os cálculos rodam só neste aparelho: nada do que você digita é enviado.</p>",ASS="<footer class=\"app-sig\" style=\"display:flex;align-items:center;gap:10px;margin:2rem auto 1rem;max-width:1100px;padding:0 16px;opacity:.55;font-family:Georgia,serif;font-size:13px;color:currentColor\"><span style=\"flex:1;border-top:.5px solid currentColor\"></span><span><i>ex officina</i> <span style=\"font-variant:small-caps;letter-spacing:.18em\">LDSS</span></span><span style=\"flex:1;border-top:.5px solid currentColor\"></span></footer>";
var page=document.body.getAttribute('data-page')||'';
function lido(){try{return localStorage.getItem(KAV)===AV}catch(e){return false}}
function marcar(){try{localStorage.setItem(KAV,AV)}catch(e){}}
var nav=document.createElement('nav');nav.className='app-nav';
[['./','Início','home'],['infusoes.html','Infusões','infusoes'],['eletrolitos.html','Eletrólitos','eletrolitos']].forEach(function(l){
 var a=document.createElement('a');a.href=l[0];a.textContent=l[1];if(l[2]===page)a.setAttribute('aria-current','page');nav.appendChild(a)});
var bAv=document.createElement('button');bAv.type='button';bAv.textContent='Aviso';bAv.onclick=modal;nav.appendChild(bAv);
document.body.insertBefore(nav,document.body.firstChild);
document.body.insertAdjacentHTML('beforeend',ASS);
function modal(){var o=document.createElement('div');o.className='app-modal';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML='<div class="app-box">'+AVISO+'<button type="button" class="app-ok">Li e entendi</button></div>';
 var b=o.querySelector('.app-ok');b.onclick=function(){marcar();o.remove();document.documentElement.style.overflow=''};
 document.body.appendChild(o);document.documentElement.style.overflow='hidden';b.focus()}
var slot=document.getElementById('app-aviso');
if(slot){slot.innerHTML=AVISO+'<button type="button" class="app-ok"></button>';var bt=slot.querySelector('.app-ok');
 function rot(){bt.textContent=lido()?'Aviso lido':'Li e entendi'}rot();bt.onclick=function(){marcar();rot()}}
else if(!lido())modal();
var w=document.querySelector('#w,#kg');
if(w){var s=null;try{s=localStorage.getItem(KW)}catch(e){}
 if(s){w.value=s;w.dispatchEvent(new Event('input',{bubbles:true}))}
 w.addEventListener('input',function(){var v=parseFloat(String(w.value).replace(',','.'));if(v>0){try{localStorage.setItem(KW,String(v))}catch(e){}}})}
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
