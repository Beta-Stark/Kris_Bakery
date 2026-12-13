const productGrid = document.getElementById('lista-postres');
for (const product of products) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.product = product.key;

  const image = document.createElement('img');
  const completeVariant = product.variants.length - 1;
  image.src = 'img/' + product.key + '-' + completeVariant + '.webp';
  image.alt = '';

  const name = document.createElement('h3');
  name.textContent = product.name;
  const description = document.createElement('p');
  description.textContent = product.desc;
  const action = document.createElement('span');
  action.textContent = 'Personalizar';

  card.append(image, name, description, action);
  productGrid.append(card);
}
