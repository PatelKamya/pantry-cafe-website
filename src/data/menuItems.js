// Dish names are descriptive working titles — swap for exact names from the current menu.
// price: '' shows "Price TBC" until the café confirms it (e.g. '₹320').
// Add a category here and it appears as a filter automatically.
// sticker: optional decorative sticker name from components/Stickers.jsx, stuck on the card's corner.

const img = (name) => `/images/${name}.webp`

export const MENU_ITEMS = [
  { name: 'Grilled Paneer & Guacamole Bowl', sticker: 'flower', category: 'Bowls & Salads', diet: 'Vegetarian', price: '', img: img('paneer-bowl'),
    alt: 'Grilled paneer bowl with herbed rice, black beans, peppers and corn',
    text: 'Charred paneer, herbed rice with black beans, roasted peppers, corn and a bright drizzle.' },
  { name: 'The Pantry Salad Bowl', category: 'Bowls & Salads', diet: 'Contains egg', price: '', img: img('salad-hands'),
    alt: 'Salad bowl with soft-boiled egg, avocado and tomatoes',
    text: 'Crisp greens, soft-boiled egg, avocado, blistered tomatoes and shaved cheese, finished with seeds.' },
  { name: 'Grilled Chicken & Greens', category: 'Bowls & Salads', diet: 'Non-veg', price: '', img: img('tray-salad'),
    alt: 'Grilled chicken over pesto greens on a wooden tray with toast',
    text: 'Herb-grilled chicken over a pesto-tossed tangle of greens and peppers, with toasted bread.' },
  { name: 'The Layered Sandwich', sticker: 'chalkboard', category: 'Sandwiches', price: '', img: img('placeholder-sandwich'), placeholder: true,
    alt: 'A tall layered sandwich on a plate', pos: '50% 70%',
    text: 'Hearty bread, generous fillings and a little crunch in every layer.' },
  { name: 'Brunch Plates', sticker: 'jam', category: 'Breakfast', price: '', img: img('three-plates'),
    alt: 'Three plated brunch dishes on a marble table', pos: '50% 20%',
    text: 'Slow mornings, sunny eggs and plates worth lingering over.' },
  { name: 'Bottled Cold Coffee', sticker: 'moka', category: 'Coffee & Coolers', diet: 'Vegetarian', price: '', img: img('packaging'),
    alt: 'The Pantry bottled cold coffee beside an illustrated bowl sleeve', pos: '30% 30%',
    text: 'Smooth, chilled and ready to go — our everyday cold coffee.' },
  { name: 'Fresh Juices & Coolers', sticker: 'pitcher', category: 'Coffee & Coolers', price: '', img: img('bowls-flatlay'),
    alt: 'Fresh juices and dressings alongside four colourful bowls',
    text: 'Bright, freshly pressed juices and coolers to sip slowly.' },
  { name: 'Bakes from the Counter', sticker: 'croissant', category: 'Bakes & Desserts', diet: 'Vegetarian', price: '', img: img('counter'),
    alt: 'The Pantry counter with bakes, vintage chalkboard signs and chevron tiles', pos: '20% 30%',
    text: 'Cakes, breads, pies and puffs, baked in-house for a sweet pause.' },
  { name: 'Cheesecake & Sweet Treats', sticker: 'cake', category: 'Bakes & Desserts', price: '', img: img('delivery-spread'),
    alt: 'Cheesecake alongside bowls, a sandwich and juices',
    text: 'Creamy cheesecake and a rotating selection of sweet things.' },
]

export const MENU_CATEGORIES = ['All', ...new Set(MENU_ITEMS.map((i) => i.category))]
