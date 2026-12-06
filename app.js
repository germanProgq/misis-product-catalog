import { products } from './data.js';
import { showProducts } from './ui.js';

const search = document.getElementById('search');
const category = document.getElementById('category');
const sort = document.getElementById('sort');

for (const name of new Set(products.map(product => product.category))) {
  category.add(new Option(name, name));
}

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  const matches = products.filter(product => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesCategory = category.value === '' || product.category === category.value;
    return matchesName && matchesCategory;
  });
  const sorted = matches.toSorted((a, b) =>
    sort.value === 'asc' ? a.price - b.price : b.price - a.price);
  showProducts(sorted);
}

search.addEventListener('input', updateCatalog);
category.addEventListener('change', updateCatalog);
sort.addEventListener('change', updateCatalog);
updateCatalog();
