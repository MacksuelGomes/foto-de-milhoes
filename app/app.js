const KEY='foto-de-milhoes-v2';
let s;
try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){s=null}
if(!s||typeof s!=='object')s={modules:[],days:[],checks:[],records:[]};
s.modules=s.modules||[];s.days=s.days||[];s.checks=s.checks||[];s.records=s.records||[];
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){localStorage.setItem(KEY,JSON.stringify(s));renderProgress()}

const DIAGRAMS={
grade:{cap:'Grade 3×3: olhos e ponto principal sobre as linhas, horizonte reto.',svg:'<svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="Grade dos terços"><rect x="10" y="10" width="200" height="200" fill="#f7f3e6" stroke="#0b1f3a" stroke-width="3"/><path d="M76 10v200M143 10v200M10 76h200M10 143h200" stroke="#c9a227" stroke-width="2"/><circle cx="143" cy="76" r="16" fill="#0b1f3a"/><text x="143" y="52" text-anchor="middle" font-size="13" fill="#0b1f3a">assunto</text></svg>'},
janela:{cap:'Janela à esquerda, assunto a 45°, papel branco rebatendo a sombra à direita.',svg:'<svg width="300" height="190" viewBox="0 0 300 190" role="img" aria-label="Esquema de luz de janela"><rect x="10" y="25" width="46" height="120" fill="#ffe9a8" stroke="#c9a227" stroke-width="3"/><text x="33" y="165" text-anchor="middle" font-size="13">janela</text><path d="M60 45 L140 80M60 85 L140 95M60 125 L140 110" stroke="#c9a227" stroke-width="3"/><circle cx="165" cy="95" r="26" fill="#0b1f3a"/><text x="165" y="145" text-anchor="middle" font-size="13">assunto 45°</text><rect x="240" y="45" width="14" height="100" fill="#fff" stroke="#999" stroke-width="2"/><text x="247" y="165" text-anchor="middle" font-size="13">papel branco</text><path d="M238 80 L196 90M238 115 L196 105" stroke="#bbb" stroke-width="2" stroke-dasharray="5 4"/></svg>'},
tercos:{cap:'Assunto fora do centro morto, espaço na direção do olhar.',svg:'<svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="Regra dos terços"><rect x="10" y="10" width="200" height="200" fill="#fff" stroke="#0b1f3a" stroke-width="3"/><path d="M76 10v200M143 10v200M10 76h200M10 143h200" stroke="#ddd" stroke-width="2"/><circle cx="76" cy="76" r="20" fill="#c9a227"/><path d="M100 76h80" stroke="#0b1f3a" stroke-width="3" marker-end="url(#a)"/><defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L7 3L0 6z" fill="#0b1f3a"/></marker></defs><text x="140" y="62" font-size="13">espaço do olhar</text></svg>'},
angulos:{cap:'As 6 fotos: frente, 45°, detalhe, escala, uso e variações.',svg:'<svg width="300" height="130" viewBox="0 0 300 130" role="img" aria-label="Ângulos de produto"><g font-size="13" text-anchor="middle"><rect x="8" y="20" width="40" height="64" fill="#f7f3e6" stroke="#0b1f3a"/><text x="28" y="104">frente</text><rect x="58" y="20" width="40" height="64" fill="#f7f3e6" stroke="#0b1f3a" transform="skewY(-8)"/><text x="78" y="104">45°</text><circle cx="128" cy="52" r="30" fill="none" stroke="#c9a227" stroke-width="4"/><text x="128" y="104">detalhe</text><rect x="168" y="34" width="22" height="50" fill="#0b1f3a"/><rect x="196" y="52" width="10" height="32" fill="#c9a227"/><text x="188" y="104">escala</text><rect x="228" y="20" width="62" height="64" fill="#f7f3e6" stroke="#0b1f3a"/><circle cx="259" cy="52" r="16" fill="#c9a227"/><text x="259" y="104">em uso</text></g></svg>'},
retrato:{cap:'Corpo a 45°, queixo levemente para frente, câmera na altura dos olhos.',svg:'<svg width="220" height="200" viewBox="0 0 220 200" role="img" aria-label="Pose de retrato"><circle cx="110" cy="55" r="30" fill="#f2c9a0" stroke="#0b1f3a" stroke-width="2"/><path d="M70 190 Q80 105 110 92 Q150 105 158 190Z" fill="#0b1f3a"/><path d="M30 55h42" stroke="#c9a227" stroke-width="4"/><text x="30" y="40" font-size="13">luz</text><text x="150" y="60" font-size="13">olhos no terço</text></svg>'},
edicao:{cap:'Ordem da edição: corte → luz → cor → nitidez. Pare antes do artificial.',svg:'<svg width="320" height="90" viewBox="0 0 320 90" role="img" aria-label="Ordem de edição"><g font-size="14" text-anchor="middle"><rect x="4" y="25" width="66" height="40" rx="10" fill="#0b1f3a"/><text x="37" y="50" fill="#fff">corte</text><text x="80" y="50">→</text><rect x="92" y="25" width="66" height="40" rx="10" fill="#0b1f3a"/><text x="125" y="50" fill="#fff">luz</text><text x="168" y="50">→</text><rect x="180" y="25" width="66" height="40" rx="10" fill="#0b1f3a"/><text x="213" y="50" fill="#fff">cor</text><text x="256" y="50">→</text><rect x="268" y="25" width="50" height="40" rx="10" fill="#c9a227"/><text x="293" y="50" fill="#0b1f3a">nitidez</text></g></svg>'},
carrossel:{cap:'Carrossel: capa → detalhe → escala → uso → preço e pedido.',svg:'<svg width="320" height="110" viewBox="0 0 320 110" role="img" aria-label="Ordem do carrossel"><g font-size="13" text-anchor="middle"><rect x="4" y="15" width="54" height="68" fill="#c9a227"/><text x="31" y="100">capa</text><rect x="68" y="15" width="54" height="68" fill="#f7f3e6" stroke="#0b1f3a"/><text x="95" y="100">detalhe</text><rect x="132" y="15" width="54" height="68" fill="#f7f3e6" stroke="#0b1f3a"/><text x="159" y="100">escala</text><rect x="196" y="15" width="54" height="68" fill="#f7f3e6" stroke="#0b1f3a"/><text x="223" y="100">uso</text><rect x="260" y="15" width="54" height="68" fill="#0b1f3a"/><text x="287" y="55" fill="#fff">preço</text><text x="287" y="100">pedido</text></g></svg>'}
};

function renderProgress(){
  const total=MODULES.length+DAYS.length, done=s.modules.length+s.days.length;
  $('barFill').style.width=(total?done/total*100:0)+'%';
  $('progressText').textContent=done+' de '+total+' feitos ('+s.modules.length+'/'+MODULES.length+' módulos · '+s.days.length+'/'+DAYS.length+' dias)';
}
function renderModules(){
  $('modules').innerHTML=MODULES.map((m,i)=>{
    const done=s.modules.includes(m.id), d=DIAGRAMS[m.diagram];
    return '<details class="module" '+(i===0?'open':'')+'><summary><span class="num">Módulo '+(i+1)+' · </span>'+esc(m.title)+(done?' <span class="done-tag">✓ feito</span>':'')+'<span class="meta">'+esc(m.time)+' · '+esc(m.goal)+'</span></summary>'
    +(d?'<figure class="diagram">'+d.svg+'<figcaption>'+esc(d.cap)+'</figcaption></figure>':'')
    +'<ol class="steps">'+m.steps.map(st=>'<li><strong>'+esc(st[0])+'.</strong> '+esc(st[1])+'<span class="tip">'+esc(st[2])+'</span></li>').join('')+'</ol>'
    +'<div class="exercise"><strong>Exercício:</strong> '+esc(m.exercise)+'</div>'
    +'<button class="done-btn '+(done?'is-done':'')+'" data-module="'+esc(m.id)+'">'+(done?'✓ Módulo feito (toque para desmarcar)':'Marcar módulo como feito')+'</button></details>';
  }).join('');
  document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.module;
    s.modules=s.modules.includes(id)?s.modules.filter(x=>x!==id):[...s.modules,id];
    save();renderModules();
  });
}
function renderDays(){
  $('days').innerHTML=DAYS.map((d,i)=>'<div class="day"><h3>Dia '+(i+1)+' — '+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><label><input type="checkbox" data-day="'+i+'" '+(s.days.includes(i)?'checked':'')+'> Feito</label></div>').join('');
  document.querySelectorAll('[data-day]').forEach(c=>c.onchange=()=>{
    const i=+c.dataset.day;
    s.days=c.checked?[...new Set([...s.days,i])]:s.days.filter(x=>x!==i);
    save();
  });
}
function renderChecks(){
  $('checks').innerHTML=CHECKS.map((c,i)=>'<label class="check"><input type="checkbox" data-check="'+i+'" '+(s.checks.includes(i)?'checked':'')+'>'+esc(c)+'</label>').join('');
  document.querySelectorAll('[data-check]').forEach(c=>c.onchange=()=>{
    const i=+c.dataset.check;
    s.checks=c.checked?[...new Set([...s.checks,i])]:s.checks.filter(x=>x!==i);
    save();
  });
}
function renderRecords(){
  $('list').innerHTML=s.records.length?s.records.map(r=>'<li><strong>'+esc(r.tema)+'</strong><br>'+esc(r.obs)+'</li>').join(''):'<li>Nenhum registro ainda. Faça a primeira sessão e anote o que funcionou.</li>';
}
function fillSelect(id,obj){
  $(id).innerHTML=Object.keys(obj).map(k=>'<option>'+esc(k)+'</option>').join('');
}
function renderShots(){
  const list=SHOTLISTS[$('shotType').value]||[];
  $('shotList').innerHTML=list.map(x=>'<li>'+esc(x)+'</li>').join('');
}
function renderRecipe(){
  const r=RECIPES[$('recipeType').value];
  if(!r)return;
  $('recipeList').innerHTML=r.steps.map(x=>'<li>'+esc(x)+'</li>').join('');
  $('recipeWarn').textContent=r.warn;
}
function renderCaption(){
  const p=$('capProduto').value.trim()||'[seu produto]', b=$('capBeneficio').value.trim()||'[benefício principal]', pr=$('capPreco').value.trim()||'[preço · como pedir]', m=$('capModelo').value;
  const models={
    venda:p+' ✨\n'+b+'.\n\n'+pr+'\nChama no WhatsApp para pedir o seu. Quantidade limitada da produção de hoje.',
    processo:'Bastidor de hoje: '+p+' sendo feito(a) com calma.\n'+b+'.\n\n'+pr+'\nQuer o seu? Chama no WhatsApp.',
    antesdepois:'Antes e depois, sem filtro que engana: mesma luz, mesmo ângulo.\n'+p+' — '+b+'.\n\n'+pr+'\nAgenda/pedido pelo WhatsApp.'};
  $('capOut').value=models[m];
}
function renderRubric(){
  $('rubric').innerHTML=RUBRIC.map((r,i)=>'<div class="rubric-row"><span><strong>'+esc(r[0])+'.</strong> '+esc(r[1])+'</span><select data-rubric="'+i+'"><option value="0">0 · não</option><option value="1">1 · mais ou menos</option><option value="2" selected>2 · sim</option></select></div>').join('');
  document.querySelectorAll('[data-rubric]').forEach(sel=>sel.onchange=scoreRubric);
  scoreRubric();
}
function scoreRubric(){
  const vals=[...document.querySelectorAll('[data-rubric]')].map(x=>+x.value);
  const total=vals.reduce((a,b)=>a+b,0), max=RUBRIC.length*2;
  const worst=vals.indexOf(Math.min(...vals));
  $('rubricOut').textContent=total>=max-1
    ?'Nota '+total+'/'+max+': pronta para postar. Confira a cor com o produto na mão e poste com legenda completa.'
    :'Nota '+total+'/'+max+': corrija primeiro “'+RUBRIC[worst][0]+'”. '+RUBRIC[worst][2];
}
async function copyText(text,btn){
  try{await navigator.clipboard.writeText(text);const old=btn.textContent;btn.textContent='Copiado ✓';setTimeout(()=>btn.textContent=old,1800)}
  catch(e){alert('Não consegui copiar automaticamente. Selecione o texto e copie manualmente.')}
}

// Tabs
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('active',x===b));
  ['guia','ferramentas','desafio','sessao'].forEach(v=>$('view-'+v).hidden=v!==b.dataset.view);
  window.scrollTo({top:0,behavior:'smooth'});
});
fillSelect('shotType',SHOTLISTS);fillSelect('recipeType',RECIPES);
$('shotType').onchange=renderShots;$('recipeType').onchange=renderRecipe;
['capProduto','capBeneficio','capPreco','capModelo'].forEach(id=>$(id).addEventListener('input',renderCaption));
$('copyShots').onclick=e=>copyText($('shotType').value+'\n'+(SHOTLISTS[$('shotType').value]||[]).map((x,i)=>(i+1)+'. '+x).join('\n'),e.target);
$('copyCaption').onclick=e=>copyText($('capOut').value,e.target);
$('resetChecks').onclick=()=>{s.checks=[];save();renderChecks()};
$('addBtn').onclick=()=>{
  if(!$('tema').value.trim())return alert('Informe a foto/produto');
  s.records.unshift({tema:$('tema').value.trim(),obs:$('obs').value.trim()});
  $('tema').value='';$('obs').value='';save();renderRecords();
};
$('restart').onclick=()=>{if(confirm('Reiniciar todo o progresso?')){localStorage.removeItem(KEY);location.reload()}};

renderModules();renderDays();renderChecks();renderRecords();renderShots();renderRecipe();renderCaption();renderRubric();renderProgress();
