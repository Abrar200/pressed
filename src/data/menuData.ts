export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'paninis' | 'salads' | 'sides' | 'drinks' | 'specials';
  image: string;
  tags: string[];
  popular?: boolean;
  /** Which location IDs this item is available at. If empty/undefined, available everywhere. */
  availableAt?: string[];
}

export const menuItems: MenuItem[] = [
  // PANINIS
  {
    id: 'p1',
    name: 'The Classic Caprese',
    description: 'Fresh mozzarella, vine-ripened tomatoes, basil pesto, balsamic glaze on sourdough.',
    price: 14.90,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938150931_33a9d216.jpg',
    tags: ['V'],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p2',
    name: 'Smoky Chicken Melt',
    description: 'Grilled chicken breast, smoked gouda, caramelised onion, chipotle aioli on ciabatta.',
    price: 16.90,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938153843_628fa6e2.jpg',
    tags: [],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p3',
    name: 'Mediterranean Veggie',
    description: 'Grilled zucchini, roasted capsicum, feta, hummus, rocket on Turkish bread.',
    price: 15.50,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938163370_42af523c.jpg',
    tags: ['V'],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p4',
    name: 'The Pressed Club',
    description: 'Shaved turkey, crispy bacon, Swiss cheese, lettuce, tomato, Dijon on white sourdough.',
    price: 17.50,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938158429_08b26aa9.jpg',
    tags: [],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p5',
    name: 'Truffle Mushroom',
    description: 'Sautéed mixed mushrooms, truffle oil, gruyère, thyme, garlic butter on rye.',
    price: 16.50,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938154129_de7da41f.jpg',
    tags: ['V'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p6',
    name: 'Spicy Italian',
    description: 'Salami, pepperoni, provolone, roasted peppers, oregano, chilli oil on focaccia.',
    price: 17.90,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938157854_79431c12.jpg',
    tags: ['Halal'],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'p7',
    name: 'Green Goddess',
    description: 'Avocado, spinach, halloumi, sundried tomato, green goddess dressing on multigrain.',
    price: 15.90,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938150931_33a9d216.jpg',
    tags: ['V', 'GF Option'],
    availableAt: ['myer-centre'],
  },
  {
    id: 'p8',
    name: 'BBQ Pulled Pork',
    description: 'Slow-cooked pulled pork, house BBQ sauce, coleslaw, pickles, cheddar on brioche.',
    price: 18.50,
    category: 'paninis',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938153843_628fa6e2.jpg',
    tags: [],
    popular: true,
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  // SALADS
  {
    id: 's1',
    name: 'Caesar Salad',
    description: 'Cos lettuce, parmesan, croutons, grilled chicken, house Caesar dressing.',
    price: 14.50,
    category: 'salads',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938183606_83c135fd.jpg',
    tags: ['GF Option'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 's2',
    name: 'Greek Garden',
    description: 'Mixed leaves, cucumber, cherry tomatoes, olives, red onion, feta, lemon vinaigrette.',
    price: 13.90,
    category: 'salads',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938188780_eeda06ac.jpg',
    tags: ['V', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 's3',
    name: 'Quinoa Power Bowl',
    description: 'Quinoa, roasted sweet potato, chickpeas, avocado, kale, tahini dressing.',
    price: 15.50,
    category: 'salads',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938195503_d9857f88.jpg',
    tags: ['VG', 'GF'],
    availableAt: ['myer-centre'],
  },
  // SIDES
  {
    id: 'si1',
    name: 'Seasoned Fries',
    description: 'Crispy golden fries with our house seasoning blend and aioli.',
    price: 7.50,
    category: 'sides',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938209834_752f7031.jpg',
    tags: ['V', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'si2',
    name: 'Sweet Potato Fries',
    description: 'Crispy sweet potato fries with chipotle mayo.',
    price: 8.50,
    category: 'sides',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938215971_58013911.jpg',
    tags: ['V', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'si3',
    name: 'Soup of the Day',
    description: 'Ask our staff for today\'s freshly made soup. Served with sourdough.',
    price: 9.50,
    category: 'sides',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938212585_b5166f86.jpg',
    tags: ['GF Option'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  // DRINKS
  {
    id: 'd1',
    name: 'Fresh Pressed Juice',
    description: 'Orange, apple, or seasonal blend. Cold-pressed daily.',
    price: 7.90,
    category: 'drinks',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938229634_568464c9.jpg',
    tags: ['VG', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'd2',
    name: 'Iced Coffee',
    description: 'Double-shot espresso over ice with your choice of milk.',
    price: 6.50,
    category: 'drinks',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938236516_1b5b27dc.jpg',
    tags: ['V', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'd3',
    name: 'Sparkling Lemonade',
    description: 'House-made lemonade with fresh mint and sparkling water.',
    price: 6.90,
    category: 'drinks',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938239585_02812ec8.jpg',
    tags: ['VG', 'GF'],
    availableAt: ['myer-centre', 'tea-tree-plaza'],
  },
  {
    id: 'd4',
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha with oat milk, lightly sweetened.',
    price: 7.50,
    category: 'drinks',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938234560_38d49271.jpg',
    tags: ['VG', 'GF'],
    availableAt: ['tea-tree-plaza'],
  },
  // SPECIALS
  {
    id: 'sp1',
    name: 'Wagyu Beef Melt',
    description: 'Wagyu beef patty, aged cheddar, caramelised onion, truffle mayo on brioche. Limited edition.',
    price: 22.90,
    category: 'specials',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938158429_08b26aa9.jpg',
    tags: [],
    popular: true,
    availableAt: ['myer-centre'],
  },
  {
    id: 'sp2',
    name: 'Lobster & Brie Press',
    description: 'Lobster tail, brie, lemon herb butter, micro greens on sourdough. Weekend special.',
    price: 26.90,
    category: 'specials',
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938163370_42af523c.jpg',
    tags: [],
    availableAt: ['tea-tree-plaza'],
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'paninis', label: 'Paninis' },
  { id: 'salads', label: 'Salads' },
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'specials', label: 'Specials' },
];

export const dietaryFilters = [
  { id: 'V', label: 'Vegetarian' },
  { id: 'VG', label: 'Vegan' },
  { id: 'GF', label: 'Gluten Free' },
  { id: 'GF Option', label: 'GF Option' },
  { id: 'Halal', label: 'Halal' },
];

export const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    rating: 5,
    text: 'Best paninis in town! The Classic Caprese is absolutely divine. Fresh ingredients and perfectly pressed every time.',
    date: '2 weeks ago',
    location: 'Myer Centre',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    text: 'We order catering from Pressed. for our office every Friday. Never disappoints. The team loves the variety.',
    date: '1 month ago',
    location: 'Tea Tree Plaza',
  },
  {
    id: 3,
    name: 'Emily R.',
    rating: 5,
    text: 'Quick service, amazing food. The Smoky Chicken Melt is my go-to lunch. Highly recommend!',
    date: '3 weeks ago',
    location: 'Myer Centre',
  },
  {
    id: 4,
    name: 'Michael K.',
    rating: 4,
    text: 'Great spot for a quick bite. Love the truffle mushroom panini. Wish they had more vegan options though.',
    date: '1 month ago',
    location: 'Tea Tree Plaza',
  },
  {
    id: 5,
    name: 'Lisa W.',
    rating: 5,
    text: 'The catering platters were a hit at our event! Beautiful presentation and everything was delicious.',
    date: '2 months ago',
    location: 'Myer Centre',
  },
  {
    id: 6,
    name: 'David P.',
    rating: 5,
    text: 'Finally a panini place that gets it right. The bread is perfectly crispy, fillings are generous. 10/10.',
    date: '1 week ago',
    location: 'Tea Tree Plaza',
  },
];

/** Check if an item is available at a given location */
export const isAvailableAt = (item: MenuItem, locationId: string | null): boolean => {
  if (!locationId) return true; // No location selected = show all
  if (!item.availableAt || item.availableAt.length === 0) return true; // No restriction
  return item.availableAt.includes(locationId);
};
