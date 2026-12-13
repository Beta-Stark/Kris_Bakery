const el=id=>document.getElementById(id);
const names = products.find(product => product.key === 'vasito').variants;
const toppings=['sin crema batida ni fresa fresca','con crema batida y sin fresa fresca','con media fresa fresca y sin crema batida','con crema batida y media fresa fresca'];
let quantity=1;
const variant=()=>Number(el('cream').checked)+2*Number(el('berry').checked);
function refresh(){const i=variant();el('photo').src='img/vasito-'+i+'.webp';el('photo').alt='Vasito de fresa '+toppings[i];el('caption').textContent=names[i];el('count').textContent=quantity;el('minus').disabled=quantity===1}
for(const id of ['cream','berry'])el(id).onchange=refresh;
el('minus').onclick=()=>{quantity=Math.max(1,quantity-1);refresh()};
el('plus').onclick=()=>{quantity++;refresh()};
el('order').onclick=()=>{el('message').value='¡Hola, KrisCakes! Quisiera cotizar '+quantity+' '+(quantity===1?'vasito':'vasitos')+' de fresa '+toppings[variant()]+'.\nFecha: ___.\n¿Me confirman el precio y la disponibilidad?';el('status').textContent='';updateChannels();el('summary').showModal()};
function updateChannels(){setOrderChannels(el('wa'),el('ig'),el('message').value)}
el('message').oninput=updateChannels;
el('closeDialog').onclick=()=>el('summary').close();
el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('message').value);el('status').textContent='Mensaje copiado.'}catch{el('message').select();el('status').textContent='Seleccioná Copiar en tu dispositivo.'}};
const chosen = new URLSearchParams(location.search).get('v');
if (chosen !== null && /^[0-3]$/.test(chosen)) {
  const selection = Number(chosen);
  el('cream').checked = Boolean(selection & 1);
  el('berry').checked = Boolean(selection & 2);
  refresh();
}
for(let i=0;i<4;i++)new Image().src='img/vasito-'+i+'.webp';
