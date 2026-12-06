export function showProducts(products) {
  const catalog = document.getElementById('catalog');
  catalog.replaceChildren();
  document.getElementById('empty').hidden = products.length > 0;
  for (const product of products) {
    const card = document.createElement('article');
    const name = document.createElement('h2');
    const category = document.createElement('p');
    const price = document.createElement('strong');
    name.textContent = product.name;
    category.textContent = product.category;
    price.textContent = product.price + ' ₽';
    card.append(name, category, price);
    catalog.append(card);
  }
}
