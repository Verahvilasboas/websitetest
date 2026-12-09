// Categorias do menu
const categories = [
  { id: 'all', label: 'View all' },
  { id: 'midi', label: 'Midi | Maxi' },
  { id: 'mini', label: 'Mini' },
  { id: 'jumpsuit', label: 'Jumpsuits' },
  { id: 'satin', label: 'Satin' },
  { id: 'second', label: 'Second hand' },
];

// 1. Paleta de cores dos vestidos: aparece no filtro
const colorOptions = [
  { name: 'Beige', hex: '#c9b9a3' },
  { name: 'Black', hex: '#111111' },
  { name: 'Brown', hex: '#8a4a1f' },
  { name: 'Burgundy', hex: '#7a1420' },
  { name: 'Charcoal', hex: '#3b3b3b' },
  { name: 'Chocolate', hex: '#3d2a20' },
  { name: 'Grey', hex: '#5c5c5c' },
  { name: 'Red', hex: '#e60e0e' },
  { name: 'Silver', hex: '#898989' },
  { name: 'Olive', hex: '#7a8067' },
  { name: 'Wine', hex: '#2b0616' },
  { name: 'Plum', hex: '#31203d' },
];

// 2. COLORS gerado automaticamente: { BEIGE: 'Beige', BLACK: 'Black', ... }
const COLORS = Object.fromEntries(
  colorOptions.map((color) => [color.name.toUpperCase(), color.name])
);

// 3. Paleta dos fundos dos cartões: NÃO aparece no filtro
const BG = {
  BLACK: '#111111',
  DARK: '#1d1d1d',
  SAND: '#c9b9a3',
  PINK: '#c867bd',
  COFFEE: '#4a3326',
  RUST: '#9a5626',
};

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const styleOptions = ['Basic', 'Party', 'Knitwear'];

// 4. Os vestidos: cores com COLORS, fundos com BG
const dresses = [
  {
    id: 1, name: 'Dress paris', price: 100, stock: 8, isNew: true,
    categories: ['midi', 'satin'], sizes: ['XS', 'S', 'M'], style: 'Party',
    colors: [COLORS.BLACK, COLORS.RED],
    image: '/images/paris.jpg', bg: BG.BLACK,
  },
  {
    id: 2, name: 'Dress london', price: 200, stock: 2, isNew: false,
    categories: ['mini'], sizes: ['S', 'M', 'L', 'XL'], style: 'Basic',
    colors: [COLORS.BLACK, COLORS.SILVER],
    image: '/images/london.jpg', bg: BG.DARK,
  },
  {
    id: 4, name: 'Dress tokyo', price: 400, stock: 1, isNew: false,
    categories: ['jumpsuit'], sizes: ['XS', 'S'], style: 'Party',
    colors: [COLORS.BEIGE, COLORS.BLACK],
    image: '/images/tokyo.jpg', bg: BG.SAND,
  },
  {
    id: 5, name: 'Dress dubai', price: 500, stock: 10, isNew: true,
    categories: ['midi', 'satin'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], style: 'Party',
    colors: [COLORS.BEIGE, COLORS.BURGUNDY],
    image: '/images/dubai.jpg', bg: BG.SAND,
  },
  {
    id: 6, name: 'Dress milano', price: 150, stock: 3, isNew: false,
    categories: ['mini', 'second'], sizes: ['M', 'L', 'XL'], style: 'Knitwear',
    colors: [COLORS.BEIGE, COLORS.BLACK],
    image: '/images/milano.jpg', bg: BG.SAND,
  },
{
  id: 7,
  name: 'Dress lisboa',
  price: 250,
  stock: 7,
  isNew: true,
  categories: ['midi', 'satin'],
  sizes: ['XS', 'S', 'M', 'L'],
  style: 'Party',
  colors: [COLORS.RED, COLORS.BLACK],
  image: '/images/lisboa.jpg',
  bg: BG.BLACK,
},
];
