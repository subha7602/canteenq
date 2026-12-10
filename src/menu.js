const MENU = Object.freeze([
  { id: 'idli', name: 'Idli (2 pcs)', price: 30, category: 'Breakfast' },
  { id: 'masala-dosa', name: 'Masala Dosa', price: 60, category: 'Breakfast' },
  { id: 'medu-vada', name: 'Medu Vada', price: 25, category: 'Snacks' },
  { id: 'samosa', name: 'Samosa', price: 15, category: 'Snacks' },
  { id: 'veg-biryani', name: 'Veg Biryani', price: 90, category: 'Lunch' },
  { id: 'meals', name: 'South Indian Meals', price: 80, category: 'Lunch' },
  { id: 'filter-coffee', name: 'Filter Coffee', price: 20, category: 'Drinks' },
  { id: 'lemon-juice', name: 'Lemon Juice', price: 25, category: 'Drinks' },
]);

function getMenu() {
  return MENU;
}

function findItem(id) {
  return MENU.find((item) => item.id === id);
}

module.exports = { getMenu, findItem };
