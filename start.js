const bakery = {
  css: 'bakery.css',
  title: "Oliver's Bakery",
  init: ['Carb Category', 'Bread', 'Pastries', 'Cakes', 'Cupcakes'],
  Bread: ['Bread Type', 'Sourdough', 'Baguette'],
  Sourdough: ['Size', 'Loaf', 'Slice'],
  Baguette: ['Size', 'Loaf', 'Slice'],
  Pastries: ['Pastry Type', 'Croissant', 'Danish', 'Muffin'],
  Croissant: ['Filling', 'Plain', 'Chocolate', 'Almond'],
  Danish: ['Flavor', 'Apple', 'Cherry', 'Cream Cheese'],
  Muffin: ['Flavor', 'Blueberry', 'Chocolate Chip', 'Banana Nut'],
  Cakes: ['Cake Type', 'Chocolate Cake', 'Vanilla Cake', 'Red Velvet Cake'],
  'Chocolate Cake': ['Size', '6-inch', '8-inch', '10-inch'],
  'Vanilla Cake': ['Size', '6-inch', '8-inch', '10-inch'],
  'Red Velvet Cake': ['Size', '6-inch', '8-inch', '10-inch'],
  Cupcakes: ['Select Cupcake Type', 'Chocolate Cupcake', 'Vanilla Cupcake', 'Red Velvet Cupcake'],
  'Chocolate Cupcake': ['Frosting', 'Chocolate Frosting', 'Vanilla Frosting'],
  'Vanilla Cupcake': ['Frosting', 'Chocolate Frosting', 'Vanilla Frosting'],
  'Red Velvet Cupcake': ['Frosting', 'Cream Cheese Frosting'],
  'Chocolate Frosting': ['Topping', 'Sprinkles', 'Nuts'],
  'Vanilla Frosting': ['Topping', 'Sprinkles', 'Fruit'],
  'Cream Cheese Frosting': ['Topping', 'Crushed Pecans', 'Coconut Shavings'],
};

const techStore = {
  css: 'techstore.css',
  title: "Oliver's Tech Store",
  init: ['Product Category', 'Laptops', 'Smartphones', 'Tablets', 'Accessories'],
  Laptops: ['Laptop Brand', 'Apple', 'Dell', 'HP'],
  Dell: ['Model', 'XPS 13', 'XPS 15', 'Inspiron 15'],
  HP: ['Model', 'Pavilion', 'Spectre', 'Envy'],
  Smartphones: ['Smartphone Brand', 'Apple', 'Samsung', 'Google'],
  Google: ['Model', 'Pixel 6', 'Pixel 5', 'Pixel 4a'],
  Tablets: ['Tablet Brand', 'Apple', 'Samsung', 'Microsoft'],
  Microsoft: ['Model', 'Surface Pro 7', 'Surface Go 2'],
  Accessories: ['Accessory Type', 'Headphones', 'Chargers', 'Cases'],
  Headphones: ['Brand', 'Sony', 'Bose', 'Apple'],
  Chargers: ['Type', 'USB-C', 'Lightning', 'Wireless'],
  Cases: ['Device', 'Laptop Case', 'Phone Case', 'Tablet Case'],
  modelsByCategory: {
    Laptops: { Apple: ['Model', 'MacBook Air', 'MacBook Pro'] },
    Smartphones: {
      Apple: ['Model', 'iPhone 12', 'iPhone 13', 'iPhone 14'],
      Samsung: ['Model', 'Galaxy S21', 'Galaxy Note 20', 'Galaxy Z Fold'],
    },
    Tablets: {
      Apple: ['Model', 'iPad', 'iPad Pro', 'iPad Air'],
      Samsung: ['Model', 'Galaxy Tab S7', 'Galaxy Tab A7'],
    },
  },
};

const menu = document.querySelector('#vflex');
const layout = document.querySelector('#hflex');
const title = document.querySelector('#store-title');
const theme = document.querySelector('#store-theme');
const switchStore = document.querySelector('#switch-store');
let dataset;

function element(tag, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function addMenu([label, ...choices], animate = true) {
  const group = element('div');
  group.className = animate ? 'mofo mofo-enter' : 'mofo';
  const select = element('select');
  select.id = 'choice-' + (menu.children.length + 1);
  const caption = element('label', label);
  caption.htmlFor = select.id;
  select.add(new Option('Choose an option', ''));
  for (const choice of choices) {
    select.add(new Option(choice, choice));
  }
  select.addEventListener('change', updateSelection);
  group.append(caption, select);
  menu.append(group);
}

function removeOrder() {
  document.querySelector('#form')?.remove();
}

function updateSelection(event) {
  const select = event.currentTarget;
  const group = select.parentElement;
  removeOrder();
  while (group.nextElementSibling) {
    group.nextElementSibling.remove();
  }
  if (!select.value) return;

  const category = menu.querySelector('select').value;
  const next = dataset.modelsByCategory?.[category]?.[select.value] ?? dataset[select.value];
  if (Array.isArray(next)) {
    addMenu(next);
  } else {
    showOrder();
  }
}

function addContactField(form, key, labelText, type) {
  const input = element('input');
  input.type = type;
  input.id = 'order-' + key;
  input.required = true;
  input.autocomplete = key;
  input.value = GetCookie('iste340-order-' + key) ?? '';
  const label = element('label', labelText);
  label.htmlFor = input.id;
  form.append(label, input);
  return input;
}

function showOrder() {
  const form = element('form');
  form.id = 'form';
  form.append(element('h2', 'Your Order'));
  for (const select of menu.querySelectorAll('select')) {
    form.append(element('p', select.labels[0].textContent + ': ' + select.value));
  }

  const name = addContactField(form, 'name', 'Name', 'text');
  const email = addContactField(form, 'email', 'Email', 'email');
  const submit = element('button', 'Submit & Refresh');
  submit.type = 'submit';
  form.append(submit);
  name.addEventListener('input', () => name.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Enter your name.');
    if (!form.reportValidity()) return;
    const secure = location.protocol === 'https:';
    SetCookie('iste340-order-name', name.value.trim(), 604800, null, null, 'Strict', secure);
    SetCookie('iste340-order-email', email.value, 604800, null, null, 'Strict', secure);
    init(dataset);
    document.querySelector('#order-status').textContent = 'Order entered. No information was sent.';
  });
  layout.append(form);
}

function init(store) {
  dataset = store;
  theme.href = store.css;
  title.textContent = store.title;
  document.title = store.title;
  switchStore.textContent = store === bakery ? 'Switch to tech store' : 'Switch to bakery';
  document.querySelector('#order-status').textContent = '';
  removeOrder();
  menu.replaceChildren();
  addMenu(store.init, false);
}

switchStore.addEventListener('click', () => init(dataset === bakery ? techStore : bakery));
init(bakery);
