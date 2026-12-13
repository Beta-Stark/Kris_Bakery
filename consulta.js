const form = document.querySelector('#quote');
const dialog = document.querySelector('#draft');
const message = document.querySelector('#message');
const result = document.querySelector('#result');
for (const link of document.querySelectorAll('[data-choice]')) {
  link.addEventListener('click', () => {form.elements.occasion.value = link.dataset.choice;});
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const date = data.get('date');
  const people = data.get('people');
  message.value = [
    '¡Hola, KrisCakes! Quisiera cotizar postres.',
    'Ocasión: ' + data.get('occasion'),
    date && 'Fecha aproximada: ' + date.split('-').reverse().join('/'),
    people && 'Personas: ' + people,
    data.get('idea').trim(),
    '¿Me pueden orientar sobre opciones, precio y disponibilidad?'
  ].filter(Boolean).join('\n');
  result.textContent = '';
  setOrderChannels(document.querySelector('#quoteWa'), document.querySelector('#quoteIg'), message.value);
  dialog.showModal();
});
document.querySelector('#back').onclick = () => dialog.close();
document.querySelector('#copy').onclick = async () => {
  try {await navigator.clipboard.writeText(message.value); result.textContent = 'Consulta copiada para pegarla en el chat.';}
  catch {message.select(); result.textContent = 'Copiá el mensaje seleccionado.';}
};

message.addEventListener('input', () => setOrderChannels(document.querySelector('#quoteWa'), document.querySelector('#quoteIg'), message.value));
