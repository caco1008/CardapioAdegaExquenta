export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'bebidas-nao-alcoolicas' | 'drinks-da-casa' | 'cervejas' | 'whisky' | 'gin' | 'destilados' | 'vinhos' | 'narguiles' | 'baldes' | 'combos' | 'pingas' | 'vodka' | 'churrasco';
  available: boolean;
  image: string; // Campo para colocar o caminho da imagem (ex: '/images/skol.jpg')
}

export const menuData: Product[] = [
  // Churrasco
  {    id: 'food1',
    name: 'Espetinho de Carne',
    description: 'Churrasco no capricho',
    price: 6.00,
    category: 'churrasco',
    available: true,
    image: '/images/espetinho.jpg'
  },
  {    id: 'food2',
    name: 'Espetinho de Linguiça',
    description: 'Churrasco no capricho',
    price: 6.00,
    category: 'churrasco',
    available: true,
    image: '/images/espetinho-linguica.jpg'
  },
  {    id: 'food3',
    name: 'Espetinho de Pernil',
    description: 'Churrasco no capricho',
    price: 6.00,
    category: 'churrasco',
    available: true,
    image: '/images/espetinho-pernil.jpg'
  },
  {    id: 'food4',
    name: 'Espetinho de Kafta',
    description: 'Churrasco no capricho',
    price: 6.00,
    category: 'churrasco',
    available: true,
    image: '/images/espetinho-cafta.jpg'
  },
  {    id: 'food5',
    name: 'Espetinho de Linguiça Apimentada',
    description: 'Churrasco no capricho',
    price: 6.00,
    category: 'churrasco',
    available: true,
    image: '/images/espetinho-linguica-apimentada.jpg'
  },
  {    id: 'food6',
    name: 'Pão de Alho',
    description: 'Cremoso e crocante',
    price: 10.00,
    category: 'churrasco',
    available: true,
    image: '/images/pao-de-alho.jpg'
  },
  // Baldes
  {
    id: 'bucket1',
    name: 'Balde de Heineken',
    description: '8 Long Necks 289 no gelo',
    price: 65.00,
    category: 'baldes',
    available: true,
    image: '/images/balde-heineken.jpg'
  },
  {
    id: 'bucket2',
    name: 'Balde de Amstel',
    description: '10 Latas 289ml no gelo',
    price: 40.00,
    category: 'baldes',
    available: true,
    image: '/images/balde-amstel.jpg'
  },
  {
    id: 'bucket3',
    name: 'Balde de Original',
    description: '10 Latas 289ml no gelo',
    price: 50.00,
    category: 'baldes',
    available: true,
    image: '/images/balde-original.jpg'
  },
  {
    id: 'bucket4',
    name: 'Balde de Skol Beats',
    description: '6 Latas 269ml no gelo',
    price: 65.00,
    category: 'baldes',
    available: true,
    image: '/images/balde-beats.jpg'
  },
  // Combos
  {
    id: 'combo1',
    name: 'Combo Tanqueray Royale',
    description: '1 Garrafa + 4 Red Bull + Gelo',
    price: 190.00,
    category: 'combos',
    available: true,
    image: '/images/combo-tanqueray-royale.jpg'
  },
  {
    id: 'combo2',
    name: 'Combo Tanqueray',
    description: '1 Garrafa + 4 Red Bull + Gelo',
    price: 160.00,
    category: 'combos',
    available: true,
    image: '/images/combo-tanqueray.jpg'
  },
  {
    id: 'combo3',
    name: 'Combo Black Label',
    description: '1 Garrafa + 5 Red Bull + 5 Gelo de Coco',
    price: 270.00,
    category: 'combos',
    available: true,
    image: '/images/combo-black-label.jpg'
  },
  {
    id: 'combo4',
    name: 'Combo Red Label',
    description: '1 Garrafa + 5 Red Bull + 5 Gelo de Coco',
    price: 180.00,
    category: 'combos',
    available: true,
    image: '/images/combo-red-label.jpg'
  },
  {
    id: 'combo5',
    name: 'Combo Jack Daniels',
    description: '1 Garrafa (Tradicional/Honey) + 5 Red Bull + 5 Gelo de Coco',
    price: 250.00,
    category: 'combos',
    available: true,
    image: '/images/combo-jack.jpg'
  },
   {
    id: 'combo6',
    name: 'Combo Eternity',
    description: '1 Garrafa Eternity + 1 Baily + 5 Gelo de Coco',
    price: 65.00,
    category: 'combos',
    available: true,
    image: '/images/combo-eternity.jpg'
  },
  // Bebidas não alcoólicas
  {
    id: '1',
    name: 'Água Mineral',
    description: 'Com ou sem gás 500ml',
    price: 3.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/agua.jpg'
  },
  {
    id: '2',
    name: 'Coca-Cola',
    description: 'Lata 350ml',
    price: 5.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/coca-cola.jpg'
  },
  {
    id: 'b3',
    name: 'Coquinha',
    description: 'Garafinha 220ml - Gelada',
    price: 2.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/coquinha.jpg'
  },
   {
    id: 'b4',
    name: 'Coquinha Zero',
    description: 'Garafinha 220ml - Gelada',
    price: 2.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/coquinha-zero.jpg'
  },
  {
    id: 'b5',
    name: 'Guaraná Antarctica',
    description: 'Lata 350ml',
    price: 4.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/guarana.jpg'
  },
  {
    id: 'b6',
    name: 'Red Bull Tradicional',
    description: 'Energy Drink 250ml',
    price: 10.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/redbull.jpg'
  },
  {
    id: 'b7',
    name: 'Red Bull Sabores',
    description: 'Tropical, Melancia, Pitaya, Coco e Açaí',
    price: 10.00,
    category: 'bebidas-nao-alcoolicas',
    available: true,
    image: '/images/redbull-sabores.jpg'
  },
  // Drinks da casa
  {
    id: '4',
    name: 'Adega Exquenta Special',
    description: 'Drink exclusivo da casa com mix de frutas tropicais',
    price: 25.00,
    category: 'drinks-da-casa',
    available: true,
    image: '/images/drink-casa.jpg'
  },
  // Cervejas
  {
    id: 'c1',
    name: 'Skol',
    description: 'Lata 350ml - Gelada',
    price: 6.00,
    category: 'cervejas',
    available: true,
    image: '/images/skol.jpg'
  },
  {
    id: 'c2',
    name: 'Budweiser',
    description: 'Lata 269ml',
    price: 4.50,
    category: 'cervejas',
    available: true,
    image: '/images/budweiser.jpg'
  },
  {
    id: 'c3',
    name: 'Amstel',
    description: 'Lata 269ml',
    price: 3.50,
    category: 'cervejas',
    available: true,
    image: '/images/amstel_lata.png'
  },
  {
    id: 'c4',
    name: 'Original',
    description: 'Lata 269ml',
    price: 4.50,
    category: 'cervejas',
    available: true,
    image: '/images/original.jpg'
  },
  {
    id: 'c5',
    name: 'Baden Baden',
    description: 'IPA / Witbier 600ml',
    price: 15.00,
    category: 'cervejas',
    available: true,
    image: '/images/baden.jpg'
  },
  {
    id: 'c6',
    name: 'Teresópolis',
    description: 'Gold/Black 600ml',
    price: 15.00,
    category: 'cervejas',
    available: true,
    image: '/images/teresopolis.jpg'
  },
    {
    id: 'c7',
    name: 'Heineken',
    description: 'Long Neck 289ml',
    price: 8.00,
    category: 'cervejas',
    available: true,
    image: '/images/longneck_heineken.jpeg'
  },
   {
    id: 'c8',
    name: 'Corona',
    description: 'Long Neck 389ml',
    price: 10.00,
    category: 'cervejas',
    available: true,
    image: '/images/corona.jpeg'
  },
  // Whisky
  {
    id: 'w1',
    name: 'Red Label',
    description: 'Dose - Johnnie Walker',
    price: 35.00,
    category: 'whisky',
    available: true,
    image: '/images/red-label.jpg'
  },
  {
    id: 'w2',
    name: 'Ballantine\'s',
    description: 'Dose - Finest',
    price: 30.00,
    category: 'whisky',
    available: true,
    image: '/images/ballantines.jpg'
  },
    {
    id: 'w3',
    name: 'Black Label',
    description: 'Dose - Johnnie Walker',
    price: 50.00,
    category: 'whisky',
    available: true,
    image: '/images/black-label.jpg'
  },
      {
    id: 'w4',
    name: 'Jack Daniels',
    description: 'Dose - Jack Daniels',
    price: 45.00,
    category: 'whisky',
    available: true,
    image: '/images/jack-daniels.jpg'
  },
  // Gin
  {
    id: 'g1',
    name: 'Gin Eternit',
    description: 'Dose - Gin Nacional Premium',
    price: 10.00,
    category: 'gin',
    available: true,
    image: '/images/gin-eternit.jpg'
  },
  {
    id: 'g2',
    name: 'Beefeater',
    description: 'Dose - London Dry Gin',
    price: 35.00,
    category: 'gin',
    available: true,
    image: '/images/beefeater.jpg'
  },
  {
    id: 'g3',
    name: 'Beefeater Pink',
    description: 'Dose - Beefeater Pink',
    price: 40.00,
    category: 'gin',
    available: true,
    image: '/images/beefeater-pink.jpg'
  },
  {
    id: 'g4',
    name: 'Tanqueray',
    description: 'Dose - Tanqueray',
    price: 40.00,
    category: 'gin',
    available: true,
    image: '/images/tanqueray.jpg'
  },
   {
    id: 'g5',
    name: 'Tanqueray Sevilla ',
    description: 'Dose - Tanqueray Sevilla ',
    price: 45.00,
    category: 'gin',
    available: true,
    image: '/images/tanqueray-sevilla.jpg'
  },
    {
    id: 'g6',
    name: 'Tanqueray Royale ',
    description: 'Dose - Tanqueray Royale ',
    price: 45.00,
    category: 'gin',
    available: true,
    image: '/images/tanqueray-royale.jpg'
  },
  // Vodka
  {
    id: 'vo1',
    name: 'Ciroc',
    description: 'Dose - Vodka Premium',
    price: 45.00,
    category: 'vodka',
    available: true,
    image: '/images/ciroc.jpg'
  },
  {
    id: 'vo2',
    name: 'Smirnoff',
    description: 'Dose - Vodka',
    price: 25.00,
    category: 'vodka',
    available: true,
    image: '/images/smirnoff.jpg'
  },
  // Pingas
  {
    id: 'p1',
    name: 'Velho Barreiro',
    description: 'Dose',
    price: 3.00,
    category: 'pingas',
    available: true,
    image: '/images/velho-barreiro.jpg'
  },
  {
    id: 'p2',
    name: '51',
    description: 'Dose',
    price: 3.00,
    category: 'pingas',
    available: true,
    image: '/images/51.jpg'
  },
  // Destilados
  {
    id: 'd1',
    name: 'Skol Beats',
    description: 'Skol Beats Senses 269ml',
    price: 12.00,
    category: 'destilados',
    available: true,
    image: '/images/skol-beats.jpg'
  },
  {
    id: 'd2',
    name: '51 Ice',
    description: 'Long Neck 275ml',
    price: 10.00,
    category: 'destilados',
    available: true,
    image: '/images/ice.jpg'
  },
  {
    id: 'd3',
    name: 'Xeque Mate',
    description: 'Lata 350ml - Mate, Rum, Guaraná e Limão',
    price: 15.00,
    category: 'destilados',
    available: true,
    image: '/images/xeque-mate.jpg'
  },
  // Vinhos
  {
    id: 'v1',
    name: 'Casal Garcia',
    description: 'Vinho Verde Português 750ml',
    price: 65.00,
    category: 'vinhos',
    available: true,
    image: '/images/casal-garcia.jpg'
  },
  {
    id: 'v2',
    name: 'Periquita',
    description: 'Vinho Tinto Português 750ml',
    price: 60.00,
    category: 'vinhos',
    available: true,
    image: '/images/periquita.jpg'
  },
  // Narguiles
  {
    id: 'n1',
    name: 'Essência Ziggy',
    description: 'Sabores: Happy Berry, Fresh Aphro, Cherry Star, Tropical',
    price: 10.00,
    category: 'narguiles',
    available: true,
    image: '/images/ziggy.jpg'
  },
  {
    id: 'n2',
    name: 'Essência Onix',
    description: 'Sabores: Pear Ice, Grape Ice, Bubble Gum',
    price: 10.00,
    category: 'narguiles',
    available: true,
    image: '/images/onixx.jpg'
  },
  {
    id: 'n3',
    name: 'Carvão Fumax',
    description: 'Unidade - Alta durabilidade e pouco resíduo',
    price: 1.00,
    category: 'narguiles',
    available: true,
    image: '/images/carvao-fumax.jpg'
  },
  {
    id: 'n4',
    name: 'Carvão Magic',
    description: 'Unidade - Acendimento rápido',
    price: 1.00,
    category: 'narguiles',
    available: true,
    image: '/images/carvao-magic.jpg'
  },
  {
    id: 'n5',
    name: 'Aluguel de Narguile',
    description: 'Narguile completo para uso no local',
    price: 35.00,
    category: 'narguiles',
    available: true,
    image: '/images/aluguel-narguile.jpg'
  },
  {
    id: 'n6',
    name: 'Troca de Rosh',
    description: 'Reposição de essência e carvão',
    price: 15.00,
    category: 'narguiles',
    available: true,
    image: '/images/troca-rosh.jpg'
  },
   {
    id: 'n7',
    name: 'Aluminio',
    description: 'Aluminio Unidade',
    price: 0.50,
    category: 'narguiles',
    available: true,
    image: '/images/aluminio.jpg'
  }
];

export const categories = [
  { id: 'bebidas-nao-alcoolicas', label: 'Bebidas Não Alcoólicas' },
  { id: 'drinks-da-casa', label: 'Drinks da Casa' },
  { id: 'cervejas', label: 'Cervejas' },
  { id: 'whisky', label: 'Whisky' },
  { id: 'gin', label: 'Gin' },
  { id: 'destilados', label: 'Destilados' },
  { id: 'vinhos', label: 'Vinhos' },
  { id: 'narguiles', label: 'Narguiles' },
  { id: 'baldes', label: 'Baldes' },
  { id: 'combos', label: 'Combos' },
  { id: 'pingas', label: 'Pingas' },
  { id: 'vodka', label: 'Vodka' },
  { id: 'churrasco', label: 'Churrasco' }
];

export interface MenuGroup {
  id: string;
  label: string;
  categoryIds: string[];
}

export const menuGroups: MenuGroup[] = [
  {
    id: 'nao-alcoolicas',
    label: 'Bebidas Não Alcoólicas',
    categoryIds: ['bebidas-nao-alcoolicas']
  },
  {
    id: 'alcoolicas',
    label: 'Bebidas Alcoólicas',
    categoryIds: [
      'cervejas', 
      'drinks-da-casa', 
      'whisky', 
      'gin', 
      'vodka',
      'pingas',
      'destilados', 
      'vinhos', 
      'baldes', 
      'combos'
    ]
  },
  {
    id: 'comidas',
    label: 'Comidas',
    categoryIds: ['churrasco']
  },
  {
    id: 'narguile',
    label: 'Narguile',
    categoryIds: ['narguiles']
  }
];
