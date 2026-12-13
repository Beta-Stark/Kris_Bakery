const byId = id => document.getElementById(id);
const detail = byId('detail');
const order = byId('order');
let current;
let editing = null;
let items = [];
const storageKey = 'kriscakes-pedido-v1';
const productFor = key => products.find(product => product.key === key);
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) items = saved.filter(item => item && productFor(item.key)?.variants[item.variant] && Number.isInteger(item.variant) && Number.isSafeInteger(item.quantity) && item.quantity > 0);
} catch {}
function sync() {
  byId('bag').textContent = 'Mi pedido (' + items.reduce((sum, item) => sum + item.quantity, 0) + ')';
  try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch {}
}
function variant() {
  return [...byId('options').querySelectorAll('input')].reduce((sum, box, index) => sum + (box.checked ? 2 ** index : 0), 0);
}
function updatePhoto() {
  const selection = variant();
  byId('preview').src = 'img/' + current.key + '-' + selection + '.webp';
  byId('preview').alt = current.name + ' · ' + current.variants[selection];
  byId('combination').textContent = current.variants[selection];
}
function openEditor(key, item = null) {
  current = productFor(key);
  editing = item;
  byId('name').textContent = current.name;
  byId('desc').textContent = current.desc + ' Precio y anticipación por consultar.';
  byId('units').value = item?.quantity ?? 1;
  byId('add').textContent = item ? 'Guardar cambios' : 'Agregar a mi pedido';
  detail.querySelector('[data-close]').textContent = item ? 'Volver al pedido' : 'Volver al catálogo';
  byId('options').replaceChildren();
  current.extras.forEach((extra, index) => {
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = item ? Boolean(item.variant & (1 << index)) : true;
    box.onchange = updatePhoto;
    label.append(box, ' ' + extra);
    byId('options').append(label);
  });
  updatePhoto();
  detail.showModal();
}
document.querySelectorAll('[data-product]').forEach(button => {
  button.onclick = () => openEditor(button.dataset.product);
});
function description(item) {
  const product = productFor(item.key);
  const selected = product.extras.filter((extra, index) => item.variant & (1 << index));
  return item.quantity + ' × ' + product.name + ' · ' + product.variants[item.variant] + ' (' + (selected.join(' y ') || 'sin decoración adicional') + ')';
}
function renderOrder() {
  byId('lines').replaceChildren();
  for (const item of items) {
    const row = document.createElement('article');
    const remove = document.createElement('button');
    remove.textContent = 'Quitar';
    remove.setAttribute('aria-label','Quitar ' + description(item));
    remove.onclick = () => {items = items.filter(entry => entry !== item); sync(); renderOrder();};
    const edit = document.createElement('button');
    edit.textContent = 'Editar';
    edit.setAttribute('aria-label', 'Editar ' + description(item));
    edit.onclick = () => openEditor(item.key, item);
    row.append(description(item), edit, remove); byId('lines').append(row);
  }
  if (!items.length) byId('lines').textContent = 'Tu pedido está vacío. Elegí un postre del catálogo para comenzar.';
  byId('copy').hidden = byId('dateLabel').hidden = !items.length;
  byId('whatsapp').hidden = byId('terms').hidden = !items.length;
  prepareInstagram();
  byId('manual').hidden = true; byId('feedback').textContent = '';
}
function showOrder() {renderOrder(); if (!order.open) order.showModal();}
byId('add').onclick = () => {
  if (!byId('units').reportValidity()) return;
  const quantity = byId('units').valueAsNumber;
  const choice = variant();
  if (editing) items = items.filter(item => item !== editing);
  editing = null;
  const existing = items.find(item => item.key === current.key && item.variant === choice);
  if (existing) existing.quantity += quantity;
  else items.push({key:current.key, variant:choice, quantity});
  sync(); detail.close(); showOrder();
};
byId('bag').onclick = showOrder;
document.querySelectorAll('[data-close]').forEach(button => button.onclick = () => button.closest('dialog').close());
function orderMessage() {
  const date = byId('date').value;
  return ['¡Hola, KrisCakes! Quisiera cotizar:', ...items.map(description), date ? 'Fecha: ' + date.split('-').reverse().join('/') : '', '¿Me confirman el precio y la disponibilidad?'].filter(Boolean).join('\n');
}
try {byId('date').value = localStorage.getItem('kriscakes-fecha') || '';} catch {}
byId('date').oninput = () => {
  try {localStorage.setItem('kriscakes-fecha', byId('date').value);} catch {}
  prepareInstagram();
};
byId('copy').onclick = async () => {
  const message = orderMessage();
  try {await navigator.clipboard.writeText(message); byId('feedback').textContent = 'Pedido copiado. Podés pegarlo en el chat.';}
  catch {const field=byId('manual');field.value=message;field.hidden=false;field.select();byId('feedback').textContent='Copiá el texto seleccionado.';}
};
sync();

function openLinkedOrder() {
  if (location.hash === '#pedido' && !order.open) showOrder();
}
window.addEventListener('hashchange',openLinkedOrder);
order.addEventListener('close',()=>{
  if(location.hash==='#pedido') history.replaceState(null,'','#catalogo');
});

function prepareInstagram() {
  const link = byId('orderIg');
  const button = byId('prepareIg');
  setOrderChannels(byId('whatsapp'), link, orderMessage(), items.length > 0);
  button.hidden = link.hidden;
  link.hidden = true;
  byId('manual').hidden = true;
  byId('feedback').textContent = '';
  if (!button.hidden) byId('terms').textContent = 'Al abrir Instagram, pegá el pedido y tocá Enviar. KrisCakes te confirmará precio y disponibilidad por chat.';
}
byId('prepareIg').onclick = async () => {
  const summary = orderMessage();
  const link = byId('orderIg');
  try {
    await navigator.clipboard.writeText(summary);
  } catch {
    if (summary !== orderMessage()) return;
    const field = byId('manual');
    field.value = summary;
    field.hidden = false;
    field.focus();
    field.select();
    byId('feedback').textContent = 'Copiá el texto seleccionado, abrí Instagram y pegalo en el chat.';
    link.hidden = false;
    return;
  }
  if (summary !== orderMessage()) return;
  byId('feedback').textContent = 'Pedido copiado. Pegalo en el chat y tocá Enviar.';
  link.hidden = false;
  window.location.assign(link.href);
};
openLinkedOrder();
