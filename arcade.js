'use strict';
const $ = id => document.getElementById(id);
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    for (const item of document.querySelectorAll('[data-filter]')) {
      item.setAttribute('aria-pressed', item === button);
    }
    const filter = button.dataset.filter;
    for (const card of document.querySelectorAll('[data-mode]')) {
      card.hidden = filter !== 'all' && card.dataset.mode !== filter;
    }
  });
});
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.open === 'demo') start();
    $(button.dataset.open).showModal();
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
});

const silhouettes = {
  k:'M12 38Q14 33 11 28Q2 12 17 16L22 20L27 16Q42 12 33 28Q30 33 32 38Z M22 7V19M17 11H27',
  b:'M12 38Q15 35 18 30Q6 23 20 12A3 3 0 1 1 24 12Q38 23 26 30L32 38Z M26 15L20 22',
  p:'M13 38Q13 32 17 28L16 24A8 8 0 1 1 28 24L27 28Q31 32 31 38Z',
  n:'M10 38Q13 30 21 27Q25 24 24 19L12 24L7 19L16 10L15 5L21 8L24 6Q36 13 34 38Z M17 15L18 14',
  r:'M12 38L15 20L10 16V8H15V12H20V8H24V12H29V8H34V16L29 20L32 38Z'
};
const label = {k:'king',b:'bishop',p:'pawn',n:'knight',r:'rook'};
function chessman(c){
  const fill = c === c.toUpperCase() ? '#fffdf1' : '#111327';
  return '<svg viewBox="0 0 44 44" aria-hidden="true"><path stroke-linejoin="round" stroke-linecap="round" stroke="#111327" stroke-width="2.3" fill="'+fill+'" d="'+silhouettes[c.toLowerCase()]+' M11 34H33L35 39H9Z"/></svg>';
}
function draw(position,from,to){
  const board=$('board');
  board.replaceChildren();
  const text = [];
  for(let y=8;y>0;y--){
    for(let x=0;x<8;x++){
      const sq='abcdefgh'[x]+y;
      const node=document.createElement('span');
      if(x===0)node.dataset.rank=y;
      if(y===1)node.dataset.file=sq[0];
      node.className=sq===from?'from':sq===to?'to':(x+y)%2?'dark':'';
      if(position[sq]){
        const c=position[sq];
        node.innerHTML=chessman(c);
        text.push((c===c.toUpperCase()?'White ':'Black ')+label[c.toLowerCase()]+' '+sq);
      }
      board.append(node);
    }
  }
  board.setAttribute('aria-label',text.join(', '));
}
let take,position,attempt=0,timeout;
const date=new Date();
const seed=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
function start(){
  clearTimeout(timeout);
  take=(seed+attempt)%2===0;
  position={g1:'K',f2:'P',g2:'P',h2:'P',b2:'B',e3:'N',g8:'k',f7:'p',g7:'p',h7:'p',g4:'r',d8:'r'};
  if(take)position.d1='R';else position.a7='R';
  $('decision').hidden=false;
  $('response').replaceChildren();
  $('demo-title').textContent='Take the rook?';
  $('proposal').textContent=take?'White rook d1 → d8':'White knight e3 → g4';
  draw(position,take?'d1':'e3',take?'d8':'g4');
}
function answer(choice){
  $('decision').hidden=true;
  const [from,to]=take?['d1','d8']:['e3','g4'];
  position[to]=position[from];
  delete position[from];
  draw(position,from,to);
  $('demo-title').textContent=(choice===take?'Correct! ':'Oops! ')+(take?'Take it.':'It’s a trap.');
  $('proposal').textContent=take?'Rxd8#':'Nxg4';
  if(!take)timeout=setTimeout(()=>{
    delete position.d8;
    position.d1='r';
    draw(position,'d8','d1');
    $('proposal').textContent='Nxg4  Rd1#';
  },650);
  const msg=take?'Your rook delivers checkmate along the back rank. Black’s pawns block every escape.':'The knight guards d1. Move it away and Black’s other rook lands on d1 with checkmate.';
  $('response').innerHTML='<p>'+msg+'</p><div class="actions"><a href="../take-or-trap/#classic" class="play">Play now ↗</a><button id="again" class="outline">Reset</button></div>';
  $('again').onclick=start;
}
$('take').onclick=()=>answer(true);
$('trap').onclick=()=>answer(false);
$('demo').addEventListener('close',()=>{clearTimeout(timeout);attempt++});

