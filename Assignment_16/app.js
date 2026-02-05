// Product Search App using objects
const products = [
  // Cars
  {name: 'Tesla Model S', category: 'Cars', subtitle: 'Electric car', img: 'images/teslacar.png'},
  {name: 'Ford Mustang', category: 'Cars', subtitle: 'Muscle car', img: 'images/fordmustang.png'},
  {name: 'BMW X5', category: 'Cars', subtitle: 'Luxury SUV', img: 'images/bmwx5.png'},
  {name: 'Toyota Corolla', category: 'Cars', subtitle: 'Reliable sedan', img: 'images/toyotacoralla.png'},

  // Bikes
  {name: 'Yamaha YZF', category: 'Bikes', subtitle: 'Sport bike', img: 'images/yamahasportbike.png'},
  {name: 'Harley Davidson', category: 'Bikes', subtitle: 'Cruiser bike', img: 'images/harley.png'},
  {name: 'Kawasaki Ninja', category: 'Bikes', subtitle: 'Racing bike', img: 'images/kawasaki.png'},
  {name: 'Royal Enfield', category: 'Bikes', subtitle: 'Classic bike', img: 'images/royalinfield.png'},

  // Cameras
  {name: 'Canon EOS R5', category: 'Cameras', subtitle: 'Mirrorless camera', img: 'images/cannoneos.png'},
  {name: 'Nikon Z6', category: 'Cameras', subtitle: 'DSLR camera', img: 'images/nikon.png'},
  {name: 'Sony Alpha', category: 'Cameras', subtitle: 'Compact camera', img: 'images/compact.png'},
  {name: 'Fujifilm X-T4', category: 'Cameras', subtitle: 'Hybrid camera', img: 'images/fujifilm.png'},

  // Toys
  {name: 'LEGO Set', category: 'Toys', subtitle: 'Creative toy', img: 'images/toy.png'},
  {name: 'Barbie Doll', category: 'Toys', subtitle: 'Kids toy', img: 'images/barbiedoll.png'},
  {name: 'Hot Wheels', category: 'Toys', subtitle: 'Racing toy', img: 'images/hotwheel.png'},
  {name: 'Action Figure', category: 'Toys', subtitle: 'Collectible', img: 'images/actionfigure.png'},
];

const productsEl = document.getElementById('products');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const noResultsEl = document.getElementById('noResults');
const clearBtn = document.getElementById('clearBtn');

// Populate category select dynamically
function populateCategories() {
  const cats = Array.from(new Set(products.map(p => p.category)));
  cats.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    categorySelect.appendChild(opt);
  });
}

function renderProducts(list) {
  productsEl.innerHTML = '';
  if (!list.length) {
    noResultsEl.hidden = false;
    return;
  }
  noResultsEl.hidden = true;
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.onerror = () => { img.src = 'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22240%22 height=%22140%22><rect fill=%22%23ddd%22 width=%22240%22 height=%22140%22/></svg>' };

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h3');
    title.textContent = p.name;

    const sub = document.createElement('p');
    sub.className = 'subtitle';
    sub.textContent = p.subtitle;

    body.appendChild(title);
    body.appendChild(sub);

    card.appendChild(img);
    card.appendChild(body);
    productsEl.appendChild(card);
  });
}

function filterProducts() {
  const q = searchInput.value.trim().toLowerCase();
  const selected = categorySelect.value;

  const filtered = products.filter(p => {
    const matchesCategory = (selected === 'All') || (p.category === selected);
    const matchesQuery = q === '' || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
  renderProducts(filtered);
}

// Event listeners
searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);
clearBtn.addEventListener('click', () => { searchInput.value = ''; categorySelect.value = 'All'; filterProducts(); searchInput.focus(); });

// Init
populateCategories();
renderProducts(products);
